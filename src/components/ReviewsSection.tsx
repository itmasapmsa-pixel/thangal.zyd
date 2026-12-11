import { useEffect, useState, type FormEvent } from 'react';
import { MessageSquarePlus, Star, Trash2, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { ALL_SERVICE_OPTIONS, CREATOR_USERNAME } from '../types/studio';

export interface StudioReview {
  id: string;
  name: string;
  service: string;
  rating: number;
  comment: string;
  createdAt: number;
}

const REVIEWS_STORAGE_KEY = 'zyd_editzz_reviews_v1';

interface ReviewsSectionProps {
  isUnlocked: boolean;
  onUnlock: () => void;
}

export function ReviewsSection({ isUnlocked, onUnlock }: ReviewsSectionProps) {
  const [reviews, setReviews] = useState<StudioReview[]>(() => {
    try {
      const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [service, setService] = useState<string>(ALL_SERVICE_OPTIONS[0]);
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [deleteCode, setDeleteCode] = useState('');
  const [deleteError, setDeleteError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviews]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (!comment.trim()) {
      setFormError('Please write your review.');
      return;
    }

    const newReview: StudioReview = {
      id: `rev_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      name: name.trim(),
      service,
      rating,
      comment: comment.trim(),
      createdAt: Date.now(),
    };

    setReviews((prev) => [newReview, ...prev]);
    setName('');
    setComment('');
    setRating(5);
    setIsFormOpen(false);
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 3000);
  };

  const handleRemoveClick = (id: string) => {
    if (isUnlocked) {
      setReviews((prev) => prev.filter((r) => r.id !== id));
      return;
    }
    setPendingDeleteId(id);
    setDeleteCode('');
    setDeleteError('');
  };

  const handleConfirmDelete = (id: string) => {
    if (deleteCode.trim() === CREATOR_USERNAME) {
      onUnlock();
      setReviews((prev) => prev.filter((r) => r.id !== id));
      setPendingDeleteId(null);
      setDeleteCode('');
      setDeleteError('');
    } else {
      setDeleteError('Incorrect username. Access denied.');
    }
  };

  const formatDate = (ts: number) =>
    new Date(ts).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

  return (
    <section id="reviews" className="pt-6 pb-16 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#C4B5FD] uppercase">
              Client Feedback
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              Customer Reviews
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-zinc-400 leading-relaxed">
              Verified feedback submitted directly by clients who worked with our studio.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsFormOpen((prev) => !prev);
              setFormError('');
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] px-5 py-3 text-sm font-bold text-white studio-accent-glow hover:brightness-110 transition-all whitespace-nowrap shrink-0"
          >
            <MessageSquarePlus className="h-4 w-4" />
            <span>{isFormOpen ? 'Close Review Form' : 'Write a Review'}</span>
          </button>
        </div>

        {submittedNotice && (
          <div className="mt-6 flex items-center gap-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-3 text-sm text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Thank you! Your review has been published.</span>
          </div>
        )}

        {isFormOpen && (
          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-2xl studio-glass p-6 sm:p-8 border border-white/15 space-y-5"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-display text-xl font-bold text-white">
                Share Your Experience
              </h3>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                aria-label="Close review form"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="review-name"
                  className="block text-sm font-medium text-zinc-300 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="review-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="Enter your name"
                  className="w-full rounded-xl bg-[#07080D] border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#3B82F6]"
                />
              </div>

              <div>
                <label
                  htmlFor="review-service"
                  className="block text-sm font-medium text-zinc-300 mb-1.5"
                >
                  Service
                </label>
                <select
                  id="review-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl bg-[#07080D] border border-white/15 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#3B82F6]"
                >
                  {ALL_SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#0B0C11] text-white">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <span className="block text-sm font-medium text-zinc-300 mb-2">
                Rating
              </span>
              <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#07080D] border border-white/10 p-2">
                {[1, 2, 3, 4, 5].map((starValue) => (
                  <button
                    key={starValue}
                    type="button"
                    onClick={() => setRating(starValue)}
                    aria-label={`Rate ${starValue} star${starValue > 1 ? 's' : ''}`}
                    className="p-1.5 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <Star
                      className={`h-5 w-5 ${
                        starValue <= rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-zinc-600'
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 pr-2 font-mono-tabular text-xs text-zinc-300">
                  {rating}/5
                </span>
              </div>
            </div>

            <div>
              <label
                htmlFor="review-comment"
                className="block text-sm font-medium text-zinc-300 mb-1.5"
              >
                Your Review
              </label>
              <textarea
                id="review-comment"
                rows={3}
                value={comment}
                onChange={(e) => {
                  setComment(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder="Tell others how the edit or poster turned out..."
                className="w-full rounded-xl bg-[#07080D] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#3B82F6] resize-none"
              />
            </div>

            {formError && (
              <div className="flex items-center gap-2 text-sm text-rose-400">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-300 hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] hover:brightness-110 transition-all"
              >
                Submit Review
              </button>
            </div>
          </form>
        )}

        <div className="mt-10">
          {reviews.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-[#090A0F] p-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-[#C4B5FD]">
                <Star className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">
                No reviews yet
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400 max-w-md mx-auto">
                Be the first client to share your feedback on a video edit or poster design.
              </p>
              {!isFormOpen && (
                <button
                  type="button"
                  onClick={() => setIsFormOpen(true)}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
                >
                  <MessageSquarePlus className="h-4 w-4" />
                  <span>Add Review</span>
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="flex flex-col justify-between rounded-2xl studio-surface p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1" aria-label={`${rev.rating} out of 5 stars`}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className={`h-4 w-4 ${
                              n <= rev.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-zinc-700'
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveClick(rev.id)}
                        aria-label="Remove review"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 hover:bg-white/10 hover:text-rose-400 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {pendingDeleteId === rev.id && !isUnlocked && (
                      <div className="mt-3 rounded-xl bg-rose-950/30 border border-rose-500/25 p-3 space-y-2">
                        <p className="text-xs text-rose-200">
                          Enter username to remove:
                        </p>
                        <div className="flex items-center gap-2">
                          <input
                            type="password"
                            value={deleteCode}
                            onChange={(e) => {
                              setDeleteCode(e.target.value);
                              setDeleteError('');
                            }}
                            placeholder="Username"
                            className="w-24 rounded-lg bg-[#050507] border border-white/15 px-2.5 py-1 text-xs text-white font-mono-tabular focus:outline-none focus:border-rose-400"
                          />
                          <button
                            type="button"
                            onClick={() => handleConfirmDelete(rev.id)}
                            className="px-2.5 py-1 rounded-lg bg-rose-600 text-xs font-semibold text-white hover:bg-rose-500"
                          >
                            Remove
                          </button>
                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(null)}
                            className="px-2 py-1 text-xs text-zinc-400 hover:text-white"
                          >
                            Cancel
                          </button>
                        </div>
                        {deleteError && (
                          <p className="text-[11px] text-rose-400">{deleteError}</p>
                        )}
                      </div>
                    )}

                    <p className="mt-4 text-sm text-zinc-200 leading-relaxed">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10">
                    <p className="font-display text-sm font-bold text-white">
                      {rev.name}
                    </p>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-zinc-400">
                      <span className="truncate">{rev.service}</span>
                      <span aria-hidden="true">·</span>
                      <span className="shrink-0">{formatDate(rev.createdAt)}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
