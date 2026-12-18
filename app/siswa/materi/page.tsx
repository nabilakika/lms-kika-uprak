'use client';

import { useState, useEffect } from 'react';
import styles from './materi.module.css';

interface MateriItem {
  id: string;
  subject: string;
  description: string;
  imageUrl: string;
  overlayLabel?: string;
  overlayStyle?: React.CSSProperties;
}

interface SharedMaterial {
  id: string;
  title: string;
  subject: string;
  classTag: string;
  typeTag: 'PDF' | 'Video' | 'Document';
  date: string;
  grade: number;
  teacher?: string;
}

const STORAGE_KEY = 'elearning_shared_materials';

const materiList: MateriItem[] = [
  {
    id: '1',
    subject: 'Matematika',
    description: 'Persamaan linear dan geometri ruang',
    imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '2',
    subject: 'Bahasa Indonesia',
    description: 'Teks puisi, cerpen, novel',
    imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '3',
    subject: 'Sains',
    description: 'Energi dan gelombang',
    imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '4',
    subject: 'Fisika',
    description: 'Termodinamika dasar',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '5',
    subject: 'Bahasa Inggris',
    description: 'Analytical Exposition, Hortatory Exposition,Explanation Text',
    imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80',
    overlayLabel: 'ENGLISH',
    overlayStyle: {
      color: '#475569',
      fontSize: '1.5rem',
      backgroundColor: 'rgba(255, 255, 255, 0.65)',
    },
  },
  {
    id: '6',
    subject: 'Sejarah',
    description: 'Perlawanan Bangsa Indonesia Terhadap Kolonialisme',
    imageUrl: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=600&q=80',
    overlayLabel: 'HISTORY',
    overlayStyle: {
      color: '#fef3c7',
      fontSize: '1.5rem',
      textShadow: '0 2px 4px rgba(0,0,0,0.6)',
      backgroundColor: 'rgba(69, 26, 3, 0.35)',
    },
  },
];

// Data materi awal (sinkron dengan app/guru/materi/page.tsx)
const fallbackMaterials: SharedMaterial[] = [
  {
    id: '1',
    title: 'Aljabar Linear: Dasar Matriks',
    subject: 'Matematika',
    classTag: 'Kelas 10-A',
    typeTag: 'PDF',
    date: '12 Okt 2023',
    grade: 10,
    teacher: 'Bu Kika',
  },
  {
    id: '2',
    title: 'Kalkulus Lanjut: Turunan',
    subject: 'Matematika',
    classTag: 'Kelas 11-B',
    typeTag: 'Video',
    date: '08 Okt 2023',
    grade: 11,
    teacher: 'Bu Kika',
  },
  {
    id: '3',
    title: 'Statistika & Peluang',
    subject: 'Matematika',
    classTag: 'Kelas 12-C',
    typeTag: 'Document',
    date: '05 Okt 2023',
    grade: 12,
    teacher: 'Bu Kika',
  },
  {
    id: '4',
    title: 'Termodinamika Sesi 1',
    subject: 'Fisika',
    classTag: 'Kelas 11-A',
    typeTag: 'PDF',
    date: '10 Okt 2023',
    grade: 11,
    teacher: 'Bu Kika',
  },
  {
    id: '5',
    title: 'Listrik Statis & Dinamis',
    subject: 'Fisika',
    classTag: 'Kelas 12-B',
    typeTag: 'Video',
    date: '02 Okt 2023',
    grade: 12,
    teacher: 'Bu Kika',
  },
];

