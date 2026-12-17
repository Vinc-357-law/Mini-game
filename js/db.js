// Lưu dữ liệu lớn trong IndexedDB (không giới hạn 5MB như localStorage):
// - photos: thẻ kỷ niệm Game 1
// - files:  tệp chủ tiệc chọn trong Cài đặt (video bé bốc quà)
const DB_NAME = 'thoinoi-photos';
const STORE = 'photos';
const FILES = 'files';
let dbp = null;

function open() {
  if (!dbp) {
    dbp = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 2);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true });
        if (!db.objectStoreNames.contains(FILES)) db.createObjectStore(FILES);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => { dbp = null; reject(req.error); };
    });
  }
  return dbp;
}

async function tx(mode, fn, name = STORE) {
  const db = await open();
  return new Promise((resolve, reject) => {
    const t = db.transaction(name, mode);
    const store = t.objectStore(name);
    const out = fn(store);
    t.oncomplete = () => resolve(out && 'result' in out ? out.result : out);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error || new Error('Bộ nhớ trình duyệt từ chối lưu'));
  });
}

export const addPhoto = (photo) => tx('readwrite', (s) => s.add(photo));
export const allPhotos = () => tx('readonly', (s) => s.getAll());
export const deletePhoto = (id) => tx('readwrite', (s) => s.delete(id));
export const clearPhotos = () => tx('readwrite', (s) => s.clear());
export const countPhotos = () => tx('readonly', (s) => s.count());

// Tệp lớn theo tên: { blob, name, size, type, ts }
export const putFile = (key, file) => tx('readwrite', (s) => s.put(file, key), FILES);
export const getFile = (key) => tx('readonly', (s) => s.get(key), FILES);
export const deleteFile = (key) => tx('readwrite', (s) => s.delete(key), FILES);
