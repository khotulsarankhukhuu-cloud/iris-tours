(function () {
  function initExportPreview() {
    const modal = document.getElementById('export-modal');
    const openBtn = document.getElementById('preview-export-btn');
    const closeBtn = document.getElementById('export-modal-close');
    const staticBtn = document.getElementById('export-download-static');
    const wpBtn = document.getElementById('export-download-wp');
    const shortcodeCopyBtn = document.getElementById('export-copy-shortcode');
    const embedUrlInput = document.getElementById('export-embed-url');
    const embedHeightSelect = document.getElementById('export-embed-height');
    const embedCodeOut = document.getElementById('export-embed-code');
    const embedCopyBtn = document.getElementById('export-copy-embed');

    if (!modal) return;

    function openModal() {
      modal.classList.remove('hidden');
      document.body.classList.add('modal-open');
      updateEmbedSnippet();
    }

    function closeModal() {
      modal.classList.add('hidden');
      document.body.classList.remove('modal-open');
    }

    function updateEmbedSnippet() {
      if (!embedCodeOut) return;
      const rawUrl = (embedUrlInput && embedUrlInput.value.trim()) || 'https://yourdomain.com/mongolia/';
      const height = (embedHeightSelect && embedHeightSelect.value) || '900px';
      const snippet = `<iframe src="${rawUrl}" title="IRIS TOURS Mongolia" style="width:100%;height:${height};min-height:700px;border:0;display:block;" loading="lazy" allowfullscreen></iframe>`;
      embedCodeOut.textContent = snippet;
    }

    function copyText(text, btn, defaultLabel) {
      if (!btn) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
      }
      btn.textContent = 'Copied!';
      setTimeout(function () {
        btn.textContent = defaultLabel;
      }, 2000);
    }

    function triggerZipDownload(type, btn, defaultLabel) {
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Preparing ZIP...';
      }
      const link = document.createElement('a');
      link.href = `/api/export?type=${encodeURIComponent(type)}`;
      link.download = type === 'wp' ? 'iris-tours-wp-plugin.zip' : 'iris-tours-static-html.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(function () {
        if (btn) {
          btn.disabled = false;
          btn.textContent = defaultLabel;
        }
      }, 1500);
    }

    if (openBtn) openBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });

    if (staticBtn) {
      const staticLabel = staticBtn.textContent.trim();
      staticBtn.addEventListener('click', function () {
        triggerZipDownload('static', staticBtn, staticLabel);
      });
    }

    if (wpBtn) {
      const wpLabel = wpBtn.textContent.trim();
      wpBtn.addEventListener('click', function () {
        triggerZipDownload('wp', wpBtn, wpLabel);
      });
    }

    if (shortcodeCopyBtn) {
      const scLabel = shortcodeCopyBtn.textContent.trim();
      shortcodeCopyBtn.addEventListener('click', function () {
        copyText('[iris_tours]', shortcodeCopyBtn, scLabel);
      });
    }

    if (embedUrlInput) embedUrlInput.addEventListener('input', updateEmbedSnippet);
    if (embedHeightSelect) embedHeightSelect.addEventListener('change', updateEmbedSnippet);

    if (embedCopyBtn && embedCodeOut) {
      const copyLabel = embedCopyBtn.textContent.trim();
      embedCopyBtn.addEventListener('click', function () {
        copyText(embedCodeOut.textContent || '', embedCopyBtn, copyLabel);
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeModal();
      }
    });

    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('export') === '1') {
        openModal();
      }
    } catch (e) {
      // ignore
    }
  }

  document.addEventListener('DOMContentLoaded', initExportPreview);
})();