export default function MateriSiswaPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFolder, setSelectedFolder] = useState<MateriItem | null>(null);
  const [allMaterials, setAllMaterials] = useState<SharedMaterial[]>(fallbackMaterials);

  // Ambil materi terbaru yang di-upload guru dari localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setAllMaterials(parsed);
        }
      } catch (e) {
        console.error('Gagal membaca data materi:', e);
      }
    }
  }, []);

  const filteredMateri = materiList.filter(
    (item) =>
      item.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const folderMaterials = selectedFolder
    ? allMaterials.filter(
        (m) => m.subject.toLowerCase() === selectedFolder.subject.toLowerCase()
      )
    : [];

  const getBadgeClass = (type: SharedMaterial['typeTag']) => {
    if (type === 'PDF') return styles.badgePDF;
    if (type === 'Video') return styles.badgeVideo;
    return styles.badgeDocument;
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
          <nav className={styles.nav}>
            <a href="/siswa" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Dashboard</span>
            </a>

            <a href="/siswa/materi" className={`${styles.navItem} ${styles.navItemActive}`}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Materi</span>
            </a>

            <a href="/siswa/tugas" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <span>Tugas</span>
            </a>

            <a href="/siswa/penilaian" className={styles.navItem}>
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
            <h2 className={styles.pageTitle}>Materi Pembelajaran</h2>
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

        {/* Search Input */}
        <div className={styles.searchContainer}>
          <svg className={styles.searchIcon} width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Cari materi belajar..."
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Section Materi Kamu */}
        <section>
          <h3 className={styles.sectionTitle}>Materi Kamu</h3>

          <div className={styles.materiGrid}>
            {filteredMateri.map((materi) => (
              <div key={materi.id} className={styles.materiCard}>
                {/* Gambar Banner Materi */}
                <div className={styles.cardImageWrapper}>
                  <img
                    src={materi.imageUrl}
                    alt={materi.subject}
                    className={styles.cardImage}
                  />
                  {materi.overlayLabel && (
                    <div className={styles.bannerOverlayText} style={materi.overlayStyle}>
                      {materi.overlayLabel}
                    </div>
                  )}
                </div>

                {/* Konten Kartu */}
                <div className={styles.cardBody}>
                  <div>
                    <h4 className={styles.subjectTitle}>{materi.subject}</h4>
                    <p className={styles.topicDescription}>{materi.description}</p>
                  </div>

                  <button
                    onClick={() => setSelectedFolder(materi)}
                    className={styles.continueBtn}
                  >
                    <span>Lanjutkan Belajar</span>
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3l14 9-14 9V3z" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* ===== MODAL FOLDER MATERI ===== */}
      {selectedFolder && (
        <div
          className={styles.modalOverlay}
          onClick={() => setSelectedFolder(null)}
        >
          <div
            className={styles.modalCard}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Folder */}
            <div className={styles.modalHeader}>
              <div className={styles.folderHeaderTitle}>
                <div className={styles.folderIconBox}>
                  <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className={styles.modalTitle}>Folder {selectedFolder.subject}</h3>
                  <p className={styles.modalSubtitle}>
                    {folderMaterials.length} materi tersedia dari guru
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedFolder(null)}
                className={styles.closeBtn}
                aria-label="Tutup"
              >
                &times;
              </button>
            </div>

            {/* Daftar Isi Folder */}
            <div className={styles.modalBody}>
              {folderMaterials.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#94a3b8', padding: '2rem 0' }}>
                  Belum ada materi yang diberikan guru untuk mata pelajaran ini.
                </p>
              ) : (
                folderMaterials.map((file) => (
                  <div key={file.id} className={styles.materialItem}>
                    <div className={styles.materialInfo}>
                      <div className={`${styles.fileBadge} ${getBadgeClass(file.typeTag)}`}>
                        {file.typeTag.toUpperCase()}
                      </div>
                      <div>
                        <p className={styles.materialName}>{file.title}</p>
                        <p className={styles.materialMeta}>
                          {file.teacher || 'Guru'} &bull; {file.classTag} &bull; {file.date}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className={styles.openFileBtn}
                      onClick={() => alert(`Membuka materi: ${file.title}`)}
                    >
                      Buka
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer Modal */}
            <div className={styles.modalFooter}>
              <button
                onClick={() => setSelectedFolder(null)}
                className={styles.closeFooterBtn}
              >
                Tutup Folder
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}