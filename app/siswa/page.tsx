'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import styles from './siswa.module.css';

interface LoggedInUser {
  id?: string;
  name?: string;
  email?: string;
  role?: string;
}

interface Materi {
  id: string;
  title: string;
  subject: string;
  bgClass: string;
  illustration: 'math' | 'physics' | 'sastra';
}

interface Tugas {
  id: string;
  title: string;
  deadline: string;
  isUrgent?: boolean;
}

const navItems = [
  { label: 'Dashboard', href: '/siswa', icon: 'dashboard' as const },
  { label: 'Materi', href: '/siswa/materi', icon: 'materi' as const },
  { label: 'Tugas', href: '/siswa/tugas', icon: 'tugas' as const },
  { label: 'Penilaian', href: '/siswa/penilaian', icon: 'penilaian' as const },
];

const materiData: Materi[] = [
  {
    id: '1',
    title: 'Kalkulus Lanjut II',
    subject: 'Matematika',
    bgClass: styles.bgMath,
    illustration: 'math',
  },
  {
    id: '2',
    title: 'Termodinamika Dasar',
    subject: 'Fisika',
    bgClass: styles.bgPhysics,
    illustration: 'physics',
  },
  {
    id: '3',
    title: 'Analisis Puisi Modern',
    subject: 'Sastra',
    bgClass: styles.bgSastra,
    illustration: 'sastra',
  },
];

const tugasData: Tugas[] = [
  {
    id: '1',
    title: 'Laporan Praktikum Kimia',
    deadline: 'Tenggat: Besok, 23:59',
    isUrgent: true,
  },
  {
    id: '2',
    title: 'Kuis Logika Dasar',
    deadline: 'Tenggat: 3 hari lagi',
    isUrgent: false,
  },
  {
    id: '3',
    title: 'Essay Bahasa Inggris',
    deadline: 'Tenggat: 5 hari lagi',
    isUrgent: false,
  },
];

