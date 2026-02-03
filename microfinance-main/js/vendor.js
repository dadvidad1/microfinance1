// Updated vendor.js — moves modal into document.body so it is centered, makes close reliable
(function () {
  'use strict';

  const $ = (sel, root = document) => (root || document).querySelector(sel);

  // Ensure modal DOM (overlay) is attached to document.body so fixed centering works
  function adoptModalIntoBody() {
    const overlay = $('#genericModalOverlay');
    if (!overlay) return;
    if (overlay.parentElement !== document.body) {
      document.body.appendChild(overlay);
    }
  }

  function createFieldHtml(field) {
    const type = field.type || 'text';
    const placeholder = field.placeholder ? `placeholder="${field.placeholder}"` : '';
    const value = field.value !== undefined && field.value !== null ? `value="${String(field.value).replace(/"/g, '&quot;')}"` : '';
    if (type === 'textarea') {
      return `<label class="input-label">${field.label}<textarea name="${field.name}" class="input-field" ${placeholder}>${field.value || ''}</textarea></label>`;
    }
    if (type === 'file') {
      return `<label class="input-label">${field.label}<input type="file" name="${field.name}" class="input-field" /></label>`;
    }
    return `<label class="input-label">${field.label}<input type="${type}" name="${field.name}" class="input-field" ${placeholder} ${value} /></label>`;
  }

  function showModal(options = {}) {
    adoptModalIntoBody();

    const overlay = $('#genericModalOverlay');
    const modal = $('#genericModal');
    const titleEl = $('#genericModalTitle');
    const form = $('#genericModalForm');
    const fieldsContainer = $('#genericModalFields');
    const submitBtn = $('#genericModalSubmit');

    if (!overlay || !modal || !form || !fieldsContainer) {
      console.warn('Modal elements missing in DOM.');
      return;
    }

    titleEl.textContent = options.title || 'Form';
    fieldsContainer.innerHTML = (options.fields || []).map(createFieldHtml).join('\n');

    // re-render icons in modal after injection
    if (window.lucide && window.lucide.createIcons) {
      setTimeout(() => window.lucide.createIcons(), 30);
    }

    submitBtn.textContent = options.submitText || 'Save';

    form.onsubmit = (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const data = {};
      for (const [k, v] of formData.entries()) data[k] = v;
      const files = {};
      (options.fields || []).forEach(f => {
        if (f.type === 'file') {
          const inp = form.querySelector(`[name="${f.name}"]`);
          if (inp && inp.files && inp.files.length) files[f.name] = inp.files;
        }
      });
      if (typeof options.onSubmit === 'function') {
        options.onSubmit(data, files, { close: hideModal, form });
      } else {
        console.log('Modal submit', data, files);
        hideModal();
      }
    };

    if (typeof options.onOpen === 'function') options.onOpen({ form, overlay, modal });

    // show overlay (CSS handles centering)
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      const first = fieldsContainer.querySelector('input, textarea, select');
      if (first) first.focus();
    }, 60);
  }

  function hideModal() {
    const overlay = $('#genericModalOverlay');
    if (!overlay) return;
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    const fieldsContainer = $('#genericModalFields');
    if (fieldsContainer) fieldsContainer.innerHTML = '';
    const form = $('#genericModalForm');
    if (form) form.reset();
  }

  // close when clicking X button or its child icon, or clicking outside modal content
  document.addEventListener('click', (e) => {
    if (e.target.closest && e.target.closest('#genericModalClose')) {
      hideModal();
      return;
    }
    const overlay = e.target.closest && e.target.closest('#genericModalOverlay');
    if (overlay && e.target === overlay) {
      hideModal();
      return;
    }
  });

  // Escape key to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideModal();
  });

  // expose
  window.VendorModal = { show: showModal, hide: hideModal };

  // delegated handlers for data-vendor-action buttons (kept same as earlier)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest && e.target.closest('[data-vendor-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-vendor-action');

    if (action === 'add-vendor') {
      VendorModal.show({
        title: 'Add Vendor',
        submitText: 'Create Vendor',
        fields: [
          { name: 'vendor_name', label: 'Vendor Name', placeholder: 'Vendor name' },
          { name: 'vendor_email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
          { name: 'vendor_tin', label: 'Tax ID / TIN' },
          { name: 'contact_person', label: 'Contact Person' },
          { name: 'phone', label: 'Phone' },
          { name: 'address', label: 'Address', type: 'textarea' },
          { name: 'documents', label: 'Supporting Documents', type: 'file' }
        ],
        onSubmit: (data, files, helpers) => {
          alert('Vendor created (demo): ' + JSON.stringify(data));
          const table = document.getElementById('pendingValidationsList') || document.querySelector('.data-table');
          if (table) {
            const row = document.createElement('div');
            row.className = 'table-row';
            const initials = (data.vendor_name || 'V').substr(0,2).toUpperCase();
            row.innerHTML = `
              <div class="client-info">
                <div class="client-avatar" style="background:#2ca078">${initials}</div>
                <div>
                  <div class="client-name">${data.vendor_name || 'New Vendor'}</div>
                  <div class="client-detail">Email: ${data.vendor_email || '-'}</div>
                </div>
              </div>
              <div class="amount">TIN: ${data.vendor_tin || '-'}</div>
              <div><button class="btn-small" data-vendor-action="validate-vendor">Validate</button></div>
            `;
            table.prepend(row);
          }
          helpers.close();
        }
      });
    }

    if (action === 'edit-vendor') {
      const vendor = btn.closest('.table-row');
      const name = vendor && vendor.querySelector('.client-name') ? vendor.querySelector('.client-name').textContent : '';
      const email = vendor && vendor.querySelector('.client-detail') ? vendor.querySelector('.client-detail').textContent.replace('Email: ','') : '';
      VendorModal.show({
        title: 'Edit Vendor',
        submitText: 'Save Changes',
        fields: [
          { name: 'vendor_name', label: 'Vendor Name', value: name },
          { name: 'vendor_email', label: 'Email', type: 'email', value: email },
          { name: 'phone', label: 'Phone' },
          { name: 'address', label: 'Address', type: 'textarea' }
        ],
        onSubmit: (data, files, helpers) => {
          alert('Vendor updated (demo): ' + JSON.stringify(data));
          if (vendor) {
            const nameEl = vendor.querySelector('.client-name');
            const detailEl = vendor.querySelector('.client-detail');
            if (nameEl) nameEl.textContent = data.vendor_name || nameEl.textContent;
            if (detailEl) detailEl.textContent = 'Email: ' + (data.vendor_email || detailEl.textContent.replace('Email: ',''));
          }
          helpers.close();
        }
      });
    }

    if (action === 'validate-vendor') {
      const vendor = btn.closest('.table-row');
      const vendorName = vendor && vendor.querySelector('.client-name') ? vendor.querySelector('.client-name').textContent : '';
      VendorModal.show({
        title: 'Validate Vendor',
        submitText: 'Mark Validated',
        fields: [
          { name: 'vendor_name', label: 'Vendor', value: vendorName },
          { name: 'checked_by', label: 'Validated By', placeholder: 'Your name' },
          { name: 'notes', label: 'Notes', type: 'textarea' }
        ],
        onSubmit: (data) => {
          alert('Vendor validated (demo): ' + JSON.stringify(data));
          if (vendor) {
            const badge = vendor.querySelector('.badge-status');
            if (badge) badge.outerHTML = `<span class="badge-status approved">Validated</span>`;
          }
        }
      });
    }

    if (action === 'upload-contract') {
      VendorModal.show({
        title: 'Upload Contract',
        submitText: 'Upload',
        fields: [
          { name: 'vendor', label: 'Vendor', placeholder: 'Select or type vendor' },
          { name: 'contract_file', label: 'Contract File', type: 'file' },
          { name: 'notes', label: 'Notes', type: 'textarea' }
        ],
        onSubmit: (data, files) => {
          alert('Contract upload (demo). Data: ' + JSON.stringify(data) + ' Files:' + Object.keys(files).join(','));
        }
      });
    }

    if (action === 'add-rating') {
      const vendor = btn.closest('.table-row');
      const vendorName = vendor && vendor.querySelector('.client-name') ? vendor.querySelector('.client-name').textContent : '';
      VendorModal.show({
        title: `Add Rating — ${vendorName}`,
        submitText: 'Add Rating',
        fields: [
          { name: 'rating', label: 'Rating (1-5)', type: 'number', placeholder: '5' },
          { name: 'comment', label: 'Comment', type: 'textarea' }
        ],
        onSubmit: (data) => {
          alert('Rating saved (demo): ' + JSON.stringify(data));
        }
      });
    }

    if (action === 'run-report') {
      VendorModal.show({
        title: 'Run Report',
        submitText: 'Run',
        fields: [
          { name: 'report_type', label: 'Report Type', placeholder: 'performance / compliance' },
          { name: 'date_from', label: 'Date From', type: 'date' },
          { name: 'date_to', label: 'Date To', type: 'date' }
        ],
        onSubmit: (data) => {
          alert('Report run (demo): ' + JSON.stringify(data));
        }
      });
    }
  });

  // On load, ensure modal is adopted into body if it already exists
  document.addEventListener('DOMContentLoaded', adoptModalIntoBody);
})();