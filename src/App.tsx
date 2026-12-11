import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { IntroOverlay } from './components/IntroOverlay';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VideoEditingSection } from './components/VideoEditingSection';
import { PosterDesigningSection } from './components/PosterDesigningSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingContactButton } from './components/FloatingContactButton';
import { AddMediaModal } from './components/AddMediaModal';
import { MediaLightboxModal } from './components/MediaLightboxModal';
import { OrderContactModal } from './components/OrderContactModal';
import type { MediaType, PortfolioItemView, StudioPage } from './types/studio';
import { loadPortfolioItems, removePortfolioItem } from './utils/portfolioDb';

export default function App() {
  const [activePage, setActivePage] = useState<StudioPage>('home');
  const [introState, setIntroState] = useState<{ open: boolean; startMuted: boolean }>({
    open: true,
    startMuted: true,
  });
  const [items, setItems] = useState<PortfolioItemView[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreatorUnlocked, setIsCreatorUnlocked] = useState(false);

  const [addModalState, setAddModalState] = useState<{
    open: boolean;
    type: MediaType;
  }>({ open: false, type: 'video' });

  const [selectedItem, setSelectedItem] = useState<PortfolioItemView | null>(null);
  const [orderModalState, setOrderModalState] = useState<{
    open: boolean;
    serviceLabel: string;
  }>({ open: false, serviceLabel: 'Video Editing' });

  const [preselectedService, setPreselectedService] = useState<string>('');
  const loadedUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    let active = true;
    loadPortfolioItems()
      .then((loaded) => {
        if (!active) return;
        loadedUrlsRef.current = loaded.flatMap((i) =>
          i.thumbnailUrl ? [i.mediaUrl, i.thumbnailUrl] : [i.mediaUrl]
        );
        setItems(loaded);
      })
      .catch(() => {
        if (active) setItems([]);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
      loadedUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const videos = items.filter((item) => item.type === 'video');
  const posters = items.filter((item) => item.type === 'poster');

  const navigateTo = (page: StudioPage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleOpenAddModal = (type: MediaType) => {
    setAddModalState({ open: true, type });
  };

  const handleItemAdded = (newItem: PortfolioItemView) => {
    loadedUrlsRef.current.push(newItem.mediaUrl);
    if (newItem.thumbnailUrl) loadedUrlsRef.current.push(newItem.thumbnailUrl);
    setItems((prev) => [newItem, ...prev]);
  };

  const handleDeleteItem = async (id: string) => {
    await removePortfolioItem(id);
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleOrderTrigger = (serviceLabel = 'Project') => {
    setOrderModalState({ open: true, serviceLabel });
  };

  const handleProceedToForm = (serviceLabel: string) => {
    setPreselectedService(serviceLabel);
    navigateTo('contact');
  };

  return (
    <div className="min-h-screen bg-[#050507] text-[#F4F4F8] flex flex-col">
      <IntroOverlay
        isOpen={introState.open}
        startMuted={introState.startMuted}
        onClose={() => setIntroState((prev) => ({ ...prev, open: false }))}
      />

      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        onBookClick={() => handleOrderTrigger('Studio Project')}
      />

      <main className="flex-1">
        {activePage !== 'home' && (
          <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-8">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </button>
          </div>
        )}

        <motion.div
          key={activePage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          {activePage === 'home' && (
            <HeroSection
              onNavigate={navigateTo}
              onWatchIntro={() => setIntroState({ open: true, startMuted: false })}
            />
          )}

          {activePage === 'video-editing' && (
            <VideoEditingSection
              videos={videos}
              onOrderVideo={(svc) => handleOrderTrigger(svc || 'Video Editing')}
              onAddVideoClick={() => handleOpenAddModal('video')}
              onSelectVideo={(item) => setSelectedItem(item)}
            />
          )}

          {activePage === 'poster-designing' && (
            <PosterDesigningSection
              posters={posters}
              onOrderPoster={(svc) => handleOrderTrigger(svc || 'Poster Designing')}
              onAddPosterClick={() => handleOpenAddModal('poster')}
              onSelectPoster={(item) => setSelectedItem(item)}
            />
          )}

          {activePage === 'portfolio' && (
            <PortfolioSection
              items={items}
              isLoading={isLoading}
              onAddClick={(type) => handleOpenAddModal(type)}
              onSelectItem={(item) => setSelectedItem(item)}
            />
          )}

          {activePage === 'reviews' && (
            <ReviewsSection
              isUnlocked={isCreatorUnlocked}
              onUnlock={() => setIsCreatorUnlocked(true)}
            />
          )}

          {activePage === 'contact' && (
            <ContactSection preselectedService={preselectedService} />
          )}
        </motion.div>
      </main>

      <Footer onNavigate={navigateTo} />

      <FloatingContactButton onOpenContact={() => navigateTo('contact')} />

      <AddMediaModal
        isOpen={addModalState.open}
        initialType={addModalState.type}
        isUnlocked={isCreatorUnlocked}
        onUnlock={() => setIsCreatorUnlocked(true)}
        onClose={() => setAddModalState((prev) => ({ ...prev, open: false }))}
        onAdded={handleItemAdded}
      />

      <MediaLightboxModal
        item={selectedItem}
        isUnlocked={isCreatorUnlocked}
        onUnlock={() => setIsCreatorUnlocked(true)}
        onClose={() => setSelectedItem(null)}
        onDelete={handleDeleteItem}
      />

      <OrderContactModal
        isOpen={orderModalState.open}
        serviceLabel={orderModalState.serviceLabel}
        onClose={() => setOrderModalState((prev) => ({ ...prev, open: false }))}
        onProceedToForm={handleProceedToForm}
      />
    </div>
  );
}
