# Profile Image Directory

To use your real photograph:
1. Place your photo here: `frontend/public/assets/profile/pranav.jpg` (or `.png`/`.webp`).
2. Verify or update `avatar.src` in `frontend/src/data/profile.ts`:
   ```ts
   avatar: {
     src: '/assets/profile/pranav.jpg',
     alt: 'Pranav Mathur',
     fallbackInitials: 'PM',
   }
   ```
3. If no image file is found, the profile card automatically displays a clean, macOS-styled initials fallback (`PM`).

