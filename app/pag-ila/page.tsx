'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Star,
  UploadCloud,
  ScanSearch,
  Flag,
  Recycle,
  Sprout,
  Trash2,
  MapPin,
  X,
  AlertCircle,
} from 'lucide-react';
import UserShell from '@/components/UserShell';
import { useUsab } from '@/components/UsabProvider';
import type { WasteScanItem } from '@/lib/types';

interface SamplePreset {
  key: 'pet' | 'banana';
  img: string;
  badge: string;
  data: Omit<WasteScanItem, 'id' | 'date'>;
}

const SAMPLES: Record<'pet' | 'banana', SamplePreset> = {
  pet: {
    key: 'pet',
    img: '/images/pet-bottles.jpg',
    badge: 'Sample: PET Water Bottle',
    data: {
      itemName: 'Clear PET Plastic Water Bottle',
      material: 'Polyethylene Terephthalate (PET #1)',
      category: 'Recyclable',
      binLabel: 'Recyclable · Blue Bin',
      confidence: 96,
      biodegradability: 'Non-Biodegradable',
      recyclableNote: 'Accepted by SONHS MRF & Socorro junkshops when clean and dry.',
      biodegradableNote: 'Does not decompose naturally; takes 450+ years if littered.',
      instructions: [
        'Empty any remaining water and rinse briefly.',
        'Crush the bottle flat to save bin space and keep the cap on.',
        'Place in the Blue Recyclables Bin at SONHS Covered Court or Canteen.',
      ],
      educationalNote:
        'Clean PET #1 bottles are among the highest-value recyclables on Bucas Grande Island. Keeping them dry prevents contamination of paper and helps youth eco-drives fund school garden supplies.',
    },
  },
  banana: {
    key: 'banana',
    img: '/images/banana-peel.jpg',
    badge: 'Sample: Banana Peel & Leaves',
    data: {
      itemName: 'Banana Peel & Organic Leaves',
      material: 'Organic Kitchen & Garden Matter',
      category: 'Biodegradable',
      binLabel: 'Biodegradable · Green Bin',
      confidence: 94,
      biodegradability: 'Biodegradable',
      recyclableNote: 'Cannot be melted or reprocessed into manufactured goods.',
      biodegradableNote: 'Breaks down naturally in 2–4 weeks into nutrient-rich compost.',
      instructions: [
        'Remove any plastic stickers or rubber bands.',
        'Drain excess liquid if coming from canteen food prep.',
        'Place in the Green Compost Bin near the SONHS Gulayan sa Paaralan.',
      ],
      educationalNote:
        'Composting food scraps keeps methane-producing organics out of Socorro landfills and directly feeds the SONHS vegetable garden.',
    },
  },
};

