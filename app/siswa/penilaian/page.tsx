'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import styles from './penilaian.module.css';

interface LoggedInUser {
  id?: string;
  name?: string;
  email?: string;
  role?: string;
}

interface GradeItem {
  id: string;
  subject: string;
  title: string;
  date: string;
  type: 'Ujian' | 'Tugas' | 'Kuis';
  score: string;
  status: string;
  feedback: string;
}

const navItems = [
  { label: 'Dashboard', href: '/siswa' },
  { label: 'Materi', href: '/siswa/materi' },
  { label: 'Tugas', href: '/siswa/tugas' },
  { label: 'Penilaian', href: '/siswa/penilaian' },
];

const gradeHistoryList: GradeItem[] = [
  {
    id: '1',
    subject: 'Matematika',
    title: 'Kalkulus II: Integral',
    date: '15 Juni 2026',
    type: 'Ujian',
    score: '90/100',
    status: 'Selesai & Dinilai',
    feedback: 'Langkah penyelesaian integral tentu sudah sangat runtut dan tepat.',
  },
  {
    id: '2',
    subject: 'Sejarah',
    title: 'Perang Dunia II: Dampak Global',
    date: '17 Juni 2026',
    type: 'Tugas',
    score: '85/100',
    status: 'Selesai & Dinilai',
    feedback: 'Analisis dampak geopolitik sudah bagus, tambahkan contoh sumber primer.',
  },
  {
    id: '3',
    subject: 'Fisika',
    title: 'Hukum Termodinamika',
    date: '21 Juni 2026',
    type: 'Kuis',
    score: '80/100',
    status: 'Selesai & Dinilai',
    feedback: 'Perhatikan konversi satuan suhu ke Kelvin pada soal nomor 4.',
  },
];

export default function PenilaianSiswaPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [userName, setUserName] = useState('Siswa');
  const [selectedItem, setSelectedItem] = useState<GradeItem | null>(null);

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
                  {item.href === '/siswa' && (
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  )}
                  {item.href === '/siswa/materi' && (
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  )}
                  {item.href === '/siswa/tugas' && (
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  )}
                  {item.href === '/siswa/penilaian' && (
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  )}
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
            <h2 className={styles.pageTitle}>Riwayat Nilai</h2>
            <p className={styles.pageSubtitle}>Semangat belajar hari ini!!</p>
          </div>

          <div className={styles.userInfo}>
            <span className={styles.userName}>{userName}</span>
            <div className={styles.userAvatar}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* 3 Kartu Statistik Ringkasan */}
        <section className={styles.statsGrid}>
          {/* Kartu 1: Tugas Selesai */}
          <div className={styles.statCard}>
            <div className={styles.statIcon}>
              <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 13l4 4L23 7" />
              </svg>
            </div>
            <h3 className={styles.statValue}>24</h3>
            <p className={styles.statLabel}>Tugas Selesai</p>
          </div>

          {/* Kartu 2: Peringkat Kelas */}
          <div className={styles.statCard}>
            <div className={styles.statIcon}>
              <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <h3 className={styles.statValue}>02</h3>
            <p className={styles.statLabel}>Peringkat Kelas</p>
          </div>

          {/* Kartu 3: Rata-Rata Nilai */}
          <div className={styles.statCard}>
            <div className={styles.statIcon}>
              <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <h3 className={styles.statValue}>89,8</h3>
            <p className={styles.statLabel}>Rata - Rata Nilai</p>
          </div>
        </section>

        {/* List Riwayat Penilaian */}
        <section className={styles.gradeList}>
          {gradeHistoryList.map((item) => (
            <div key={item.id} className={styles.gradeCard}>
              <div className={styles.gradeCardTop}>
                {/* Bagian Kiri: Badge Mapel, Judul, dan Tanggal */}
                <div>
                  <span className={styles.subjectBadge}>{item.subject}</span>
                  <h3 className={styles.gradeTitle}>{item.title}</h3>
                  <p className={styles.gradeMeta}>
                    {item.date} &bull; {item.type}
                  </p>
                </div>

                {/* Bagian Kanan: Skor & Status Selesai */}
                <div className={styles.scoreSection}>
                  <span className={styles.scoreText}>{item.score}</span>
                  <div className={styles.statusBadge}>
                    <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{item.status}</span>
                  </div>
                </div>
              </div>

              {/* Tombol Lihat Detail Full Width */}
              <button
                type="button"
                className={styles.detailBtn}
                onClick={() => setSelectedItem(item)}
              >
                <span>Lihat Detail</span>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          ))}
        </section>

        {/* Modal Detail Nilai */}
        {selectedItem && (
          <div
            onClick={() => setSelectedItem(null)}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1rem',
              zIndex: 50,
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '1rem',
                padding: '1.5rem',
                maxWidth: '460px',
                width: '100%',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.15)',
              }}
            >
              <span className={styles.subjectBadge}>{selectedItem.subject}</span>
              <h3 className={styles.gradeTitle} style={{ marginTop: '0.5rem' }}>
                {selectedItem.title}
              </h3>
              <p className={styles.gradeMeta}>
                {selectedItem.date} &bull; {selectedItem.type}
              </p>
              <p style={{ margin: '1rem 0 0.5rem', fontWeight: 700, fontSize: '1.125rem' }}>
                Nilai: {selectedItem.score} ({selectedItem.status})
              </p>
              <p style={{ margin: '0 0 1.25rem', color: '#475569', fontSize: '0.875rem' }}>
                Catatan Guru: {selectedItem.feedback}
              </p>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className={styles.detailBtn}
              >
                Tutup
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}