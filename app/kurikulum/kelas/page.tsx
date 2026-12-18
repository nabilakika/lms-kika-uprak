'use client';

import { useState } from 'react';
import styles from './kelas.module.css';

interface ClassItem {
  id: string;
  grade: 'Kelas X' | 'Kelas XI' | 'Kelas XII';
  name: string;
  teacherName: string;
  avatarUrl?: string;
  initials?: string;
  studentCount: number;
  progress: number;
}

const classList: ClassItem[] = [
  {
    id: '1',
    grade: 'Kelas X',
    name: 'X PM 1',
    teacherName: 'Budi Santoso, S.Pd',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    studentCount: 36,
    progress: 85,
  },
  {
    id: '2',
    grade: 'Kelas XII',
    name: 'XII PPLG 1',
    teacherName: 'Ayu Lestari, S.Pd',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
    studentCount: 34,
    progress: 85,
  },
  {
    id: '3',
    grade: 'Kelas XI',
    name: 'XI TJKT 2',
    teacherName: 'Agus Wijaya, S.Si',
    initials: 'AW',
    studentCount: 38,
    progress: 85,
  },
  {
    id: '4',
    grade: 'Kelas X',
    name: 'X DKV 1',
    teacherName: 'Ananda, S.Pd',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    studentCount: 37,
    progress: 85,
  },
  {
    id: '5',
    grade: 'Kelas XII',
    name: 'XII TJKT 6',
    teacherName: 'Rustandi, S.Pd',
    initials: 'R',
    studentCount: 40,
    progress: 85,
  },
  {
    id: '6',
    grade: 'Kelas XI',
    name: 'XI MPLB 4',
    teacherName: 'Siti, S.Pd',
    initials: 'S',
    studentCount: 34,
    progress: 85,
  },
];

const filterTabs = ['Semua', 'Kelas X', 'Kelas XI', 'Kelas XII'];

export default function ManagementKelasKurikulumPage() {
  const [selectedGrade, setSelectedGrade] = useState('Semua');

  const filteredClasses = classList.filter(
    (item) => selectedGrade === 'Semua' || item.grade === selectedGrade
  );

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
              <p className={styles.logoSubtitle}>Kurikulum</p>
            </div>
          </div>

          {/* Navigasi Sidebar */}
          <nav className={styles.nav}>
            <a href="/kurikulum" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Beranda</span>
            </a>

            <a href="/kurikulum/kelas" className={`${styles.navItem} ${styles.navItemActive}`}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span>Management Kelas</span>
            </a>

            <a href="#" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
              <span>Management Guru</span>
            </a>

            <a href="#" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <span>Daftar Mata Pelajaran</span>
            </a>

            <a href="#" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span>Penilaian</span>
            </a>
          </nav>
        </div>

        {/* Tombol Logout */}
        <button className={styles.logoutBtn}>Logout</button>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className={styles.mainContent}>
        {/* Top Bar */}
        <div className={styles.topBar}>
          <h2 className={styles.pageTitle}>Management Kelas</h2>

          <div className={styles.userInfo}>
            <span className={styles.userName}>Kurikulum</span>
            <div className={styles.userAvatar}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Header Banner & Filter Tingkatan */}
        <div className={styles.headerBanner}>
          <div>
            <h1 className={styles.bannerTitle}>Daftar Kelas</h1>
            <p className={styles.bannerSubtitle}>
              Pantau capaian kurikulum per kelas berdasarkan tingkatan.
            </p>
          </div>

          <div className={styles.filterGroup}>
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedGrade(tab)}
                className={`${styles.filterBtn} ${
                  selectedGrade === tab ? styles.filterBtnActive : ''
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Kartu Ringkasan Statistik */}
        <div className={styles.statsGrid}>
          {/* Total Kelas */}
          <div className={styles.statCard}>
            <div className={styles.statIconBlue}>
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
            </div>
            <div className={styles.statLabel}>TOTAL KELAS</div>
            <h3 className={styles.statValue}>36</h3>
          </div>

          {/* Total Siswa */}
          <div className={styles.statCard}>
            <div className={styles.statIconIndigo}>
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div className={styles.statLabel}>TOTAL SISWA</div>
            <h3 className={styles.statValue}>1,240</h3>
          </div>

          {/* Rata-Rata Capaian */}
          <div className={styles.statCard}>
            <div className={styles.statIconSky}>
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div className={styles.statLabel}>RATA-RATA CAPAIAN</div>
            <h3 className={styles.statValue}>78%</h3>
          </div>
        </div>

        {/* Grid Kartu Daftar Kelas */}
        <section className={styles.classGrid}>
          {filteredClasses.map((item) => (
            <div key={item.id} className={styles.classCard}>
              {/* Dekorasi lengkung biru muda di pojok kanan atas */}
              <div className={styles.cornerAccent} />

              {/* Baris Atas: Badge Kelas & Titik Tiga */}
              <div className={styles.cardTopRow}>
                <span className={styles.gradeBadge}>{item.grade}</span>
                <button className={styles.moreMenuBtn} title="Opsi Kelas">
                  <svg width="18" height="18" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                  </svg>
                </button>
              </div>

              {/* Nama Kelas */}
              <h3 className={styles.className}>{item.name}</h3>

              {/* Wali Kelas */}
              <div className={styles.teacherRow}>
                {item.avatarUrl ? (
                  <img
                    src={item.avatarUrl}
                    alt={item.teacherName}
                    className={styles.teacherAvatarImg}
                  />
                ) : (
                  <div className={styles.teacherAvatarInitials}>{item.initials}</div>
                )}

                <div>
                  <p className={styles.teacherRoleLabel}>Wali Kelas</p>
                  <p className={styles.teacherName}>{item.teacherName}</p>
                </div>
              </div>

              {/* Jumlah Siswa */}
              <div className={styles.studentCountRow}>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <span>{item.studentCount} Siswa</span>
              </div>

              {/* Capaian Kurikulum */}
              <div>
                <div className={styles.progressMeta}>
                  <span className={styles.progressLabel}>Capaian Kurikulum</span>
                  <span className={styles.progressPercent}>{item.progress}%</span>
                </div>
                <div className={styles.progressTrack}>
                  <div
                    className={styles.progressFill}
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}