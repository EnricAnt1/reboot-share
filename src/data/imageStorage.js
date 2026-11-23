const DB_NAME = 'reboot_share_db';
const DB_VERSION = 1;
const STORE_NAME = 'device_images';

function openDB() {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB no està disponible en aquest entorn'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = (event) => {
      resolve(event.target.result);
    };

    request.onerror = (event) => {
      reject(event.target.error);
    };
  });
}

/**
 * Desa un Blob o File d'imatge a IndexedDB associat a l'ID del dispositiu
 */
export async function saveDeviceImage(deviceId, blobOrFile) {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const record = {
        id: deviceId,
        blob: blobOrFile,
        mimeType: blobOrFile.type || 'image/jpeg',
        name: blobOrFile.name || `${deviceId}.jpg`,
        updatedAt: Date.now(),
      };
      const request = store.put(record);

      request.onsuccess = () => resolve(true);
      request.onerror = (event) => reject(event.target.error);
    });
  } catch (error) {
    console.error('Error desant imatge a IndexedDB:', error);
    return false;
  }
}

/**
 * Recupera el registre d'imatge (Blob) de IndexedDB per al dispositiu
 */
export async function getDeviceImage(deviceId) {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(deviceId);

      request.onsuccess = (event) => {
        const result = event.target.result;
        if (result && result.blob) {
          resolve(result);
        } else {
          resolve(null);
        }
      };
      request.onerror = (event) => reject(event.target.error);
    });
  } catch (error) {
    console.error('Error llegint imatge de IndexedDB:', error);
    return null;
  }
}

/**
 * Elimina la imatge associada a un dispositiu de IndexedDB
 */
export async function deleteDeviceImage(deviceId) {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.delete(deviceId);

      request.onsuccess = () => resolve(true);
      request.onerror = (event) => reject(event.target.error);
    });
  } catch (error) {
    console.error('Error eliminant imatge de IndexedDB:', error);
    return false;
  }
}
