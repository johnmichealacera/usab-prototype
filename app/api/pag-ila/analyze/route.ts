import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const ALLOWED_LOCAL_IMAGES = new Set([
  '/images/pet-bottles.jpg',
  '/images/banana-peel.jpg',
  '/images/glass-jars.jpg',
  '/images/cardboard-boxes.jpg',
  '/images/tumbler-canteen.jpg',
  '/images/eco-tumbler.jpg',
  '/images/coastal-cleanup.jpg',
]);

export async function POST(req: NextRequest) {
  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json(
      {
        error:
          'GEMINI_API_KEY is not configured. Please add it in the Settings > Secrets panel to run live AI classification.',
      },
      { status: 503 }
    );
  }

  try {
    const body = (await req.json()) as {
      imageDataUrl?: string;
      samplePath?: string;
      hintName?: string;
    };

    let mimeType = 'image/jpeg';
    let base64Data = '';

    if (body.imageDataUrl && body.imageDataUrl.startsWith('data:image/')) {
      const match = body.imageDataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
      if (!match) {
        return NextResponse.json(
          { error: 'Invalid image data format. Please upload a valid JPG, PNG, or WEBP image.' },
          { status: 400 }
        );
      }
      mimeType = match[1];
      base64Data = match[2];
    } else if (body.samplePath && ALLOWED_LOCAL_IMAGES.has(body.samplePath)) {
      const safePath = path.join(process.cwd(), 'public', body.samplePath);
      const buffer = await fs.readFile(safePath);
      base64Data = buffer.toString('base64');
      mimeType = 'image/jpeg';
    } else {
      return NextResponse.json(
        { error: 'No waste image provided for Pag-ila identification.' },
        { status: 400 }
      );
    }

    const promptText = [
      'You are Pag-ila, the AI waste segregation assistant for Socorro National High School (SONHS) and Socorro, Surigao del Norte (Bucas Grande Island), Philippines.',
      'Analyze the waste item in the image and provide accurate, practical local disposal guidance.',
      body.hintName ? `File or sample label hint: ${body.hintName}` : '',
      'Choose one of these 4 exact categories: "Recyclable", "Biodegradable", "Non-Recyclable", or "Special Waste".',
      'Map binLabel to one of: "Recyclable · Blue Bin", "Biodegradable · Green Bin", "Residual · Black Bin", or "Special Waste · Red Drop Box".',
      'Provide 3 concise, actionable disposal instructions referencing SONHS Covered Court Blue Bin, Gulayan Compost Pit, Science Lab Building B E-Waste Box, or Barangay Navarro MRF as appropriate.',
    ]
      .filter(Boolean)
      .join(' ');

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType,
              data: base64Data,
            },
          },
          {
            text: promptText,
          },
        ],
      },
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            itemName: {
              type: Type.STRING,
              description: 'Concise item name, e.g. Clear PET Plastic Water Bottle',
            },
            material: {
              type: Type.STRING,
              description: 'Material composition, e.g. Polyethylene Terephthalate (PET #1)',
            },
            category: {
              type: Type.STRING,
              description: 'One of: Recyclable, Biodegradable, Non-Recyclable, Special Waste',
            },
            binLabel: {
              type: Type.STRING,
              description:
                'One of: Recyclable · Blue Bin, Biodegradable · Green Bin, Residual · Black Bin, Special Waste · Red Drop Box',
            },
            confidence: {
              type: Type.INTEGER,
              description: 'Confidence percentage integer from 50 to 99',
            },
            biodegradability: {
              type: Type.STRING,
              description: 'Either Biodegradable or Non-Biodegradable',
            },
            recyclableNote: {
              type: Type.STRING,
              description: 'One-sentence note on local recyclability in Socorro.',
            },
            biodegradableNote: {
              type: Type.STRING,
              description: 'One-sentence note on decomposition / biodegradability.',
            },
            instructions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Exactly 3 short disposal steps for Socorro / SONHS.',
            },
            educationalNote: {
              type: Type.STRING,
              description: 'Short paragraph explaining why proper sorting matters in Socorro.',
            },
          },
          required: [
            'itemName',
            'material',
            'category',
            'binLabel',
            'confidence',
            'biodegradability',
            'recyclableNote',
            'biodegradableNote',
            'instructions',
            'educationalNote',
          ],
        },
      },
    });

    const jsonStr = (response.text ?? '{}').trim();
    const parsed = JSON.parse(jsonStr);

    return NextResponse.json({ result: parsed });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Failed to classify waste image with Gemini.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
