export type AchievementCategoryTab = 'hackathons' | 'workshops' | 'courses';

export type HackathonPhotoType =
  | 'team_photograph'
  | 'award_photograph'
  | 'project_demonstration_photograph'
  | 'event_photograph'
  | 'casual_memory_photograph';

export type CertificateAssetType =
  | 'achievement_certificate'
  | 'participation_certificate'
  | 'workshop_certificate'
  | 'course_certificate';

export type AssetPrivacyStatus = 'clear' | 'pending_privacy_review';

export interface HackathonPhoto {
  id: string;
  title: string;
  photoType: HackathonPhotoType;
  typeLabel: string;
  thumbUrl: string;
  coverUrl: string;
  fullUrl: string;
  alt: string;
  width: number;
  height: number;
  isRecommendedCover?: boolean;
  privacyStatus: AssetPrivacyStatus;
  privacyNote?: string;
}

export interface CertificateAsset {
  id: string;
  title: string;
  category: AchievementCategoryTab;
  certificateType: CertificateAssetType;
  issuer: string;
  date: string;
  isPdf: boolean;
  previewUrl: string;
  fullPreviewUrl: string;
  originalPdfUrl?: string;
  alt: string;
  width: number | null;
  height: number | null;
  privacyStatus: AssetPrivacyStatus;
  privacyNote?: string;
}

export interface HackathonEventAlbum {
  id: string;
  title: string;
  shortTitle: string;
  featured: boolean;
  date: string;
  location: string;
  organizer: string;
  teamName?: string;
  statusLabel: string;
  summary: string;
  coverPhoto: HackathonPhoto;
  photos: HackathonPhoto[];
  certificates: CertificateAsset[];
}

export interface AchievementSummaryCounts {
  hackathons: number;
  workshops: number;
  courses: number;
  totalPhotos: number;
  totalCertificates: number;
  totalAssets: number;
}
