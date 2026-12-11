import { useEffect, useState, type FormEvent } from 'react';
import { Film, Image as ImageIcon, Lock, Plus, Upload, X, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  CREATOR_USERNAME,
  POSTER_SERVICES,
  VIDEO_SERVICES,
  type MediaType,
  type PortfolioItemView,
} from '../types/studio';
import { savePortfolioItem } from '../utils/portfolioDb';

interface AddMediaModalProps {
  isOpen: boolean;
  initialType: MediaType;
  isUnlocked: boolean;
  onUnlock: () => void;
  onClose: () => void;
  onAdded: (item: PortfolioItemView) => void;
}

export function AddMediaModal({
  isOpen,
  initialType,
  isUnlocked,
  onUnlock,
  onClose,
  onAdded,
}: AddMediaModalProps) {
  const [usernameInput, setUsernameInput] = useState('');
  const [authError, setAuthError] = useState('');

  const [mediaType, setMediaType] = useState<MediaType>(initialType);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMediaType(initialType);
      setCategory(
        initialType === 'video' ? VIDEO_SERVICES[0].title : POSTER_SERVICES[0].title
      );
      setTitle('');
      setDescription('');
      setFile(null);
      setThumbnailFile(null);
      setPreviewUrl(null);
      setFormError('');
      setAuthError('');
      setUsernameInput('');
    }
  }, [isOpen, initialType]);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  if (!isOpen) return null;

  const categories = mediaType === 'video' ? VIDEO_SERVICES : POSTER_SERVICES;

  const handleTypeSwitch = (nextType: MediaType) => {
    setMediaType(nextType);
    setFile(null);
    setThumbnailFile(null);
    setFormError('');
    setCategory(
      nextType === 'video' ? VIDEO_SERVICES[0].title : POSTER_SERVICES[0].title
    );
  };

  const handleUsernameSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (usernameInput.trim() === CREATOR_USERNAME) {
      setAuthError('');
      onUnlock();
    } else {
      setAuthError('Incorrect username. Access denied.');
    }
  };

  const handleUploadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!title.trim()) {
      setFormError('Please enter a project title.');
      return;
    }
    if (!file) {
      setFormError(
        mediaType === 'video'
          ? 'Please select a video file to upload.'
          : 'Please select a poster image file to upload.'
      );
      return;
    }

    try {
      setSaving(true);
      const added = await savePortfolioItem({
        type: mediaType,
        title,
        category: category || categories[0].title,
        description,
        file,
        thumbnailFile,
      });
      onAdded(added);
      onClose();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to save media.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isUnlocked ? 'Add Studio Work' : 'Studio Creator Verification'}
    >
      <div className="relative w-full max-w-lg rounded-2xl studio-glass p-6 sm:p-8 shadow-2xl border border-white/10 max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {!isUnlocked ? (
          <form onSubmit={handleUsernameSubmit} className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#7C3AED]/20 border border-[#7C3AED]/40 text-[#A78BFA]">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Studio Upload Access
                </h3>
                <p className="text-sm text-zinc-400">
                  Enter studio username to add videos or posters
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="studio-username-input"
                className="block text-sm font-medium text-zinc-300 mb-2"
              >
                Username
              </label>
              <input
                id="studio-username-input"
                type="password"
                autoFocus
                value={usernameInput}
                onChange={(e) => {
                  setUsernameInput(e.target.value);
                  if (authError) setAuthError('');
                }}
                placeholder="Enter username"
                className="w-full rounded-xl bg-[#07080D] border border-white/15 px-4 py-3 text-base text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/25 font-mono-tabular"
              />
              {authError && (
                <div className="mt-2.5 flex items-center gap-2 text-sm text-rose-400">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-300 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
              >
                Verify Username
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleUploadSubmit} className="space-y-5">
            <div className="flex items-center gap-3 pr-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3B82F6]/20 border border-[#3B82F6]/40 text-[#93C5FD]">
                <Plus className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Add to Studio Portfolio
                </h3>
                <p className="text-xs text-emerald-400 flex items-center gap-1.5 mt-0.5">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Verified creator session
                </p>
              </div>
            </div>

            {/* Segmented Media Type Selector */}
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#07080D] border border-white/10">
              <button
                type="button"
                onClick={() => handleTypeSwitch('video')}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
                  mediaType === 'video'
                    ? 'bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] text-white shadow'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Film className="h-4 w-4" />
                Add Video
              </button>
              <button
                type="button"
                onClick={() => handleTypeSwitch('poster')}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
                  mediaType === 'poster'
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] text-white shadow'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <ImageIcon className="h-4 w-4" />
                Add Poster
              </button>
            </div>

            {/* Title */}
            <div>
              <label htmlFor="media-title" className="block text-sm font-medium text-zinc-300 mb-1.5">
                Project Title
              </label>
              <input
                id="media-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  mediaType === 'video' ? 'e.g. Automotive Reel Cut' : 'e.g. Midnight Music Fest Poster'
                }
                className="w-full rounded-xl bg-[#07080D] border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#3B82F6]"
              />
            </div>

            {/* Category */}
            <div>
              <label htmlFor="media-category" className="block text-sm font-medium text-zinc-300 mb-1.5">
                Category
              </label>
              <select
                id="media-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl bg-[#07080D] border border-white/15 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#3B82F6]"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.title} className="bg-[#0B0C11] text-white">
                    {cat.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Primary File Upload */}
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                {mediaType === 'video' ? 'Video File (MP4 / WebM / MOV)' : 'Poster Image (PNG / JPG / WebP)'}
              </label>
              <label className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 bg-[#07080D] px-4 py-5 cursor-pointer hover:border-[#3B82F6]/60 transition-colors text-center">
                <Upload className="h-6 w-6 text-[#93C5FD]" />
                <span className="text-sm font-medium text-zinc-200">
                  {file ? file.name : `Choose ${mediaType === 'video' ? 'video' : 'poster'} from device`}
                </span>
                <span className="text-xs text-zinc-500">
                  {file
                    ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
                    : mediaType === 'video'
                    ? 'Supports MP4, MOV, WebM'
                    : 'Supports PNG, JPG, WebP'}
                </span>
                <input
                  type="file"
                  accept={mediaType === 'video' ? 'video/*' : 'image/*'}
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                  className="hidden"
                />
              </label>
            </div>

            {/* Optional Preview */}
            {previewUrl && (
              <div className="rounded-xl overflow-hidden border border-white/10 bg-black">
                {mediaType === 'video' ? (
                  <video src={previewUrl} controls className="w-full max-h-48 object-contain" />
                ) : (
                  <img
                    src={previewUrl}
                    alt="Poster preview"
                    className="w-full max-h-56 object-contain mx-auto"
                  />
                )}
              </div>
            )}

            {/* Optional Custom Video Thumbnail */}
            {mediaType === 'video' && (
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Optional Cover Thumbnail (Image)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setThumbnailFile(e.target.files?.[0] ?? null)}
                  className="block w-full text-xs text-zinc-400 file:mr-3 file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white hover:file:bg-white/15 cursor-pointer"
                />
              </div>
            )}

            {/* Optional Notes */}
            <div>
              <label htmlFor="media-notes" className="block text-sm font-medium text-zinc-300 mb-1.5">
                Project Notes (Optional)
              </label>
              <input
                id="media-notes"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. Color graded in 4K · Client launch edit"
                className="w-full rounded-xl bg-[#07080D] border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#3B82F6]"
              />
            </div>

            {formError && (
              <div className="flex items-center gap-2 text-sm text-rose-400">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-300 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] hover:brightness-110 disabled:opacity-50 transition-all whitespace-nowrap shrink-0"
              >
                {saving ? 'Saving...' : `Publish ${mediaType === 'video' ? 'Video' : 'Poster'}`}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
