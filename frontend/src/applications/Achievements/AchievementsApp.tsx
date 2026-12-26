import React, { useState, useRef, useMemo } from 'react';
import {
  HACKATHON_EVENTS,
  WORKSHOP_CERTIFICATES,
  COURSE_CERTIFICATES,
  ACHIEVEMENT_SUMMARY_COUNTS,
} from '../../data/achievements';
import type {
  AchievementCategoryTab,
  CertificateAsset,
} from '../../types/achievement.types';
import { AchievementsHeader } from './AchievementsHeader';
import { EventAlbumCard } from './EventAlbumCard';
import { EventDetailView } from './EventDetailView';
import { CertificateCard } from './CertificateCard';
import { PhotoLightbox } from './PhotoLightbox';
import { CertificateViewer } from './CertificateViewer';

interface AchievementsAppProps {
  className?: string;
  isOpen?: boolean;
  onClose?: () => void;
  embedded?: boolean;
}

export const AchievementsApp: React.FC<AchievementsAppProps> = ({
  className = '',
}) => {
  const [activeTab, setActiveTab] = useState<AchievementCategoryTab>('hackathons');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeCertificate, setActiveCertificate] =
    useState<CertificateAsset | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const savedHackathonsScrollRef = useRef<number>(0);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const selectedEvent = useMemo(
    () => HACKATHON_EVENTS.find((ev) => ev.id === selectedEventId) ?? null,
    [selectedEventId]
  );

  const featuredEvent = useMemo(
    () => HACKATHON_EVENTS.find((ev) => ev.featured) ?? null,
    []
  );
  const secondaryEvents = useMemo(
    () => HACKATHON_EVENTS.filter((ev) => !ev.featured),
    []
  );

  const restoreTriggerFocus = () => {
    const trigger = lastTriggerRef.current;
    if (trigger && trigger.isConnected) {
      window.requestAnimationFrame(() => trigger.focus());
    }
  };

  const handleSelectTab = (tab: AchievementCategoryTab) => {
    setActiveTab(tab);
    setSelectedEventId(null);
    setLightboxIndex(null);
    setActiveCertificate(null);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  };

  const handleOpenEvent = (eventId: string, triggerEl: HTMLButtonElement | null) => {
    if (scrollContainerRef.current) {
      savedHackathonsScrollRef.current = scrollContainerRef.current.scrollTop;
    }
    lastTriggerRef.current = triggerEl;
    setSelectedEventId(eventId);
    window.requestAnimationFrame(() => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = 0;
      }
    });
  };

  const handleBackToHackathons = () => {
    const previousScroll = savedHackathonsScrollRef.current;
    setSelectedEventId(null);
    window.requestAnimationFrame(() => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = previousScroll;
      }
      restoreTriggerFocus();
    });
  };

  const handleOpenPhoto = (index: number, triggerEl: HTMLButtonElement | null) => {
    lastTriggerRef.current = triggerEl;
    setLightboxIndex(index);
  };

  const handleClosePhoto = () => {
    setLightboxIndex(null);
    restoreTriggerFocus();
  };

  const handleOpenCertificate = (
    certificate: CertificateAsset,
    triggerEl: HTMLButtonElement | null
  ) => {
    lastTriggerRef.current = triggerEl;
    setActiveCertificate(certificate);
  };

  const handleCloseCertificate = () => {
    setActiveCertificate(null);
    restoreTriggerFocus();
  };

  const isOverlayActive = lightboxIndex !== null || activeCertificate !== null;

  return (
    <div
      className={`relative flex h-full w-full flex-col bg-[#FBFBFD] dark:bg-[#121212] text-neutral-900 dark:text-[#F5F5F5] select-none overflow-hidden font-sans ${className}`}
    >
      {/* Compact macOS-inspired Header & Segmented Category Switcher */}
      <AchievementsHeader
        activeTab={activeTab}
        summary={ACHIEVEMENT_SUMMARY_COUNTS}
        onSelectTab={handleSelectTab}
      />

      {/* Single Primary Scroll Viewport adapted to Window Container Width */}
      <div
        ref={scrollContainerRef}
        className={`@container flex-1 min-h-0 overflow-x-hidden px-4 py-5 sm:px-6 sm:py-6 ${
          isOverlayActive ? 'overflow-hidden' : 'overflow-y-auto'
        }`}
      >
        {/* 1. Hackathons & Events (mounts only when active) */}
        {activeTab === 'hackathons' && (
          <div
            role="tabpanel"
            id="achievements-panel-hackathons"
            aria-labelledby="achievements-tab-hackathons"
          >
            {selectedEvent ? (
              <EventDetailView
                event={selectedEvent}
                onBack={handleBackToHackathons}
                onOpenPhoto={handleOpenPhoto}
                onOpenCertificate={handleOpenCertificate}
              />
            ) : (
              <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-5 pb-4">
                {featuredEvent && (
                  <EventAlbumCard
                    event={featuredEvent}
                    onSelect={handleOpenEvent}
                  />
                )}

                {secondaryEvents.length > 0 && (
                  <div
                    className={`grid grid-cols-1 gap-5 ${
                      secondaryEvents.length >= 3
                        ? '@[580px]:grid-cols-2 @[820px]:grid-cols-3'
                        : '@[640px]:grid-cols-2'
                    }`}
                  >
                    {secondaryEvents.map((event) => (
                      <EventAlbumCard
                        key={event.id}
                        event={event}
                        onSelect={handleOpenEvent}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* 2. Workshops & Training (mounts only when active) */}
        {activeTab === 'workshops' && (
          <div
            role="tabpanel"
            id="achievements-panel-workshops"
            aria-labelledby="achievements-tab-workshops"
            className="mx-auto w-full max-w-[1040px] pb-4"
          >
            <div className="grid grid-cols-1 @[640px]:grid-cols-2 gap-5">
              {WORKSHOP_CERTIFICATES.map((cert) => (
                <CertificateCard
                  key={cert.id}
                  certificate={cert}
                  onSelect={handleOpenCertificate}
                />
              ))}
            </div>
          </div>
        )}

        {/* 3. Courses & Certifications (mounts only when active) */}
        {activeTab === 'courses' && (
          <div
            role="tabpanel"
            id="achievements-panel-courses"
            aria-labelledby="achievements-tab-courses"
            className="mx-auto w-full max-w-[1040px] pb-4"
          >
            <div className="grid grid-cols-1 @[640px]:grid-cols-2 gap-5">
              {COURSE_CERTIFICATES.map((cert) => (
                <CertificateCard
                  key={cert.id}
                  certificate={cert}
                  onSelect={handleOpenCertificate}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Focused In-App Photo Viewer */}
      {selectedEvent && lightboxIndex !== null && (
        <PhotoLightbox
          photos={selectedEvent.photos}
          currentIndex={lightboxIndex}
          onChangeIndex={setLightboxIndex}
          onClose={handleClosePhoto}
        />
      )}

      {/* Focused In-App Certificate Viewer */}
      {activeCertificate && (
        <CertificateViewer
          certificate={activeCertificate}
          onClose={handleCloseCertificate}
        />
      )}
    </div>
  );
};

export default AchievementsApp;
