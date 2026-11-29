'use client';

import { useState, type ChangeEvent } from 'react';
import { ChevronLeft, ChevronRight, ImagePlus, Loader2, Plus, Trash2 } from 'lucide-react';
import { uploadFiles } from '@/lib/upload';

// A list of images: upload several at once, add by URL, reorder and remove. The first image is the main one.
interface MultiImageFieldProps {
  label: string;
  hint?: string;
  value: string[] | undefined;
  onChange: (urls: string[]) => void;
}

// The server takes at most 40 MB per request (php/api/.user.ini), so large selections go up a few files at a time.
const BATCH_SIZE = 4;
const IMAGE_TYPES = 'image/jpeg,image/png,image/webp,image/gif,image/avif';

export default function MultiImageField({ label, hint, value, onChange }: MultiImageFieldProps) {
  const images = value ?? [];
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [error, setError] = useState('');
  const [urlDraft, setUrlDraft] = useState('');

  const handleFiles = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (files.length === 0) return;
    setError('');
    setProgress({ done: 0, total: files.length });
    const added: string[] = [];
    try {
      for (let i = 0; i < files.length; i += BATCH_SIZE) {
        const saved = await uploadFiles(files.slice(i, i + BATCH_SIZE));
        added.push(...saved.map((f) => f.url));
        setProgress({ done: added.length, total: files.length });
      }
    } catch (err) {
      setError(`${err instanceof Error ? err.message : 'Upload failed'}${added.length ? ` (${added.length} uploaded before the error were added)` : ''}`);
    } finally {
      if (added.length) onChange([...images, ...added]);
      setProgress(null);
    }
  };

  const move = (from: number, to: number) => {
    if (to < 0 || to >= images.length) return;
    const next = [...images];
    [next[from], next[to]] = [next[to], next[from]];
    onChange(next);
  };

  const addUrl = () => {
    const url = urlDraft.trim();
    if (!url) return;
    onChange([...images, url]);
    setUrlDraft('');
  };

  return (
    <div className="space-y-2">
      <span className="field-label">{label}</span>
      {hint && <p className="text-[11px] text-slate-500 -mt-0.5">{hint}</p>}

      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {images.map((url, i) => (
            <div key={`${url}-${i}`} className="relative group rounded-lg bg-slate-950 border border-slate-800 overflow-hidden">
              <img src={url} alt="" className="w-full h-24 object-cover" />
              {i === 0 && (
                <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-blue-600 text-[10px] font-bold text-white">Main</span>
              )}
              <div className="absolute inset-x-0 bottom-0 flex justify-between bg-slate-950/85 p-1">
                <div className="flex gap-1">
                  <button type="button" onClick={() => move(i, i - 1)} disabled={i === 0} className="p-1 rounded text-slate-300 hover:bg-slate-800 disabled:opacity-30" title="Move earlier">
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => move(i, i + 1)} disabled={i === images.length - 1} className="p-1 rounded text-slate-300 hover:bg-slate-800 disabled:opacity-30" title="Move later">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <button type="button" onClick={() => onChange(images.filter((_, j) => j !== i))} className="p-1 rounded text-slate-300 hover:text-red-400 hover:bg-slate-800" title="Remove image">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-2 items-center">
        <label className={`btn-secondary cursor-pointer ${progress ? 'opacity-70 pointer-events-none' : ''}`}>
          {progress ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImagePlus className="w-3.5 h-3.5" />}
          {progress ? `Uploading ${progress.done}/${progress.total}…` : 'Upload images'}
          <input type="file" multiple accept={IMAGE_TYPES} onChange={handleFiles} className="hidden" disabled={Boolean(progress)} />
        </label>
        <div className="flex gap-2 flex-1 min-w-[220px]">
          <input
            type="text"
            value={urlDraft}
            onChange={(e) => setUrlDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addUrl();
              }
            }}
            className="field-input"
            placeholder="…or paste an image URL (/uploads/...)"
          />
          <button type="button" onClick={addUrl} className="btn-secondary" title="Add image URL">
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      {images.length === 0 && <p className="text-xs text-slate-500">No images yet. You can select several files at once.</p>}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
