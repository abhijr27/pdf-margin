import { PDFDocument } from 'pdf-lib';
import './style.css';

// ── State ──
let selectedFile = null;

// ── DOM Setup ──
document.querySelector('#app').innerHTML = `
  <div class="container">
    <h1>📄 PDF Margin Modifier</h1>
    <p class="subtitle">Add margins to your PDF files — processed entirely in your browser</p>

    <div class="upload-section">
      <div class="drop-zone" id="dropZone">
        <div class="drop-zone-icon">📁</div>
        <div class="drop-zone-text">Drag & drop your PDF here</div>
        <div class="drop-zone-subtext">Supports multi-page PDFs</div>
      </div>

      <div class="or-text">— or —</div>

      <button type="button" class="select-btn" id="selectBtn">Select PDF File</button>
      <input type="file" id="fileInput" accept=".pdf,application/pdf" hidden />

      <div class="file-info" id="fileInfo"></div>
    </div>

    <div class="margins-section">
      <div class="margins-title">Margins <span class="optional">(optional, in mm)</span></div>
      <div class="margins-grid">
        <div class="input-group">
          <label for="marginTop">Top</label>
          <input type="number" id="marginTop" placeholder="0" min="0" step="0.1" />
        </div>
        <div class="input-group">
          <label for="marginRight">Right</label>
          <input type="number" id="marginRight" placeholder="0" min="0" step="0.1" />
        </div>
        <div class="input-group">
          <label for="marginBottom">Bottom</label>
          <input type="number" id="marginBottom" placeholder="0" min="0" step="0.1" />
        </div>
        <div class="input-group">
          <label for="marginLeft">Left</label>
          <input type="number" id="marginLeft" placeholder="0" min="0" step="0.1" />
        </div>
      </div>
    </div>

    <button class="modify-btn" id="modifyBtn" disabled>Modify</button>

    <div class="loader" id="loader">
      <div class="spinner"></div>
      <span>Processing…</span>
    </div>

    <div class="toast" id="toast"></div>
  </div>
`;

// ── DOM References ──
const dropZone = document.getElementById('dropZone');
const selectBtn = document.getElementById('selectBtn');
const fileInput = document.getElementById('fileInput');
const fileInfo = document.getElementById('fileInfo');
const modifyBtn = document.getElementById('modifyBtn');
const loader = document.getElementById('loader');
const toast = document.getElementById('toast');

// ── Helpers ──
function showToast(msg, type = 'error') {
  toast.textContent = msg;
  toast.className = `toast show ${type}`;
  setTimeout(() => (toast.className = 'toast'), 4000);
}

function setFile(file) {
  if (!file) return;
  if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
    showToast('Please select a PDF file');
    return;
  }
  selectedFile = file;
  const size = (file.size / 1024 / 1024).toFixed(2);
  fileInfo.textContent = `✓  ${file.name}  (${size} MB)`;
  fileInfo.classList.add('show');
  modifyBtn.disabled = false;
}

// ── File Select Button ──
selectBtn.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', () => {
  if (fileInput.files.length) {
    setFile(fileInput.files[0]);
  }
});

// ── Drag & Drop ──
let dragDepth = 0;                  // track nested drag enter/leave

dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragenter', (e) => {
  e.preventDefault();
  dragDepth++;
  dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();               // required to allow drop
  e.dataTransfer.dropEffect = 'copy';
});

dropZone.addEventListener('dragleave', (e) => {
  e.preventDefault();
  dragDepth--;
  if (dragDepth === 0) dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dragDepth = 0;
  dropZone.classList.remove('dragover');
  if (e.dataTransfer.files.length) {
    setFile(e.dataTransfer.files[0]);
  }
});

// Prevent browser from opening dropped file in a new tab
document.addEventListener('dragover', (e) => e.preventDefault());
document.addEventListener('drop', (e) => e.preventDefault());

// ── Modify Button ──
modifyBtn.addEventListener('click', async () => {
  if (!selectedFile) {
    showToast('Please select a PDF first');
    return;
  }

  const topInput = document.getElementById('marginTop');
  const rightInput = document.getElementById('marginRight');
  const bottomInput = document.getElementById('marginBottom');
  const leftInput = document.getElementById('marginLeft');

  const top = Math.max(0, parseFloat(topInput.value) || 0);
  const right = Math.max(0, parseFloat(rightInput.value) || 0);
  const bottom = Math.max(0, parseFloat(bottomInput.value) || 0);
  const left = Math.max(0, parseFloat(leftInput.value) || 0);

  // Clear fields immediately after clicking Modify
  topInput.value = '';
  rightInput.value = '';
  bottomInput.value = '';
  leftInput.value = '';

  loader.classList.add('show');
  modifyBtn.disabled = true;

  try {
    const buf = await selectedFile.arrayBuffer();
    const srcPdf = await PDFDocument.load(buf);
    const outPdf = await PDFDocument.create();

    // 1 mm = 2.834645669 PDF points
    const mm = 2.834645669;
    const tPts = top * mm, rPts = right * mm, bPts = bottom * mm, lPts = left * mm;

    for (const page of srcPdf.getPages()) {
      const { width, height } = page.getSize();
      const [embedded] = await outPdf.embedPages([page]);

      const newWidth = width + lPts + rPts;
      const newHeight = height + tPts + bPts;
      const newPage = outPdf.addPage([newWidth, newHeight]);

      // Draw the original page content with offsets to create margins
      newPage.drawPage(embedded, { x: lPts, y: bPts });
    }

    const bytes = await outPdf.save();
    const blob  = new Blob([bytes], { type: 'application/pdf' });
    const url   = URL.createObjectURL(blob);

    const a  = document.createElement('a');
    a.href     = url;
    a.download = selectedFile.name.replace(/\.pdf$/i, '') + '-modified.pdf';
    a.click();
    URL.revokeObjectURL(url);

    showToast('Done! Your modified PDF is downloading.', 'success');

    // Reset
    selectedFile = null;
    fileInfo.classList.remove('show');
    modifyBtn.disabled = true;
    fileInput.value = '';
  } catch (err) {
    console.error(err);
    showToast('Failed to process PDF: ' + err.message);
  } finally {
    loader.classList.remove('show');
    modifyBtn.disabled = !selectedFile;
  }
});
