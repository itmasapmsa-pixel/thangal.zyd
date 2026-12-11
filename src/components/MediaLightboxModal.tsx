import { useEffect, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import { CREATOR_USERNAME, type PortfolioItemView } from '../types/studio';

interface MediaLightboxModalProps {
  item: PortfolioItemView | null;
  isUnlocked: boolean;
  onUnlock: () => void;
  onClose: () => void;
  onDelete: (id: string) => void;
}

export function MediaLightboxModal({
  item,
  isUnlocked,
  onUnlock,
  onClose,
  onDelete,
}: MediaLightboxModalProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [codeError, setCodeError] = useState('');

  useEffect(() => {
    setConfirmingDelete(false);
    setCodeInput('');
    setCodeError('');
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const handleDeleteClick = () => {
    if (isUnlocked) {
      onDelete(item.id);
      onClose();
      return;
    }
    setConfirmingDelete(true);
  };

  const handleVerifyDelete = () => {
    if (codeInput.trim() === CREATOR_USERNAME) {
      onUnlock();
      onDelete(item.id);
      onClose();
    } else {
      setCodeError('Incorrect username. Access denied.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-lg p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl rounded-2xl studio-glass border border-white/15 overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
          <div className="min-w-0">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white truncate">
              {item.title}
            </h3>
            <div className="flex items-center gap-2 text-xs text-zinc-400 mt-0.5">
              <span>{item.category}</span>
              {item.description && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{item.description}</span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDeleteClick}
              aria-label="Delete item"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-medium text-rose-400 hover:bg-rose-500/15 transition-colors whitespace-nowrap"
            >
              <Trash2 className="h-4 w-4" />
              <span className="hidden sm:inline">Remove</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {confirmingDelete && !isUnlocked && (
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 bg-rose-950/30 border-b border-rose-500/20">
            <span className="text-xs text-rose-200">
              Enter studio username to confirm removal:
            </span>
            <div className="flex items-center gap-2">
              <input
                type="password"
                value={codeInput}
                onChange={(e) => {
                  setCodeInput(e.target.value);
                  setCodeError('');
                }}
                placeholder="Username"
                className="w-28 rounded-lg bg-[#050507] border border-white/15 px-3 py-1.5 text-xs text-white font-mono-tabular focus:outline-none focus:border-rose-400"
              />
              <button
                type="button"
                onClick={handleVerifyDelete}
                className="px-3 py-1.5 rounded-lg bg-rose-600 text-xs font-semibold text-white hover:bg-rose-500 transition-colors whitespace-nowrap"
              >
                Confirm
              </button>
            </div>
            {codeError && <p className="w-full text-xs text-rose-400">{codeError}</p>}
          </div>
        )}

        <div className="bg-black flex items-center justify-center p-3 sm:p-6 max-h-[75vh]">
          {item.type === 'video' ? (
            <video
              src={item.mediaUrl}
              poster={item.thumbnailUrl}
              controls
              autoPlay
              playsInline
              className="max-h-[68vh] w-full rounded-xl object-contain"
            />
          ) : (
            <img
              src={item.mediaUrl}
              alt={item.title}
              className="max-h-[68vh] w-auto rounded-xl object-contain"
            />
          )}
        </div>
      </div>
    </div>
  );
}
