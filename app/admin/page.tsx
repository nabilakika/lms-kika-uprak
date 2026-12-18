'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import styles from './admin.module.css';

interface ActivityItem {
  action: string;
  target: string;
  status: 'Berhasil' | 'Gagal';
  time: string;
}

const navItems = [
  {
    label: 'Beranda',
    href: '/admin',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    label: 'Management Siswa',
    href: '/admin/siswa',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
  {
    label: 'Management Kelas',
    href: '/admin/kelas',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V11m0 0V5" />
      </svg>
    ),
  },
  {
    label: 'Management Guru',
    href: '/admin/guru',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    label: 'Management Mapel',
    href: '/admin/mapel',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    label: 'Management Kurikulum',
    href: '/admin/kurikulum',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    label: 'Management Kepsek',
    href: '/admin/kepsek',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

const activityLogs: ActivityItem[] = [
  {
    action: 'Penyediaan Pengguna',
    target: 'Kepala Sekolah Alpha',
    status: 'Berhasil',
    time: '2 mnt yang lalu',
  },
  {
    action: 'Pembaruan Kurikulum',
    target: 'Fisika Lanjutan',
    status: 'Berhasil',
    time: '15 mnt yang lalu',
  },
  {
    action: 'Sinkronisasi Basis Data',
    target: 'Node EU-West',
    status: 'Gagal',
    time: '42 mnt yang lalu',
  },
  {
    action: 'Rekrutmen Guru Baru',
    target: 'Ibu Sarah J.',
    status: 'Berhasil',
    time: '1 jam yang lalu',
  },
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  return (
    <div className={styles.pageWrapper}>
      {/* ===== SIDEBAR ===== */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <div className={styles.logoWrapper}>
            <div className={styles.logoIcon}>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="20" fill="#EAB308" />
                <circle cx="20" cy="20" r="15" fill="#15803D" />
                <path d="M12 16L20 12L28 16L20 20L12 16Z" fill="#FFFFFF" />
                <path d="M15 20.5V25.5L20 27.5L25 25.5V20.5L20 22.5L15 20.5Z" fill="#FFFFFF" />
              </svg>
            </div>
            <div className={styles.logoText}>
              <h1 className={styles.logoTitle}>E - Learning</h1>
              <p className={styles.logoSubtitle}>Admin</p>
            </div>
          </div>
        </div>

        <nav className={styles.nav} aria-label="Navigasi Admin">
          {navItems.map((item) => {
            const isActive =
              item.href === '/admin'
                ? pathname === '/admin'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className={styles.sidebarFooter}>
          <button type="button" className={styles.logoutBtn} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className={styles.mainContent}>
        {/* Top Bar */}
        <div className={styles.topBar}>
          <h2 className={styles.pageTitle}>Dashboard Admin</h2>
          <div className={styles.userInfo}>
            <span className={styles.userName}>Admin</span>
            <div className={styles.userAvatar}>
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Welcome Banner */}
        <div className={styles.welcomeBanner}>
          <h3 className={styles.welcomeTitle}>Selamat Datang Admin !</h3>
        </div>

        {/* Stats Grid */}
        <div className={styles.statsGrid}>
          {/* Card 1 */}
          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <div className={styles.statIconBox}>
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
              <span className={`${styles.badge} ${styles.badgeBlue}`}>+12%</span>
            </div>
            <div className={styles.statBody}>
              <p className={styles.statLabel}>Total Siswa Aktif</p>
              <h4 className={styles.statValue}>12.482</h4>
            </div>
          </div>

          {/* Card 2 */}
          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <div className={styles.statIconBox}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <span className={`${styles.badge} ${styles.badgeGray}`}>Stabil</span>
            </div>
            <div className={styles.statBody}>
              <p className={styles.statLabel}>Total Guru</p>
              <h4 className={styles.statValue}>842</h4>
            </div>
          </div>

          {/* Card 3 */}
          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <div className={styles.statIconBox}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <span className={`${styles.badge} ${styles.badgeBlue}`}>+3.1%</span>
            </div>
            <div className={styles.statBody}>
              <p className={styles.statLabel}>Kelas Aktif</p>
              <h4 className={styles.statValue}>4.120</h4>
            </div>
          </div>

          {/* Card 4 */}
          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <div className={styles.statIconBox}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <span className={`${styles.badge} ${styles.badgeGray}`}>24 Admin</span>
            </div>
            <div className={styles.statBody}>
              <p className={styles.statLabel}>Kepala Sekolah</p>
              <h4 className={styles.statValue}>128</h4>
            </div>
          </div>
        </div>

        {/* Bottom Section (Activity Log & System Health) */}
        <div className={styles.dashboardBottomGrid}>
          {/* Recent System Activity Section */}
          <div className={styles.cardSection}>
            <div className={styles.cardHeader}>
              <div className={styles.titleWithIcon}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className={styles.sectionTitle}>Aktivitas Sistem Terbaru</h3>
              </div>
              <Link href="/admin/logs" className={styles.linkAction}>
                Lihat Semua Log
              </Link>
            </div>

            <div className={styles.tableResponsive}>
              <table className={styles.activityTable}>
                <thead>
                  <tr>
                    <th>Tindakan</th>
                    <th>Target</th>
                    <th>Status</th>
                    <th>Waktu</th>
                  </tr>
                </thead>
                <tbody>
                  {activityLogs.map((log, index) => (
                    <tr key={index}>
                      <td>
                        <div className={styles.actionCell}>
                          <span
                            className={`${styles.dotIndicator} ${
                              log.status === 'Berhasil' ? styles.dotSuccess : styles.dotDanger
                            }`}
                          ></span>
                          {log.action}
                        </div>
                      </td>
                      <td className={styles.targetCell}>{log.target}</td>
                      <td>
                        <span
                          className={`${styles.statusBadge} ${
                            log.status === 'Berhasil' ? styles.statusSuccess : styles.statusDanger
                          }`}
                        >
                          {log.status}
                        </span>
                      </td>
                      <td className={styles.timeCell}>{log.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* System Health Section */}
          <div className={styles.cardSection}>
            <div className={styles.cardHeader}>
              <div className={styles.titleWithIcon}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <h3 className={styles.sectionTitle}>Kesehatan Sistem</h3>
              </div>
            </div>

            <div className={styles.healthMetrics}>
              {/* Metric 1 */}
              <div className={styles.metricGroup}>
                <div className={styles.metricLabelRow}>
                  <span>Beban Server</span>
                  <span className={styles.metricValueText}>42%</span>
                </div>
                <div className={styles.progressBarBg}>
                  <div className={styles.progressBarFill} style={{ width: '42%' }}></div>
                </div>
              </div>

              {/* Metric 2 */}
              <div className={styles.metricGroup}>
                <div className={styles.metricLabelRow}>
                  <span>Penggunaan Memori</span>
                  <span className={styles.metricValueText}>68%</span>
                </div>
                <div className={styles.progressBarBg}>
                  <div className={styles.progressBarFillDark} style={{ width: '68%' }}></div>
                </div>
              </div>

              {/* Metric 3 */}
              <div className={styles.metricGroup}>
                <div className={styles.metricLabelRow}>
                  <span>Koneksi Basis Data</span>
                  <span className={styles.metricStatusNormal}>Normal</span>
                </div>
                <div className={styles.progressBarBg}>
                  <div className={styles.progressBarFillCyan} style={{ width: '100%' }}></div>
                </div>
              </div>

              {/* System Operational Card */}
              <div className={styles.operationalStatusCard}>
                <div className={styles.checkIconWrapper}>
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className={styles.opTitle}>Semua sistem operasional</h4>
                  <p className={styles.opSubtext}>Uptime: 99,98% (30 hari terakhir)</p>
                </div>
              </div>

              {/* Action Button */}
              <button type="button" className={styles.diagnosticBtn}>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                Jalankan Diagnostik
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}