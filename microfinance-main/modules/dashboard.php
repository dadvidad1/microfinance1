<?php
$page = 'dashboard';
$pageTitle = 'Dashboard Overview';
$basePath = '../';
include __DIR__ . '/../includes/header.php';
include __DIR__ . '/../includes/sidebar.php';
?>
<main class="main-content">
  <header class="page-header">
    <div class="header-left">
      <button class="mobile-menu-btn" id="mobileMenuBtn"><i data-lucide="menu"></i></button>
      <div class="header-title">
        <h1>Dashboard Overview</h1>
        <p>Welcome back, John! Here's what's happening today.</p>
      </div>
    </div>
    <div class="header-right">
      <div class="search-box"><i data-lucide="search"></i><input type="search" placeholder="Search..."></div>
      <!-- Notification bell removed as requested -->
      <button class="icon-btn" title="Settings"><i data-lucide="settings"></i></button>
    </div>
  </header>

  <div class="content-wrapper">
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon" style="background: rgba(44,160,120,0.1); color:var(--brand-green)"><i data-lucide="users"></i></div>
        <div class="stat-content">
          <span class="stat-label">Total Clients</span>
          <div class="stat-value">2,847</div>
          <div class="stat-trend positive"><i data-lucide="trending-up"></i> +12.5% from last month</div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon" style="background: rgba(255,193,7,0.1); color:var(--brand-yellow)"><i data-lucide="banknote"></i></div>
        <div class="stat-content">
          <span class="stat-label">Active Loans</span>
          <div class="stat-value">1,234</div>
          <div class="stat-trend positive"><i data-lucide="trending-up"></i> +8.3% from last month</div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon" style="background: rgba(239,68,68,0.1); color:#ef4444"><i data-lucide="alert-circle"></i></div>
        <div class="stat-content">
          <span class="stat-label">Overdue Payments</span>
          <div class="stat-value">89</div>
          <div class="stat-trend negative"><i data-lucide="trending-down"></i> -3.2% from last month</div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon" style="background: rgba(59,130,246,0.1); color:#3b82f6"><i data-lucide="wallet"></i></div>
        <div class="stat-content">
          <span class="stat-label">Total Portfolio</span>
          <div class="stat-value">$4.2M</div>
          <div class="stat-trend positive"><i data-lucide="trending-up"></i> +15.7% from last month</div>
        </div>
      </div>
    </div>

    <!-- Content Grid (Recent Applications + Quick Actions) -->
    <div class="content-grid">
      <div class="content-card">
        <div class="card-header">
          <div><h3 class="card-title">Recent Loan Applications</h3><p class="card-subtitle">Latest applications requiring review</p></div>
          <button class="btn-text">View All</button>
        </div>
        <div class="card-body">
          <div class="data-table">
            <div class="table-row">
              <div class="client-info">
                <div class="client-avatar" style="background:#2ca078">JD</div>
                <div>
                  <div class="client-name">John Doe</div>
                  <div class="client-detail">Personal Loan</div>
                </div>
              </div>
              <div class="amount">$15,000</div>
              <div class="badge-status pending">Pending</div>
            </div>
            <!-- more rows... -->
          </div>
        </div>
      </div>

      <div class="content-card">
        <div class="card-header">
          <div><h3 class="card-title">Quick Actions</h3><p class="card-subtitle">Common tasks and shortcuts</p></div>
        </div>
        <div class="card-body">
          <div class="quick-actions">
            <button class="action-btn"><i data-lucide="user-plus"></i> Add New Client</button>
            <button class="action-btn"><i data-lucide="file-plus"></i> New Loan Application</button>
            <button class="action-btn"><i data-lucide="receipt"></i> Record Payment</button>
            <button class="action-btn"><i data-lucide="file-text"></i> Generate Report</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Grid: Upcoming Payments + Activity -->
    <div class="bottom-grid">
      <div class="content-card">
        <div class="card-header"><div><h3 class="card-title">Upcoming Payments</h3><p class="card-subtitle">Payments due in the next 7 days</p></div><button class="btn-text">View Calendar</button></div>
        <div class="card-body">
          <div class="payment-list">
            <div class="payment-item">
              <div class="payment-date"><span class="date-day">15</span><span class="date-month">Dec</span></div>
              <div class="payment-details"><div class="payment-client">Michael Chen</div><div class="payment-type">Monthly Installment</div></div>
              <div class="payment-amount">$850</div>
            </div>
            <!-- more items... -->
          </div>
        </div>
      </div>

      <div class="content-card">
        <div class="card-header"><div><h3 class="card-title">Recent Activity</h3><p class="card-subtitle">Latest system activities</p></div></div>
        <div class="card-body">
          <div class="activity-list">
            <div class="activity-item">
              <div class="activity-icon" style="background: rgba(44,160,120,0.1); color:var(--brand-green)"><i data-lucide="check-circle"></i></div>
              <div class="activity-content"><p class="activity-text"><strong>Loan Approved</strong> for Sarah Miller</p><span class="activity-time">2 minutes ago</span></div>
            </div>
            <!-- more activity items... -->
          </div>
        </div>
      </div>
    </div>
  </div>
</main>

<?php include __DIR__ . '/../includes/footer.php'; ?>