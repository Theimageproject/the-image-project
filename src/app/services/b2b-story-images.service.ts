import { Injectable } from '@angular/core';

const DRIVE_FOLDER_ID = '1y3YV9ajp918rKFu7ynwLgpFkMRYdHi4U';
const DRIVE_FILES_URL = 'https://www.googleapis.com/drive/v3/files';
const IMAGE_TYPES = new Set(['image/svg+xml', 'image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif']);
const DATABASE_NAME = 'the-image-project-stories';
const DATABASE_VERSION = 1;
const IMAGE_STORE = 'b2b-images';
const REQUEST_TIMEOUT_MS = 30_000;

interface DriveImageFile {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime: string;
  resourceKey?: string;
}

interface DriveImageListResponse {
  files: DriveImageFile[];
  nextPageToken?: string;
}

interface CachedB2BStoryImage extends DriveImageFile {
  blob: Blob;
}

export interface B2BStoryImage {
  id: string;
  alt: string;
  src: string;
}

@Injectable({ providedIn: 'root' })
export class B2BStoryImagesService {
  // Leave empty to use the synced logo gallery. Only use a restricted browser key here.
  private readonly apiKey: string = '';
  private galleryRequest: Promise<B2BStoryImage[]> | null = null;
  private activeObjectUrls: string[] = [];

  loadImages(): Promise<B2BStoryImage[]> {
    if (this.galleryRequest) return this.galleryRequest;

    this.galleryRequest = this.loadLatestImages().catch(error => {
      this.galleryRequest = null;
      throw error;
    });
    return this.galleryRequest;
  }

  private async loadLatestImages(): Promise<B2BStoryImage[]> {
    if (!this.apiKey) {
      const response = await fetch('/img/brand-logos.json', { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
      if (!response.ok) throw new Error('Could not load brand logos.');
      return response.json();
    }

    const driveFiles = await this.listFolderImages(this.apiKey);
    const cachedFiles = await this.readCache().catch(() => []);
    const cachedById = new Map(cachedFiles.map(file => [file.id, file]));
    const images: CachedB2BStoryImage[] = [];
    let cacheChanged = cachedFiles.length !== driveFiles.length;

    for (const file of driveFiles) {
      const cached = cachedById.get(file.id);
      if (cached?.blob.size && cached.modifiedTime === file.modifiedTime) {
        images.push({ ...file, blob: cached.blob });
      } else {
        images.push(await this.fetchDriveImage(file, this.apiKey));
        cacheChanged = true;
      }
    }

    if (cacheChanged) {
      await this.writeCache(images).catch(() => {
        // Render the downloaded images even when IndexedDB is unavailable.
      });
    }
    return this.toViewImages(images);
  }

  private async listFolderImages(apiKey: string): Promise<DriveImageFile[]> {
    const query = new URLSearchParams({
      q: `'${DRIVE_FOLDER_ID}' in parents and trashed = false and mimeType contains 'image/'`,
      fields: 'nextPageToken,files(id,name,mimeType,modifiedTime,resourceKey)',
      orderBy: 'name_natural',
      pageSize: '1000',
    });
    const images: DriveImageFile[] = [];
    let pageToken: string | undefined;
    do {
      if (pageToken) query.set('pageToken', pageToken);
      const response = await fetch(`${DRIVE_FILES_URL}?${query}`, {
        headers: { 'X-Goog-Api-Key': apiKey },
        cache: 'no-store',
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      if (!response.ok) throw new Error(`Could not list the Drive folder (${response.status}).`);
      const page = await response.json() as DriveImageListResponse;
      images.push(...page.files.filter(file => IMAGE_TYPES.has(file.mimeType)));
      pageToken = page.nextPageToken;
    } while (pageToken);
    return images;
  }

  private async fetchDriveImage(file: DriveImageFile, apiKey: string): Promise<CachedB2BStoryImage> {
    const headers = new Headers({ 'X-Goog-Api-Key': apiKey });
    if (file.resourceKey) headers.set('X-Goog-Drive-Resource-Keys', `${file.id}/${file.resourceKey}`);

    for (let attempt = 0; attempt < 3; attempt += 1) {
      const response = await fetch(`${DRIVE_FILES_URL}/${encodeURIComponent(file.id)}?alt=media`, {
        headers,
        cache: 'no-store',
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      if ((response.status === 429 || response.status >= 500) && attempt < 2) {
        await new Promise(resolve => window.setTimeout(resolve, 1000 * (attempt + 1)));
        continue;
      }
      if (!response.ok) {
        throw new Error(`Could not download ${file.name} (${response.status}).`);
      }

      const blob = await response.blob();
      if (!blob.size || !IMAGE_TYPES.has(blob.type)) {
        throw new Error(`The Drive response for ${file.name} was not a valid image.`);
      }
      return { ...file, blob };
    }

    throw new Error(`The image request for ${file.name} was rate-limited. Please try again.`);
  }

  private async readCache(): Promise<CachedB2BStoryImage[]> {
    const database = await this.openDatabase();
    return new Promise((resolve, reject) => {
      const request = database.transaction(IMAGE_STORE, 'readonly')
        .objectStore(IMAGE_STORE)
        .getAll();
      database.close();
      request.onsuccess = () => resolve(request.result as CachedB2BStoryImage[]);
      request.onerror = () => reject(request.error || new Error('Could not read the image cache.'));
    });
  }

  private async writeCache(images: CachedB2BStoryImage[]): Promise<void> {
    const database = await this.openDatabase();
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(IMAGE_STORE, 'readwrite');
      const store = transaction.objectStore(IMAGE_STORE);
      store.clear();
      images.forEach(image => store.put(image));
      database.close();
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error || new Error('Could not save the image cache.'));
      transaction.onabort = () => reject(transaction.error || new Error('Saving the image cache was cancelled.'));
    });
  }

  private openDatabase(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains(IMAGE_STORE)) {
          database.createObjectStore(IMAGE_STORE, { keyPath: 'id' });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Could not open the image cache.'));
    });
  }

  private toViewImages(images: CachedB2BStoryImage[]): B2BStoryImage[] {
    this.activeObjectUrls.forEach(url => URL.revokeObjectURL(url));
    this.activeObjectUrls = [];
    return images.map((image, index) => ({
      id: image.id,
      alt: `B2B partnership story: ${image.name.replace(/\.[^.]+$/, '').replaceAll('_', ' ') || `image ${index + 1}`}`,
      src: this.createObjectUrl(image.blob),
    }));
  }

  private createObjectUrl(blob: Blob): string {
    const url = URL.createObjectURL(blob);
    this.activeObjectUrls.push(url);
    return url;
  }
}
