'use client';

import styles from './tugas.module.css';

interface TugasItem {
  id: string;
  subject: string;
  title: string;
  deadline: string;
  status: 'Belum Dikerjakan' | 'Selesai';
  actionType: 'kuis' | 'tugas' | 'tinjauan';
}

const tugasList: TugasItem[] = [
  {
    id: '1',
    subject: 'Matematika',
    title: 'Kalkulus II: Integral',
    deadline: '25 Juli 22.30',
    status: 'Belum Dikerjakan',
    actionType: 'kuis',
  },
  {
    id: '2',
    subject: 'Sejarah',
    title: 'Revolusi Industri',
    deadline: 'Besok 21.00',
    status: 'Belum Dikerjakan',
    actionType: 'tugas',
  },
  {
    id: '3',
    subject: 'Biologi',
    title: 'Struktur & Fungsi Sel',
    deadline: 'Dikumpulkan kemarin',
    status: 'Selesai',
    actionType: 'tinjauan',
  },
];

export default function TugasSiswaPage() {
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
          <nav className={styles.nav}>
            <a href="/siswa" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Dashboard</span>
            </a>

            <a href="/siswa/materi" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Materi</span>
            </a>

            <a href="/siswa/tugas" className={`${styles.navItem} ${styles.navItemActive}`}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <span>Tugas</span>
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
        {/* Top Header Bar */}
        <div className={styles.topBar}>
          <div>
            <h2 className={styles.pageTitle}>Tugas dan Ujian</h2>
            <p className={styles.pageSubtitle}>Semangat belajar hari ini!!</p>
          </div>

          <div className={styles.userInfo}>
            <span className={styles.userName}>Cimol</span>
            <div className={styles.userAvatar}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* List Kartu Tugas dan Ujian */}
        <section className={styles.tugasList}>
          {tugasList.map((item) => {
            const isCompleted = item.status === 'Selesai';

            return (
              <div
                key={item.id}
                className={`${styles.tugasCard} ${
                  isCompleted ? styles.tugasCardCompleted : ''
                }`}
              >
                <span className={styles.subjectBadge}>{item.subject}</span>
                <h3 className={styles.tugasTitle}>{item.title}</h3>
                <p className={styles.tugasDeadline}>{item.deadline}</p>

                <div className={styles.cardFooter}>
                  {/* Status Pengerjaan */}
                  <div className={styles.statusWrapper}>
                    <span
                      className={`${styles.statusDot} ${
                        isCompleted ? styles.dotDone : styles.dotPending
                      }`}
                    />
                    <span className={styles.statusText}>{item.status}</span>
                  </div>

                  {/* Tombol Aksi */}
                  {item.actionType === 'tinjauan' ? (
                    <button className={styles.reviewBtn}>
                      <span>Tinjauan</span>
                      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                  ) : (
                    <button className={styles.actionBtn}>
                      <span>
                        {item.actionType === 'kuis' ? 'Kerjakan Kuis' : 'Kerjakan Tugas'}
                      </span>
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
}