import React from 'react';
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  Trophy,
  Award,
  Images,
  Expand,
} from 'lucide-react';
import type {
  CertificateAsset,
  HackathonEventAlbum,
} from '../../types/achievement.types';
import { SmartImage } from './SmartImage';
import { CertificateCard } from './CertificateCard';

interface EventDetailViewProps {
  event: HackathonEventAlbum;
  onBack: () => void;
  onOpenPhoto: (index: number, triggerEl: HTMLButtonElement | null) => void;
  onOpenCertificate: (
    certificate: CertificateAsset,
    triggerEl: HTMLButtonElement | null
  ) => void;
}

export const EventDetailView: React.FC<EventDetailViewProps> = ({
  event,
  onBack,
  onOpenPhoto,
  onOpenCertificate,
}) => {
  return (
    <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-6 pb-4">
      {/* Top Back Navigation */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-xl border border-black/[0.08] dark:border-[#383838] bg-white dark:bg-[#1C1C1E] px-3.5 py-2 text-xs font-medium text-neutral-800 dark:text-[#F5F5F5] hover:bg-neutral-50 dark:hover:bg-[#242424] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-[#0A84FF]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Hackathons</span>
        </button>

        <div className="text-xs text-neutral-500 dark:text-[#8E8E93]">
          {event.photos.length} photos · {event.certificates.length} certificate
        </div>
      </div>

      {/* Editorial Event Hero */}
      <section className="rounded-2xl border border-black/[0.08] dark:border-[#2A2A2A] bg-white dark:bg-[#1C1C1E] overflow-hidden">
        <div className="grid grid-cols-1 @[700px]:grid-cols-12">
          <div className="@[700px]:col-span-6 bg-neutral-100 dark:bg-[#181818]">
            <SmartImage
              src={event.coverPhoto.coverUrl}
              alt={event.coverPhoto.alt}
              width={event.coverPhoto.width}
              height={event.coverPhoto.height}
              priority={true}
              objectFit="cover"
              className="aspect-[16/10] w-full h-full"
            />
          </div>

          <div className="@[700px]:col-span-6 flex flex-col justify-center gap-3.5 p-5 sm:p-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400">
              {event.featured ? (
                <Trophy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{event.statusLabel}</span>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-[#F5F5F5]">
                {event.title}
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-neutral-600 dark:text-[#A1A1AA] leading-relaxed">
                {event.summary}
              </p>
            </div>

            <dl className="grid grid-cols-1 gap-1.5 pt-2 border-t border-black/[0.06] dark:border-[#2A2A2A] text-xs text-neutral-600 dark:text-[#A1A1AA]">
              <div className="flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-neutral-400 dark:text-[#8E8E93]" aria-hidden="true" />
                <dt className="sr-only">Date</dt>
                <dd>{event.date}</dd>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-neutral-400 dark:text-[#8E8E93]" aria-hidden="true" />
                <dt className="sr-only">Location</dt>
                <dd>{event.location}</dd>
              </div>
              <div className="flex items-start gap-2">
                <Users className="h-3.5 w-3.5 shrink-0 mt-0.5 text-neutral-400 dark:text-[#8E8E93]" aria-hidden="true" />
                <dt className="sr-only">Organizer</dt>
                <dd>
                  {event.organizer}
                  {event.teamName ? ` · Team ${event.teamName}` : ''}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Complete Photo Album Grid */}
      <section aria-labelledby="event-photos-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3
            id="event-photos-heading"
            className="flex items-center gap-2 text-sm sm:text-base font-semibold text-neutral-900 dark:text-[#F5F5F5]"
          >
            <Images className="h-4 w-4 text-neutral-500 dark:text-[#8E8E93]" aria-hidden="true" />
            <span>Event Photographs ({event.photos.length})</span>
          </h3>
          <span className="text-xs text-neutral-500 dark:text-[#8E8E93]">
            Click any photograph to inspect
          </span>
        </div>

        <div className="grid grid-cols-1 @[460px]:grid-cols-2 @[720px]:grid-cols-3 @[960px]:grid-cols-4 gap-3.5">
          {event.photos.map((photo, index) => {
            const shouldProvideSrcSet = photo.width >= 640;
            const srcSet = shouldProvideSrcSet
              ? `${photo.thumbUrl} 400w, ${photo.coverUrl} 640w`
              : undefined;

            return (
              <article
                key={photo.id}
                className="group flex flex-col rounded-xl border border-black/[0.08] dark:border-[#2A2A2A] bg-white dark:bg-[#1C1C1E] overflow-hidden hover:border-black/[0.16] dark:hover:border-[#383838] transition-colors"
              >
                <button
                  type="button"
                  onClick={(e) => onOpenPhoto(index, e.currentTarget)}
                  aria-label={`View photograph ${index + 1} of ${event.photos.length}: ${photo.title}`}
                  className="flex flex-1 flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 dark:focus-visible:ring-[#0A84FF]"
                >
                  {/* Uncropped matte frame preserving original aspect ratio and avoiding artificial upscaling */}
                  <div className="relative w-full bg-neutral-100 dark:bg-[#181818] p-1.5 border-b border-black/[0.05] dark:border-[#242424]">
                    <SmartImage
                      src={photo.thumbUrl}
                      srcSet={srcSet}
                      sizes="(max-width: 640px) 100vw, 320px"
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      objectFit="contain"
                      className="aspect-[4/3] w-full rounded-lg bg-neutral-100 dark:bg-[#181818]"
                      imgClassName="group-hover:scale-[1.02] transition-transform duration-300 motion-reduce:transform-none"
                    />
                    <span className="pointer-events-none absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-md bg-black/55 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 p-3">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-500 dark:text-[#8E8E93]">
                      <span>{photo.typeLabel}</span>
                      {photo.privacyStatus === 'pending_privacy_review' && (
                        <span className="text-amber-600 dark:text-amber-400">
                          Privacy review
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-medium text-neutral-800 dark:text-[#F5F5F5] leading-snug line-clamp-2">
                      {photo.title}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Event Certificates Section */}
      {event.certificates.length > 0 && (
        <section aria-labelledby="event-certificates-heading" className="space-y-3 pt-2">
          <h3
            id="event-certificates-heading"
            className="flex items-center gap-2 text-sm sm:text-base font-semibold text-neutral-900 dark:text-[#F5F5F5]"
          >
            <Award className="h-4 w-4 text-neutral-500 dark:text-[#8E8E93]" aria-hidden="true" />
            <span>Certificate ({event.certificates.length})</span>
          </h3>

          <div className="grid grid-cols-1 @[640px]:grid-cols-2 gap-4">
            {event.certificates.map((cert) => (
              <CertificateCard
                key={cert.id}
                certificate={cert}
                onSelect={onOpenCertificate}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
