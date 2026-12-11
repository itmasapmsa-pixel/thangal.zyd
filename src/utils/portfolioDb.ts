import type { MediaType, PortfolioItemView, StoredPortfolioRecord } from '../types/studio';

const DB_NAME = 'zyd_editzz_studio_db';
const STORE_NAME = 'portfolio_items';
const DB_VERSION = 1;

function openStudioDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('createdAt', 'createdAt', { unique: false });
        store.createIndex('type', 'type', { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open studio database.'));
  });
}

export async function loadPortfolioItems(): Promise<PortfolioItemView[]> {
  const db = await openStudioDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const request = store.getAll();

    request.onsuccess = () => {
      const records = (request.result as StoredPortfolioRecord[]) ?? [];
      records.sort((a, b) => b.createdAt - a.createdAt);
      const views: PortfolioItemView[] = records.map((rec) => ({
        id: rec.id,
        type: rec.type,
        title: rec.title,
        category: rec.category,
        description: rec.description,
        fileName: rec.fileName,
        mimeType: rec.mimeType,
        mediaUrl: URL.createObjectURL(rec.mediaBlob),
        thumbnailUrl: rec.thumbnailBlob ? URL.createObjectURL(rec.thumbnailBlob) : undefined,
        createdAt: rec.createdAt,
      }));
      resolve(views);
    };

    request.onerror = () => reject(request.error ?? new Error('Failed to load portfolio items.'));
  });
}

export async function savePortfolioItem(input: {
  type: MediaType;
  title: string;
  category: string;
  description: string;
  file: File;
  thumbnailFile?: File | null;
}): Promise<PortfolioItemView> {
  const db = await openStudioDb();
  const id = `${input.type}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const record: StoredPortfolioRecord = {
    id,
    type: input.type,
    title: input.title.trim(),
    category: input.category,
    description: input.description.trim(),
    fileName: input.file.name,
    mimeType: input.file.type || (input.type === 'video' ? 'video/mp4' : 'image/png'),
    mediaBlob: input.file,
    thumbnailBlob: input.thumbnailFile ?? undefined,
    createdAt: Date.now(),
  };

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const request = store.put(record);

    request.onsuccess = () => {
      resolve({
        id: record.id,
        type: record.type,
        title: record.title,
        category: record.category,
        description: record.description,
        fileName: record.fileName,
        mimeType: record.mimeType,
        mediaUrl: URL.createObjectURL(record.mediaBlob),
        thumbnailUrl: record.thumbnailBlob ? URL.createObjectURL(record.thumbnailBlob) : undefined,
        createdAt: record.createdAt,
      });
    };

    request.onerror = () => reject(request.error ?? new Error('Failed to save portfolio item.'));
  });
}

export async function removePortfolioItem(id: string): Promise<void> {
  const db = await openStudioDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const request = store.delete(id);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error ?? new Error('Failed to delete portfolio item.'));
  });
}
