import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js';
import { getAuth, signInAnonymously } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js';
import { getStorage, ref, uploadBytesResumable } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-storage.js';
import { firebaseConfig, firebaseIsConfigured } from './firebase-config.js';

const input = document.querySelector('#file-input');
const dropZone = document.querySelector('#drop-zone');
const form = document.querySelector('#upload-form');
const submit = document.querySelector('#submit-button');
const summary = document.querySelector('#file-summary');
const message = document.querySelector('#form-message');
const progressList = document.querySelector('#progress-list');
let files = [];

function setFiles(selected) {
  files = [...selected].filter((file) => file.type.startsWith('image/') || file.type.startsWith('video/'));
  summary.textContent = files.length ? `${files.length} dosya seçildi · ${(files.reduce((n, file) => n + file.size, 0) / 1024 / 1024).toFixed(1)} MB` : '';
  submit.disabled = !files.length || !firebaseIsConfigured;
}
input.addEventListener('change', () => setFiles(input.files));
['dragenter', 'dragover'].forEach((event) => dropZone.addEventListener(event, (e) => { e.preventDefault(); dropZone.classList.add('dragover'); }));
['dragleave', 'drop'].forEach((event) => dropZone.addEventListener(event, (e) => { e.preventDefault(); dropZone.classList.remove('dragover'); }));
dropZone.addEventListener('drop', (event) => setFiles(event.dataTransfer.files));

function safeFolderName(value) {
  return (value.trim() || 'isimsiz').toLocaleLowerCase('tr-TR').replace(/[^a-z0-9ğüşöçıİ]/gi, '-').replace(/-+/g, '-').slice(0, 50);
}
function renderProgress(file) {
  const item = document.createElement('div'); item.className = 'progress-item';
  item.innerHTML = `<div class="progress-label"><span>${file.name}</span><span>0%</span></div><div class="progress-track"><div class="progress-bar"></div></div>`;
  progressList.append(item); return item;
}
function uploadFile(storage, file, folder, index) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const cleanName = file.name.replace(/[\\/#?]/g, '_');
  const path = `wedding-uploads/${folder}/${timestamp}-${index}-${cleanName}`;
  const task = uploadBytesResumable(ref(storage, path), file, { contentType: file.type, customMetadata: { uploaderName: folder } });
  const row = renderProgress(file); const bar = row.querySelector('.progress-bar'); const percent = row.querySelector('.progress-label span:last-child');
  return new Promise((resolve, reject) => task.on('state_changed', (snapshot) => { const value = Math.round(snapshot.bytesTransferred / snapshot.totalBytes * 100); bar.style.width = `${value}%`; percent.textContent = `${value}%`; }, reject, resolve));
}

if (!firebaseIsConfigured) message.textContent = 'Yüklemeyi açmak için önce js/firebase-config.js dosyasına Firebase ayarlarınızı ekleyin.';
form.addEventListener('submit', async (event) => {
  event.preventDefault(); if (!files.length || !firebaseIsConfigured) return;
  submit.disabled = true; progressList.innerHTML = ''; message.textContent = '';
  try {
    const app = initializeApp(firebaseConfig); const auth = getAuth(app); const storage = getStorage(app);
    await signInAnonymously(auth);
    const folder = safeFolderName(document.querySelector('#uploader-name').value);
    await Promise.all(files.map((file, index) => uploadFile(storage, file, folder, index)));
    window.location.href = 'thanks.html';
  } catch (error) {
    console.error(error); message.textContent = 'Yükleme tamamlanamadı. İnternet bağlantınızı kontrol edip tekrar deneyin.'; submit.disabled = false;
  }
});
