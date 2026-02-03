<?php
// Shared generic modal include for vendor pages.
// Path: microfinance-main/includes/modal.php
?>
<!-- Generic Modal (shared) -->
<div id="genericModalOverlay" class="otp-overlay" aria-hidden="true" tabindex="-1">
  <div id="genericModal" class="otp-popup" role="dialog" aria-modal="true" aria-labelledby="genericModalTitle">
    <button id="genericModalClose" class="close-otp" aria-label="Close">
      <i data-lucide="x"></i>
    </button>

    <div class="otp-header">
      <h2 id="genericModalTitle">Modal Title</h2>
    </div>

    <form id="genericModalForm" novalidate>
      <div id="genericModalFields" class="otp-inputs" style="display:flex; flex-direction:column; gap:12px;">
        <!-- dynamic fields rendered here by vendor.js -->
      </div>

      <div style="display:flex; gap:8px; justify-content:flex-end; margin-top:12px;">
        <button type="button" id="genericModalCancel" class="btn btn-outline">Cancel</button>
        <button type="submit" id="genericModalSubmit" class="btn btn-primary">Save</button>
      </div>
    </form>
  </div>
</div>

<script>
  // Local Cancel handler (closes via VendorModal)
  (function(){
    const cancel = document.getElementById('genericModalCancel');
    if (cancel) cancel.addEventListener('click', () => { if (window.VendorModal) window.VendorModal.hide(); });
  })();
</script>