function NavIcon({ type }: { type: 'dashboard' | 'materi' | 'tugas' | 'penilaian' }) {
  if (type === 'dashboard') {
    return (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
        />
      </svg>
    );
  }
  if (type === 'materi') {
    return (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    );
  }
  if (type === 'tugas') {
    return (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
        />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
      />
    </svg>
  );
}

function MapelImage({ type }: { type: 'math' | 'physics' | 'sastra' }) {
  if (type === 'math') {
    return (
      <svg className={styles.mapelArt} viewBox="0 0 120 90" fill="none" aria-hidden="true">
        <circle cx="34" cy="48" r="22" fill="#FFFFFF" fillOpacity="0.55" />
        <path
          d="M18 64C28 24 44 24 54 64"
          stroke="#1D4ED8"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <line x1="14" y1="44" x2="58" y2="44" stroke="#1E40AF" strokeWidth="2" strokeDasharray="3 3" />
        <text x="68" y="42" fill="#1E3A8A" fontSize="16" fontWeight="700">
          ∫ f(x)
        </text>
        <text x="68" y="62" fill="#2563EB" fontSize="13" fontWeight="600">
          π · Δx
        </text>
      </svg>
    );
  }

  if (type === 'physics') {
    return (
      <svg className={styles.mapelArt} viewBox="0 0 120 90" fill="none" aria-hidden="true">
        <circle cx="52" cy="46" r="6" fill="#0369A1" />
        <ellipse
          cx="52"
          cy="46"
          rx="28"
          ry="11"
          transform="rotate(-25 52 46)"
          stroke="#0284C7"
          strokeWidth="2.5"
        />
        <ellipse
          cx="52"
          cy="46"
          rx="28"
          ry="11"
          transform="rotate(25 52 46)"
          stroke="#0284C7"
          strokeWidth="2.5"
        />
        <path
          d="M86 64V34M86 34L80 40M86 34L92 40"
          stroke="#0C4A6E"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="80" y="76" fill="#0C4A6E" fontSize="11" fontWeight="700">
          Q = mcΔT
        </text>
      </svg>
    );
  }

  return (
    <svg className={styles.mapelArt} viewBox="0 0 120 90" fill="none" aria-hidden="true">
      <rect x="20" y="24" width="44" height="46" rx="6" fill="#FFFFFF" fillOpacity="0.7" />
      <line x1="28" y1="36" x2="56" y2="36" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="28" y1="46" x2="52" y2="46" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="28" y1="56" x2="46" y2="56" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M74 62L92 26L98 32L80 68L72 70L74 62Z"
        fill="#334155"
      />
    </svg>
  );
}

export default function DashboardSiswaPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [userName, setUserName] = useState('Siswa');

  useEffect(() => {
    try {
      const rawUser = localStorage.getItem('user');
      if (!rawUser) {
        router.replace('/login');
        return;
      }

      const parsed: LoggedInUser = JSON.parse(rawUser);

      if (parsed.role && parsed.role !== 'SISWA' && parsed.role !== 'MURID') {
        const roleRedirect: Record<string, string> = {
          ADMIN: '/admin',
          GURU: '/guru',
          KEPSEK: '/kepsek',
          WAKA_KURIKULUM: '/waka-kurikulum',
          WAKAKURI: '/waka-kurikulum',
        };
        router.replace(roleRedirect[parsed.role] || '/login');
        return;
      }

      if (parsed.name?.trim()) {
        setUserName(parsed.name.trim());
      } else if (parsed.email?.trim()) {
        setUserName(parsed.email.split('@')[0]);
      }
    } catch (err) {
      console.error('Gagal membaca data user:', err);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
    router.refresh();
  };

  return (
    <div className={styles.pageWrapper}>
      {/* ===== SIDEBAR ===== */}
      <aside className={styles.sidebar}>
        <div>
          {/* Logo Header */}
          <div className={styles.logoWrapper}>
            <svg className={styles.logoIcon} viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="20" fill="#EAB308" />
              <circle cx="20" cy="20" r="15" fill="#15803D" />
              <path d="M12 16L20 12L28 16L20 20L12 16Z" fill="#FFFFFF" />
              <path d="M15 20.5V25.5L20 27.5L25 25.5V20.5L20 22.5L15 20.5Z" fill="#FFFFFF" />
            </svg>
            <div>
              <h1 className={styles.logoTitle}>E – Learning</h1>
              <p className={styles.logoSubtitle}>Siswa</p>
            </div>
          </div>

          {/* Navigasi Sidebar */}
          <nav className={styles.nav} aria-label="Navigasi Siswa">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                >
                  <NavIcon type={item.icon} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Tombol Logout */}
        <button type="button" onClick={handleLogout} className={styles.logoutBtn}>
          Logout
        </button>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className={styles.mainContent}>
        {/* Top Header Bar */}
        <div className={styles.topBar}>
          <div>
            <h2 className={styles.pageTitle}>Dashboard Siswa</h2>
            <p className={styles.pageSubtitle}>Semangat belajar hari ini!!</p>
          </div>

          <div className={styles.userInfo}>
            <span className={styles.userName}>{userName}</span>
            <div className={styles.userAvatar}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Welcome Hero Banner */}
        <div className={styles.welcomeBanner}>
          <h3 className={styles.welcomeTitle}>Selamat Datang {userName}!</h3>
          <p className={styles.welcomeText}>
            Senang melihatmu lagi, Mari lanjutkan progres belajarmu hari ini.
          </p>
        </div>

        {/* Section: Materi Terbaru */}
        <section className={styles.sectionCard}>
          <h3 className={styles.sectionTitle}>Materi Terbaru</h3>
          <div className={styles.materiGrid}>
            {materiData.map((item) => (
              <div key={item.id} className={styles.materiCard}>
                <div className={`${styles.materiThumbnail} ${item.bgClass}`}>
                  <MapelImage type={item.illustration} />
                  <span className={styles.subjectBadge}>{item.subject}</span>
                </div>
                <div className={styles.materiFooter}>
                  <p className={styles.materiTitle}>{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section: Tugas Mendatang */}
        <section>
          <h3 className={styles.sectionTitle}>Tugas Mendatang</h3>
          <div className={styles.tugasList}>
            {tugasData.map((tugas) => (
              <div key={tugas.id} className={styles.tugasItem}>
                <div className={styles.tugasLeft}>
                  <div className={styles.tugasIcon}>
                    {tugas.isUrgent ? (
                      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h10M4 18h7" />
                      </svg>
                    ) : (
                      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                        />
                      </svg>
                    )}
                  </div>
                  <div>
                    <h4 className={styles.tugasTitle}>{tugas.title}</h4>
                    <p
                      className={`${styles.tugasDeadline} ${
                        tugas.isUrgent ? styles.deadlineRed : styles.deadlineGray
                      }`}
                    >
                      {tugas.deadline}
                    </p>
                  </div>
                </div>

                <div className={styles.chevronIcon}>
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}