export default function PagIlaPage() {
  const { state, addScanResult, reportMisclassification, showToast } = useUsab();

  const [activeTab, setActiveTab] = useState<'scanner' | 'history'>('scanner');
  const [selectedSample, setSelectedSample] = useState<'pet' | 'banana' | 'upload'>('pet');
  const [previewUrl, setPreviewUrl] = useState<string>('/images/pet-bottles.jpg');
  const [previewBadge, setPreviewBadge] = useState<string>('Sample: PET Water Bottle');
  const [uploadedDataUrl, setUploadedDataUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [analyzing, setAnalyzing] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [result, setResult] = useState<Omit<WasteScanItem, 'id' | 'date'>>(SAMPLES.pet.data);

  const [reportOpen, setReportOpen] = useState(false);
  const [suggestedCategory, setSuggestedCategory] = useState('Recyclable (Blue Bin)');
  const [reportNote, setReportNote] = useState('');

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please select a JPG, PNG, or WEBP image file.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setPreviewUrl(dataUrl);
      setUploadedDataUrl(dataUrl);
      setSelectedSample('upload');
      setPreviewBadge(`Uploaded: ${file.name}`);
      setApiError(null);
    };
    reader.readAsDataURL(file);
  };

  const selectSample = (key: 'pet' | 'banana') => {
    const s = SAMPLES[key];
    setSelectedSample(key);
    setPreviewUrl(s.img);
    setUploadedDataUrl(null);
    setPreviewBadge(s.badge);
    setApiError(null);
    setResult(s.data);
  };

  const runLiveAnalysis = async () => {
    setAnalyzing(true);
    setApiError(null);

    try {
      const payload = uploadedDataUrl
        ? { imageDataUrl: uploadedDataUrl, hintName: previewBadge }
        : { samplePath: previewUrl, hintName: previewBadge };

      const res = await fetch('/api/pag-ila/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to analyze waste image.');
      }

      const r = data.result as Omit<WasteScanItem, 'id' | 'date'>;
      setResult(r);
      addScanResult({ ...r, imageUrl: previewUrl }, true);
      showToast(`Identified "${r.itemName}" (+15 Bunga pts added)!`, 'success');
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unable to reach Pag-ila AI service.';
      setApiError(message);
      showToast(message, 'error');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    reportMisclassification({
      reportedItem: result.itemName,
      aiPrediction: `${result.category} (${result.confidence}%)`,
      studentSuggestion: suggestedCategory,
      note: reportNote,
    });
    setReportNote('');
    setReportOpen(false);
  };

  return (
    <UserShell
      title="Pag-ila"
      subtitle="AI-Assisted Waste Identification & Socorro Disposal Guide"
      headerRight={
        <Link
          href="/bunga"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-container text-on-accent-container font-label text-label-md"
        >
          <Star className="w-4 h-4" aria-hidden="true" />
          <span className="font-mono tabular-nums">{state.bungaBalance} Bunga pts</span>
        </Link>
      }
    >
      {/* Intro + Mode Tabs */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-1 max-w-2xl">
          <h2 className="font-headline text-headline-sm text-on-surface">
            Identify waste before you toss
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Upload a waste photo to learn its material, whether it is recyclable or biodegradable, and which Socorro NHS bin accepts it.
          </p>
        </div>
        <div
          className="inline-flex p-1 rounded-DEFAULT bg-surface-container border border-outline-variant shrink-0 self-start"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'scanner'}
            onClick={() => setActiveTab('scanner')}
            className={`px-4 py-1.5 rounded-sm font-label text-label-md transition-colors whitespace-nowrap ${
              activeTab === 'scanner'
                ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Waste Scanner
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'history'}
            onClick={() => setActiveTab('history')}
            className={`px-4 py-1.5 rounded-sm font-label text-label-md transition-colors whitespace-nowrap ${
              activeTab === 'history'
                ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Scan History ({state.scanHistory.length})
          </button>
        </div>
      </section>

      {/* TAB 1: SCANNER WORKSPACE */}
      {activeTab === 'scanner' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Left: Upload Area & Sample Picker */}
          <section className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <h3 className="font-title text-title-md text-on-surface">Upload Waste Photo</h3>
                <span className="font-label text-label-sm text-primary">Pag-ila Vision AI</span>
              </div>

              {/* Drag and Drop Zone */}
              <label
                htmlFor="waste-file-input"
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  handleFile(e.dataTransfer.files?.[0]);
                }}
                className={`border-2 border-dashed rounded-md bg-surface-container-low p-gutter-lg flex flex-col items-center justify-center text-center gap-gutter-sm cursor-pointer transition-colors ${
                  isDragging ? 'border-primary bg-primary-container/25' : 'border-outline-variant hover:border-primary'
                }`}
              >
                <span className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
                  <UploadCloud className="w-6 h-6" aria-hidden="true" />
                </span>
                <p className="font-title text-title-sm text-on-surface">
                  Drag and drop an image here, or browse
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Supports JPG, PNG, or WEBP up to 10 MB
                </p>
                <input
                  id="waste-file-input"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
              </label>

              {/* Image Preview + Analyze CTA */}
              <div className="rounded-md border border-outline-variant overflow-hidden bg-surface-container-low">
                <div className="relative">
                  <img
                    src={previewUrl}
                    alt="Selected waste item preview"
                    className="w-full h-52 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-DEFAULT bg-surface-container-lowest/95 text-on-surface font-label text-label-sm border border-outline-variant max-w-[85%] truncate">
                    {previewBadge}
                  </span>
                </div>
                <div className="p-gutter-md flex items-center justify-between gap-gutter-sm bg-surface-container-lowest border-t border-outline-variant">
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {analyzing ? 'Running AI classification...' : 'Ready to classify'}
                  </span>
                  <button
                    type="button"
                    disabled={analyzing}
                    onClick={runLiveAnalysis}
                    className="inline-flex items-center justify-center gap-2 px-gutter-md py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:bg-success disabled:opacity-60 transition-colors whitespace-nowrap"
                  >
                    <ScanSearch className="w-4 h-4" aria-hidden="true" />
                    <span>{analyzing ? 'Analyzing...' : 'Analyze Image'}</span>
                  </button>
                </div>
              </div>

              {/* Sample Waste Items */}
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Or test with a sample waste item:
                </span>
                <div className="grid grid-cols-2 gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => selectSample('pet')}
                    className={`p-2.5 rounded-DEFAULT border text-left transition-colors ${
                      selectedSample === 'pet'
                        ? 'border-primary bg-primary-container/40'
                        : 'border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low'
                    }`}
                  >
                    <p className="font-title text-title-sm text-on-surface">PET Water Bottle</p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Recyclable plastic
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => selectSample('banana')}
                    className={`p-2.5 rounded-DEFAULT border text-left transition-colors ${
                      selectedSample === 'banana'
                        ? 'border-primary bg-primary-container/40'
                        : 'border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low'
                    }`}
                  >
                    <p className="font-title text-title-sm text-on-surface">
                      Banana Peel &amp; Leaves
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Biodegradable organic
                    </p>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Right: Loading State, Error, & Classification Result */}
          <section className="lg:col-span-7 flex flex-col gap-gutter-md">
            {apiError && (
              <div
                role="alert"
                className="bg-error-container border border-error rounded-lg p-gutter-md flex items-start gap-3 text-on-error-container"
              >
                <AlertCircle className="w-5 h-5 text-error shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1">
                  <p className="font-title text-title-sm">Classification Unavailable</p>
                  <p className="font-body text-body-sm mt-0.5">{apiError}</p>
                </div>
              </div>
            )}

            {analyzing ? (
              <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                  <span className="font-title text-title-md text-on-surface">
                    Analyzing waste material and Socorro disposal rules...
                  </span>
                </div>
                <div className="h-4 w-2/3 rounded bg-surface-container animate-pulse" />
                <div className="h-24 w-full rounded bg-surface-container-low animate-pulse" />
                <div className="h-24 w-full rounded bg-surface-container-low animate-pulse" />
              </div>
            ) : (
              <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-lg">
                {/* Classification Header */}
                <header className="flex flex-wrap items-start justify-between gap-gutter-md pb-gutter-md border-b border-outline-variant">
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2 font-label text-label-sm">
                      <span className="text-primary font-semibold">{result.binLabel}</span>
                      <span aria-hidden="true" className="text-outline">·</span>
                      <span className="font-mono text-on-surface-variant tabular-nums">
                        {result.confidence}% confidence
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-md text-on-surface mt-1">
                      {result.itemName}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Material: {result.material}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setReportOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-DEFAULT border border-outline-variant text-on-surface-variant hover:text-error hover:border-error font-label text-label-sm transition-colors whitespace-nowrap"
                  >
                    <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Report Incorrect</span>
                  </button>
                </header>

                {/* Recyclability vs Biodegradability */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="p-gutter-md rounded-md bg-surface-container-low border border-outline-variant flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-md text-on-surface-variant">
                        Recyclability
                      </span>
                      <Recycle className="w-4 h-4 text-primary" aria-hidden="true" />
                    </div>
                    <p className="font-title text-title-md text-primary">
                      {result.category === 'Recyclable' ? 'Recyclable' : 'Non-Recyclable'}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {result.recyclableNote}
                    </p>
                  </div>

                  <div className="p-gutter-md rounded-md bg-surface-container-low border border-outline-variant flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-md text-on-surface-variant">
                        Biodegradability
                      </span>
                      <Sprout
                        className={`w-4 h-4 ${
                          result.biodegradability === 'Biodegradable'
                            ? 'text-primary'
                            : 'text-warning'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <p
                      className={`font-title text-title-md ${
                        result.biodegradability === 'Biodegradable'
                          ? 'text-primary'
                          : 'text-warning'
                      }`}
                    >
                      {result.biodegradability}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {result.biodegradableNote}
                    </p>
                  </div>
                </div>

                {/* Local Disposal Instructions */}
                <div className="p-gutter-md rounded-md bg-primary-container/35 border border-outline-variant flex flex-col gap-gutter-sm">
                  <div className="flex items-center gap-2">
                    <Trash2 className="w-4 h-4 text-primary" aria-hidden="true" />
                    <h4 className="font-title text-title-md text-on-surface">
                      Recommended Socorro Disposal Instructions
                    </h4>
                  </div>
                  <ol className="list-decimal list-inside font-body text-body-md text-on-surface flex flex-col gap-1">
                    {result.instructions.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>

                {/* Educational Note */}
                <div className="flex flex-col gap-1">
                  <h4 className="font-title text-title-sm text-on-surface">
                    Why this matters in Socorro
                  </h4>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {result.educationalNote}
                  </p>
                </div>

                <footer className="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Verified scans log to your Pag-ila history (+15 Bunga pts)
                  </span>
                  <Link
                    href="/agihan"
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:underline"
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>Find nearest drop bin on Agihan</span>
                  </Link>
                </footer>
              </article>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: SCAN HISTORY */}
      {activeTab === 'history' && (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant">
                  Item
                </th>
                <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant">
                  Material
                </th>
                <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant">
                  Category
                </th>
                <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant">
                  Biodegradability
                </th>
                <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant">
                  Confidence
                </th>
                <th className="px-gutter-md py-3 font-label text-label-md text-on-surface-variant">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {state.scanHistory.map((item) => (
                <tr key={item.id} className="hover:bg-surface-container-low transition-colors">
                  <td className="px-gutter-md py-3.5 font-title text-title-sm text-on-surface">
                    {item.itemName}
                  </td>
                  <td className="px-gutter-md py-3.5 font-body text-body-md text-on-surface-variant">
                    {item.material}
                  </td>
                  <td className="px-gutter-md py-3.5 font-label text-label-sm">
                    <span
                      className={
                        item.category === 'Recyclable'
                          ? 'text-primary'
                          : item.category === 'Special Waste'
                          ? 'text-error'
                          : item.category === 'Biodegradable'
                          ? 'text-success'
                          : 'text-warning'
                      }
                    >
                      {item.category}
                    </span>
                  </td>
                  <td className="px-gutter-md py-3.5 font-body text-body-sm text-on-surface-variant">
                    {item.biodegradability}
                  </td>
                  <td className="px-gutter-md py-3.5 font-mono text-mono-sm text-on-surface tabular-nums">
                    {item.confidence}%
                  </td>
                  <td className="px-gutter-md py-3.5 font-mono text-mono-sm text-on-surface-variant tabular-nums">
                    {item.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Report Incorrect Classification Modal */}
      {reportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/50 p-gutter-md">
          <form
            onSubmit={handleReportSubmit}
            className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Report Incorrect Classification
              </h3>
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-DEFAULT border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              Help SONHS eco-moderators improve Pag-ila by suggesting the correct waste category for{' '}
              <strong className="text-on-surface">{result.itemName}</strong>.
            </p>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">Suggested Category</span>
              <select
                value={suggestedCategory}
                onChange={(e) => setSuggestedCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
              >
                <option>Recyclable (Blue Bin)</option>
                <option>Biodegradable (Green Compost Bin)</option>
                <option>Non-Recyclable / Residual (Black Bin)</option>
                <option>Special / Hazardous Waste (Red Drop Box)</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">Note for Moderator</span>
              <textarea
                rows={3}
                value={reportNote}
                onChange={(e) => setReportNote(e.target.value)}
                placeholder="Explain what the item actually is..."
                className="w-full px-3 py-2 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
              />
            </label>
            <div className="flex items-center justify-end gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                className="px-4 py-2 rounded-DEFAULT border border-outline-variant font-label text-label-md text-on-surface"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-DEFAULT bg-primary text-on-primary font-label text-label-md hover:bg-success"
              >
                Send Report
              </button>
            </div>
          </form>
        </div>
      )}
    </UserShell>
  );
}
