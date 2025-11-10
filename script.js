// ==== script.js — Joki Tugas by Juan (Final Futuristic Version) ====

// Jalankan saat DOM siap
document.addEventListener('DOMContentLoaded', () => {
    // Tahun otomatis
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  
    // Ripple effect di semua tombol
    document.body.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn');
      if (!btn) return;
      createRipple(btn, e);
    });
  
    // Toast interaksi kecil
    document.querySelectorAll('a[href*="wa.me"]').forEach(a => {
      a.addEventListener('click', () => showToast('Membuka WhatsApp...'));
    });
    document.querySelectorAll('a[href*="instagram.com"]').forEach(a => {
      a.addEventListener('click', () => showToast('Membuka Instagram...'));
    });
    document.querySelectorAll('a[href*="mailto:"]').forEach(a => {
      a.addEventListener('click', () => showToast('Membuka Email...'));
    });
  
    // Tombol download
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
      downloadBtn.addEventListener('click', exportHTML);
    }
  
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        document.documentElement.classList.toggle('alt');
        showToast('Mode tampilan diubah');
      });
    }
  
    // Animasi muncul untuk panel kontak bawah
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.2 });
  
    document.querySelectorAll('.panel').forEach(panel => {
      panel.style.opacity = '0';
      panel.style.transform = 'translateY(30px)';
      panel.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      observer.observe(panel);
    });
  
    // Keyboard shortcut (J = buka WA)
    window.addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() === 'j') {
        showToast('Membuka WhatsApp Juan...');
        window.open('https://wa.me/6285645700071?text=Hallo%20Juan%2C%20saya%20mau%20joki%20tugas%20dong', '_blank');
      }
    });
  });
  
  
  // === Fungsi ripple ===
  function createRipple(el, e) {
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.2;
    const span = document.createElement('span');
    span.style.position = 'absolute';
    span.style.width = span.style.height = `${size}px`;
    span.style.left = `${e.clientX - rect.left - size / 2}px`;
    span.style.top = `${e.clientY - rect.top - size / 2}px`;
    span.style.borderRadius = '50%';
    span.style.pointerEvents = 'none';
    span.style.background = 'rgba(255,255,255,0.2)';
    span.style.transform = 'scale(0)';
    span.style.transition = 'transform 0.6s ease, opacity 0.6s ease';
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.appendChild(span);
    requestAnimationFrame(() => {
      span.style.transform = 'scale(2.6)';
      span.style.opacity = '0';
    });
    setTimeout(() => span.remove(), 700);
  }
  
  
  // === Fungsi toast notification ===
  function showToast(msg, ms = 2200) {
    let toast = document.getElementById('simple-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'simple-toast';
      toast.setAttribute('role', 'status');
      toast.style.position = 'fixed';
      toast.style.right = '18px';
      toast.style.bottom = '18px';
      toast.style.padding = '10px 14px';
      toast.style.borderRadius = '10px';
      toast.style.background = 'linear-gradient(90deg, rgba(168,85,247,0.12), rgba(0,255,249,0.08))';
      toast.style.backdropFilter = 'blur(6px)';
      toast.style.color = '#fff';
      toast.style.fontWeight = '700';
      toast.style.fontFamily = 'Orbitron, sans-serif';
      toast.style.fontSize = '13px';
      toast.style.zIndex = '9999';
      toast.style.transition = 'all .28s';
      toast.style.transform = 'translateY(10px)';
      toast.style.opacity = '0';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
      toast.style.transform = 'translateY(10px)';
      toast.style.opacity = '0';
      toast.classList.remove('show');
    }, ms);
  }
  
  
  // === Fungsi export HTML ===
  function exportHTML() {
    showToast('Menyiapkan file HTML...');
    const html = '<!doctype html>' + document.documentElement.outerHTML;
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setTimeout(() => showToast('File HTML siap diunduh ✅'), 700);
  }
  