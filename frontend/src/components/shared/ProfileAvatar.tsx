import React, { useState } from 'react';
import { PROFILE_DATA } from '../../data/profile';

interface ProfileAvatarProps {
  src?: string;
  alt?: string;
  fallbackInitials?: string;
  className?: string;
  fallbackTextClassName?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Renders the profile photograph with an underlying initials fallback so there
 * is never a blank flash before image decode or if the asset fails to load.
 */
export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  src = PROFILE_DATA.avatar.src,
  alt = PROFILE_DATA.avatar.alt,
  fallbackInitials = PROFILE_DATA.avatar.fallbackInitials,
  className = 'h-20 w-20 rounded-full',
  fallbackTextClassName = 'text-2xl',
  loading = 'eager',
}) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden select-none bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 ${className}`}
    >
      <div
        className={`flex h-full w-full items-center justify-center text-white font-bold tracking-wider ${fallbackTextClassName}`}
        aria-label={imageError ? fallbackInitials : undefined}
        aria-hidden={!imageError}
      >
        {fallbackInitials}
      </div>

      {!imageError && (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-200 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
};

export default ProfileAvatar;
