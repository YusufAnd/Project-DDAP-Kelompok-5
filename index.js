function setActiveNav() {

  const currentPage =
    window.location.pathname.split('/').pop();

  document.querySelectorAll('.nav-item').forEach(item => {

    item.classList.remove('active');

    const href = item.getAttribute('href');

    if (href === currentPage) {
      item.classList.add('active');
    }

  });
}

function formatRupiah(num) {
  if (!num && num !== 0) return '';
  return 'Rp ' + Number(num).toLocaleString('id-ID');
}

function parseRupiah(str) {
  return parseInt(str.replace(/[^0-9]/g, '')) || 0;
}

function initAmountInput() {
  document.querySelectorAll('.amount-input-wrap input').forEach(input => {
    input.addEventListener('input', function () {
      let val = this.value.replace(/[^0-9]/g, '');
      if (val) {
        this.value = Number(val).toLocaleString('id-ID');
      }
    });
  });
}

function initTabSwitcher() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const parent = this.closest('.tab-switcher');
      parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      // Update form context (Pemasukan / Pengeluaran)
      const type = this.textContent.trim();
      const catSelect = document.querySelector('.select-wrap select');
      if (catSelect && type === 'Pemasukan') {
        catSelect.innerHTML = `
          <option>Pendapatan</option>
          <option>Beasiswa</option>
          <option>Uang Saku</option>
          <option>Lainnya</option>
        `;
      } else if (catSelect) {
        catSelect.innerHTML = `
          <option>Makanan & Minuman</option>
          <option>Transportasi</option>
          <option>Belanja</option>
          <option>Tagihan</option>
          <option>Hiburan</option>
          <option>Kost</option>
          <option>Lainnya</option>
        `;
      }
    });
  });
}

function initFilterTabs() {
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

function initPagination() {
  document.querySelectorAll('.page-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      if (this.dataset.arrow) return;
      document.querySelectorAll('.page-btn:not([data-arrow])').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

function initVizToggle() {
  document.querySelectorAll('.viz-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.viz-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

function initFormSave() {
  const saveBtn = document.querySelector('.btn-primary');
  const cancelBtn = document.querySelector('.btn-secondary');
  if (saveBtn) {
    saveBtn.addEventListener('click', function () {
      const amount = document.querySelector('.amount-input-wrap input');
      const category = document.querySelector('.select-wrap select');
      const date = document.querySelector('.date-input-wrap input');
      if (!amount || !amount.value.replace(/[^0-9]/g, '')) {
        showToast('Masukkan jumlah transaksi terlebih dahulu.', 'error');
        return;
      }
      if (!date || !date.value) {
        showToast('Pilih tanggal transaksi.', 'error');
        return;
      }
      showToast('Transaksi berhasil disimpan!', 'success');
      setTimeout(() => window.location.href = 'riwayat.html', 1200);
    });
  }
  if (cancelBtn) {
    cancelBtn.addEventListener('click', function () {
      window.history.back();
    });
  }
}

function showToast(msg, type = 'success') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = `
      position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%) translateY(16px);
      background: ${type === 'success' ? '#1a2a6c' : '#e53935'};
      color: white; padding: 12px 24px; border-radius: 99px; font-size: 0.9rem; font-weight: 600;
      box-shadow: 0 8px 32px rgba(0,0,0,0.18); z-index: 9999; opacity: 0;
      transition: all 0.3s ease; pointer-events: none;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.background = type === 'success' ? '#1a2a6c' : '#e53935';
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(16px)';
  }, 2500);
}

function drawDonutChart(canvasId, segments, total) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const cx = canvas.width / 2, cy = canvas.height / 2;
  const outerR = Math.min(cx, cy) - 8;
  const innerR = outerR * 0.62;
  let startAngle = -Math.PI / 2;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  segments.forEach(seg => {
    const sliceAngle = (seg.value / total) * 2 * Math.PI;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outerR, startAngle, startAngle + sliceAngle);
    ctx.closePath();
    ctx.fillStyle = seg.color;
    ctx.fill();
    startAngle += sliceAngle;
  });

  ctx.beginPath();
  ctx.arc(cx, cy, innerR, 0, 2 * Math.PI);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
}

function drawBarChart(canvasId, data) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  const max = Math.max(...data);
  const barW = Math.floor((w - (data.length - 1) * 5) / data.length);
  ctx.clearRect(0, 0, w, h);

  data.forEach((val, i) => {
    const barH = Math.max(4, (val / max) * (h - 10));
    const x = i * (barW + 5);
    const y = h - barH;
    ctx.fillStyle = '#3d5af1';
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(x, y, barW, barH, [3, 3, 0, 0]);
    } else {
      ctx.rect(x, y, barW, barH);
    }
    ctx.fill();
  });
}

function initGroupedBars() {
  const groups = document.querySelectorAll('.group-col');
  groups.forEach(group => {
    const budget = group.dataset.budget;
    const actual = group.dataset.actual;
    const maxH = 110;
    const maxVal = Math.max(Number(budget), Number(actual), 1);
    const budgetBar = group.querySelector('.bar-budget');
    const actualBar = group.querySelector('.bar-actual');
    if (budgetBar) budgetBar.style.height = Math.max(4, (budget / maxVal) * maxH) + 'px';
    if (actualBar) {
      actualBar.style.height = Math.max(4, (actual / maxVal) * maxH) + 'px';
      if (Number(actual) > Number(budget)) {
        actualBar.classList.remove('normal');
        actualBar.classList.add('over');
      }
    }
  });
}

function animateProgressBars() {
  document.querySelectorAll('.progress-fill').forEach(bar => {
    const target = bar.dataset.width || bar.style.width;
    bar.style.width = '0%';
    setTimeout(() => { bar.style.width = target; }, 100);
  });
}

function initSavingsBar() {
  const bar = document.querySelector('.savings-bar');
  if (bar) {
    const pct = bar.dataset.pct || '75';
    bar.style.width = '0%';
    setTimeout(() => { bar.style.width = pct + '%'; }, 200);
  }
}

function initStatBars() {
  document.querySelectorAll('.stat-bar').forEach(bar => {
    const w = bar.dataset.width;
    if (w) { bar.style.width = '0'; setTimeout(() => { bar.style.width = w; }, 150); }
  });
}

document.addEventListener('DOMContentLoaded', function () {
  setActiveNav();

  initAmountInput();
  initTabSwitcher();
  initFilterTabs();
  initPagination();
  initVizToggle();
  initFormSave();
  initGroupedBars();
  animateProgressBars();
  initSavingsBar();
  initStatBars();

  // Draw charts if canvases exist
  drawDonutChart('donutChart', [
    { value: 71.4, color: '#1a2a6c' },
    { value: 26.8, color: '#3d5af1' },
    { value: 1.8, color: '#93c5fd' },
  ], 100);

  drawBarChart('barChart', [18, 25, 30, 22, 28, 35, 20, 32, 40, 36, 29, 45, 38, 50]);

  // FAB
  const fab = document.querySelector('.fab');
  if (fab) fab.addEventListener('click', () => navigate('transaksi'));
});