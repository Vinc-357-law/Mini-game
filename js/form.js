// Game 1: mã QR cho khách đoán nghề (Google Form do chủ tiệc tự tạo).
// Ưu tiên ảnh QR chủ tiệc tải lên trong Cài đặt; chưa có ảnh mà có link thì web tự vẽ QR từ link
// (thư viện qrcode-generator, MIT — assets/vendor/qrcode.js).
import * as store from './storage.js';

export const formUrl = () => (store.settings().formUrl || '').trim();
export const qrImage = () => store.settings().qrImage || '';
export const hasQR = () => !!qrImage() || /^https?:\/\/\S+$/.test(formUrl());

export function qrSVG(text) {
  if (typeof window.qrcode !== 'function' || !text) return '';
  const q = window.qrcode(0, 'M');
  q.addData(text);
  q.make();
  return q.createSvgTag({ cellSize: 8, margin: 2, scalable: true }).replace('fill="black"', 'fill="#1f2a22"');
}
