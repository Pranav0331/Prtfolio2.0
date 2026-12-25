import type { CustomWallpaperMeta } from '../types/settings.types';

const DB_NAME = 'portfolio-os-wallpaper-db';
const DB_VERSION = 1;
const STORE_NAME = 'customWallpaper';
const ACTIVE_KEY = 'active';

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_DESKTOP_WIDTH = 1920;
const MAX_DESKTOP_HEIGHT = 1080;

interface StoredCustomWallpaperRecord {
  blob: Blob;
  meta: CustomWallpaperMeta;
}

const openDatabase = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable in this browser.'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Failed to open IndexedDB.'));
  });
};

const loadImageElement = (url: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Selected file could not be decoded as a valid image.'));
    img.src = url;
  });
};

/**
 * Validates, locally resizes (up to 1920x1080), compresses to WebP, and stores a visitor-uploaded
 * wallpaper in IndexedDB without sending anything to external servers.
 */
export const processAndSaveCustomWallpaper = async (
  file: File
): Promise<{ blob: Blob; meta: CustomWallpaperMeta }> => {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error('Unsupported format. Please choose a JPEG, PNG, or WebP image.');
  }

  if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
    throw new Error('File must be smaller than 10 MB.');
  }

  const tempUrl = URL.createObjectURL(file);
  try {
    const img = await loadImageElement(tempUrl);
    const srcW = img.naturalWidth;
    const srcH = img.naturalHeight;

    if (!srcW || !srcH) {
      throw new Error('Image dimensions could not be verified.');
    }

    const scale = Math.min(1, MAX_DESKTOP_WIDTH / srcW, MAX_DESKTOP_HEIGHT / srcH);
    const targetW = Math.max(1, Math.round(srcW * scale));
    const targetH = Math.max(1, Math.round(srcH * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Browser canvas rendering is unavailable.');
    }

    ctx.drawImage(img, 0, 0, targetW, targetH);

    const compressedBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(blob);
          } else {
            canvas.toBlob(
              (fallback) =>
                fallback
                  ? resolve(fallback)
                  : reject(new Error('Failed to encode compressed wallpaper image.')),
              'image/jpeg',
              0.86
            );
          }
        },
        'image/webp',
        0.86
      );
    });

    const meta: CustomWallpaperMeta = {
      name: file.name.replace(/\.[^.]+$/, '') || 'Custom Photo',
      width: targetW,
      height: targetH,
      byteSize: compressedBlob.size,
      updatedAt: Date.now(),
    };

    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const record: StoredCustomWallpaperRecord = { blob: compressedBlob, meta };
      const req = store.put(record, ACTIVE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error || new Error('Failed to save wallpaper locally.'));
      tx.oncomplete = () => db.close();
    });

    return { blob: compressedBlob, meta };
  } finally {
    URL.revokeObjectURL(tempUrl);
  }
};

export const loadCustomWallpaperRecord =
  async (): Promise<StoredCustomWallpaperRecord | null> => {
    try {
      const db = await openDatabase();
      return await new Promise<StoredCustomWallpaperRecord | null>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(ACTIVE_KEY);
        req.onsuccess = () => {
          const result = req.result as StoredCustomWallpaperRecord | undefined;
          resolve(result && result.blob instanceof Blob ? result : null);
        };
        req.onerror = () => reject(req.error);
        tx.oncomplete = () => db.close();
      });
    } catch {
      return null;
    }
  };

export const clearCustomWallpaperRecord = async (): Promise<void> => {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(ACTIVE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
      tx.oncomplete = () => db.close();
    });
  } catch {
    // Graceful no-op if IndexedDB is blocked in private mode
  }
};
