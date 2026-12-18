'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import styles from './guru.module.css';

interface ScheduleItem {
  time: string;
  subject: string;
  class: string;
  topic: string;
  statusType: 'active' | 'upcoming';
}

const scheduleData: ScheduleItem[] = [
  {
    time: '08:00 AM',
    subject: 'Matematika',
    class: 'X IPA 1',
    topic: 'Aljabar Linear',
    statusType: 'active',
  },
  {
    time: '10:30 AM',
    subject: 'Fisika',
    class: 'XI IPA 3',
    topic: 'Termodinamika',
    statusType: 'upcoming',
  },
  {
    time: '01:00 PM',
    subject: 'Matematika',
    class: 'XII IPA 2',
    topic: 'Kalkulus Lanjut',
    statusType: 'upcoming',
  },
];

const navItems = [
  {
    label: 'Dashboard',
    href: '/guru',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    label: 'Siswa dan Kelas',
    href: '/guru/siswa-dan-kelas',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
  {
    label: 'Materi',
    href: '/guru/materi',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    label: 'Tugas',
    href: '/guru/tugas',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
  },
  {
    label: 'Penilaian',
    href: '/guru/penilaian',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

export default function GuruDashboardPage() {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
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
              <p className={styles.logoSubtitle}>Guru</p>
            </div>
          </div>
        </div>

        <nav className={styles.nav}>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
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
          <button className={styles.logoutBtn} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className={styles.mainContent}>
        {/* Top Bar */}
        <div className={styles.topBar}>
          <h2 className={styles.pageTitle}>Dashboard Guru</h2>
          <div className={styles.userInfo}>
            <span className={styles.userName}>Bu Kika</span>
            <div className={styles.userAvatar}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Welcome Banner */}
        <div className={styles.welcomeBanner}>
          <h3 className={styles.welcomeTitle}>Selamat Datang, Bu Kika!</h3>
          <p className={styles.welcomeDesc}>
            Hari yang cerah untuk membentuk masa depan. Mari kita bantu para
            <br />
            siswa mencapai potensi terbaik mereka hari ini dengan semangat!
          </p>
        </div>

        {/* Stats Cards */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIconBox}>
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
            </div>
            <div className={styles.statText}>
              <span className={styles.statLabel}>TOTAL KELAS</span>
              <div className={styles.statValueWrapper}>
                <span className={styles.statValue}>05</span>
                <span className={styles.statUnit}>kelas</span>
              </div>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIconBox}>
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div className={styles.statText}>
              <span className={styles.statLabel}>TOTAL SISWA</span>
              <div className={styles.statValueWrapper}>
                <span className={styles.statValue}>153</span>
                <span className={styles.statUnit}>terdaftar</span>
              </div>
            </div>
          </div>
        </div>

        {/* Schedule Table Section */}
        <div className={styles.scheduleSection}>
          <div className={styles.scheduleHeader}>
            <h3 className={styles.scheduleTitle}>Jadwal Kelas Hari Ini</h3>
            <p className={styles.scheduleDate}>Jumat, 24 Juli 2026</p>
          </div>

          <div className={styles.tableResponsive}>
            <table className={styles.scheduleTable}>
              <thead>
                <tr>
                  <th>Waktu</th>
                  <th>Mata Pelajaran</th>
                  <th>Kelas</th>
                  <th>Topik</th>
                </tr>
              </thead>
              <tbody>
                {scheduleData.map((item, idx) => (
                  <tr key={idx}>
                    <td>
                      <div className={styles.timeCell}>
                        <span
                          className={`${styles.indicatorBar} ${
                            item.statusType === 'active'
                              ? styles.indicatorActive
                              : styles.indicatorUpcoming
                          }`}
                        ></span>
                        {item.time}
                      </div>
                    </td>
                    <td className={styles.subjectCell}>{item.subject}</td>
                    <td>
                      <span className={styles.classBadge}>{item.class}</span>
                    </td>
                    <td className={styles.topicCell}>{item.topic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}