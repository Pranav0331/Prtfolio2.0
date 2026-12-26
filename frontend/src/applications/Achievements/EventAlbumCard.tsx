import React from 'react';
import { Calendar, MapPin, Trophy, Images, Award, ArrowRight } from 'lucide-react';
import type { HackathonEventAlbum } from '../../types/achievement.types';
import { SmartImage } from './SmartImage';

interface EventAlbumCardProps {
  event: HackathonEventAlbum;
  onSelect: (eventId: string, triggerEl: HTMLButtonElement | null) => void;
}

export const EventAlbumCard: React.FC<EventAlbumCardProps> = ({ event, onSelect }) => {
  const coverSrcSet = `${event.coverPhoto.thumbUrl} 400w, ${event.coverPhoto.coverUrl} 640w`;

  if (event.featured) {
    return (
      <article className="group rounded-2xl border border-black/[0.08] dark:border-[#2A2A2A] bg-white dark:bg-[#1C1C1E] overflow-hidden shadow-xs hover:border-black/[0.15] dark:hover:border-[#383838] transition-colors">
        <button
          type="button"
          onClick={(e) => onSelect(event.id, e.currentTarget)}
          aria-label={`Open ${event.title} gallery (${event.photos.length} photographs, ${event.certificates.length} certificate)`}
          className="w-full text-left grid grid-cols-1 @[680px]:grid-cols-12 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 dark:focus-visible:ring-[#0A84FF]"
        >
          {/* Featured Cover Photo */}
          <div className="@[680px]:col-span-7 bg-neutral-100 dark:bg-[#181818] overflow-hidden">
            <SmartImage
              src={event.coverPhoto.coverUrl}
              srcSet={coverSrcSet}
              sizes="(max-width: 680px) 100vw, 560px"
              alt={event.coverPhoto.alt}
              width={event.coverPhoto.width}
              height={event.coverPhoto.height}
              priority={true}
              objectFit="cover"
              className="aspect-[16/10] w-full h-full"
              imgClassName="group-hover:scale-[1.02] transition-transform duration-300 motion-reduce:transform-none"
            />
          </div>

          {/* Editorial Event Details */}
          <div className="@[680px]:col-span-5 flex flex-col justify-between gap-4 p-5 sm:p-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400">
                <Trophy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{event.statusLabel}</span>
              </div>

              <div>
                <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-neutral-900 dark:text-[#F5F5F5]">
                  {event.title}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-neutral-600 dark:text-[#A1A1AA] leading-relaxed">
                  {event.summary}
                </p>
              </div>

              <dl className="space-y-1.5 pt-1 text-xs text-neutral-600 dark:text-[#A1A1AA]">
                <div className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-neutral-400 dark:text-[#8E8E93]" aria-hidden="true" />
                  <dd>{event.date}</dd>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-neutral-400 dark:text-[#8E8E93]" aria-hidden="true" />
                  <dd>{event.location}</dd>
                </div>
                <div className="text-[11px] text-neutral-500 dark:text-[#8E8E93] pt-0.5">
                  Organized by {event.organizer}
                </div>
              </dl>
            </div>

            <div className="flex items-center justify-between gap-3 pt-3 border-t border-black/[0.06] dark:border-[#2A2A2A]">
              <div className="flex items-center gap-3 text-xs text-neutral-500 dark:text-[#8E8E93]">
                <span className="inline-flex items-center gap-1">
                  <Images className="h-3.5 w-3.5" aria-hidden="true" />
                  {event.photos.length} photos
                </span>
                <span className="inline-flex items-center gap-1">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  {event.certificates.length} certificate
                </span>
              </div>

              <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-[#0A84FF] group-hover:translate-x-0.5 transition-transform motion-reduce:transform-none">
                <span>View Gallery</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </button>
      </article>
    );
  }

  return (
    <article className="group flex flex-col rounded-2xl border border-black/[0.08] dark:border-[#2A2A2A] bg-white dark:bg-[#1C1C1E] overflow-hidden shadow-xs hover:border-black/[0.15] dark:hover:border-[#383838] transition-colors">
      <button
        type="button"
        onClick={(e) => onSelect(event.id, e.currentTarget)}
        aria-label={`Open ${event.title} gallery (${event.photos.length} photographs, ${event.certificates.length} certificate)`}
        className="flex flex-1 flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 dark:focus-visible:ring-[#0A84FF]"
      >
        <div className="w-full bg-neutral-100 dark:bg-[#181818] overflow-hidden">
          <SmartImage
            src={event.coverPhoto.coverUrl}
            srcSet={coverSrcSet}
            sizes="(max-width: 640px) 100vw, 480px"
            alt={event.coverPhoto.alt}
            width={event.coverPhoto.width}
            height={event.coverPhoto.height}
            priority={true}
            objectFit="cover"
            className="aspect-[16/10] w-full"
            imgClassName="group-hover:scale-[1.02] transition-transform duration-300 motion-reduce:transform-none"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5 w-full">
          <div className="space-y-2">
            <p className="text-[11px] font-medium text-neutral-500 dark:text-[#8E8E93]">
              {event.statusLabel}
            </p>

            <h2 className="text-base sm:text-lg font-semibold tracking-tight text-neutral-900 dark:text-[#F5F5F5]">
              {event.title}
            </h2>

            <dl className="space-y-1 text-xs text-neutral-600 dark:text-[#A1A1AA]">
              <div className="flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-neutral-400 dark:text-[#8E8E93]" aria-hidden="true" />
                <dd>{event.date}</dd>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-neutral-400 dark:text-[#8E8E93]" aria-hidden="true" />
                <dd className="truncate">{event.location}</dd>
              </div>
              {event.teamName && (
                <div className="text-[11px] text-neutral-500 dark:text-[#8E8E93]">
                  Team: <span className="font-medium text-neutral-700 dark:text-[#A1A1AA]">{event.teamName}</span>
                </div>
              )}
            </dl>
          </div>

          <div className="flex items-center justify-between gap-3 pt-3 border-t border-black/[0.06] dark:border-[#2A2A2A]">
            <div className="flex items-center gap-3 text-xs text-neutral-500 dark:text-[#8E8E93]">
              <span className="inline-flex items-center gap-1">
                <Images className="h-3.5 w-3.5" aria-hidden="true" />
                {event.photos.length} photos
              </span>
              <span className="inline-flex items-center gap-1">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                {event.certificates.length} certificate
              </span>
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-[#0A84FF] group-hover:translate-x-0.5 transition-transform motion-reduce:transform-none">
              <span>View Gallery</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
};
