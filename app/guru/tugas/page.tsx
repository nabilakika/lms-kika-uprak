'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../materi/materi.module.css';

interface TugasItem {
  id: string;
  title: string;
  subject: string;
  classTag: string;
  deadline: string;
  submitted: number;
  totalStudents: number;
  status: 'Aktif' | 'Selesai';
}

const initialTugas: TugasItem[] = [
  {
    id: '1',
    title: 'Latihan Soal Aljabar Linear',
    subject: 'Matematika',
    classTag: 'Kelas 10-A',
    deadline: '25 Okt 2026',
    submitted: 28,
    totalStudents: 32,
    status: 'Aktif',
  },
  {
    id: '2',
    title: 'Laporan Praktikum Termodinamika',
    subject: 'Fisika',
    classTag: 'Kelas 11-A',
    deadline: '28 Okt 2026',
    submitted: 15,
    totalStudents: 30,
    status: 'Aktif',
  },
  {
    id: '3',
    title: 'Kuis Statistika & Peluang',
    subject: 'Matematika',
    classTag: 'Kelas 12-C',
    deadline: '10 Okt 2026',
    submitted: 31,
    totalStudents: 31,
    status: 'Selesai',
  },
];

export default function TugasGuruPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [tugasList, setTugasList] = useState<TugasItem[]>(initialTugas);

  // State Modal Tambah Tugas
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState('Matematika');
  const [newClassTag, setNewClassTag] = useState('Kelas 10-A');
  const [newDeadline, setNewDeadline] = useState('');

  const handleLogout = () => {
    router.push('/login');
  };

  const handleAddTugas = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDeadline) return;

    const newItem: TugasItem = {
      id: Date.now().toString(),
      title: newTitle,
      subject: newSubject,
      classTag: newClassTag,
      deadline: newDeadline,
      submitted: 0,
      totalStudents: 30,
      status: 'Aktif',
    };

    setTugasList([newItem, ...tugasList]);
    setIsModalOpen(false);
    setNewTitle('');
    setNewDeadline('');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Yakin ingin menghapus tugas ini?')) {
      setTugasList((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const filteredTugas = tugasList.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.classTag.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
      active: true,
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
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`${styles.navItem} ${item.active ? styles.navItemActive : ''}`}
            >
              <span className={styles.navIcon}>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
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
          <h2 className={styles.pageTitle}>Daftar Tugas</h2>
          <div className={styles.userInfo}>
            <span className={styles.userName}>Bu Kika</span>
            <div className={styles.userAvatar}>
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Search Input */}
        <div className={styles.searchWrapper}>
          <svg className={styles.searchIcon} width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Cari tugas, mapel, atau kelas..."
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Action Row */}
        <div className={styles.actionRow}>
          <div className={styles.filterPills}>
            <span className={styles.fileCountBadge}>{filteredTugas.length} Tugas</span>
          </div>

          <button className={styles.uploadBtn} onClick={() => setIsModalOpen(true)}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Buat Tugas Baru
          </button>
        </div>

        {/* Cards Grid */}
        <section className={styles.categorySection}>
          <div className={styles.cardsGrid}>
            {filteredTugas.map((item) => (
              <div key={item.id} className={styles.materialCard}>
                <div className={styles.cardTop}>
                  <div className={`${styles.cardIconBox} ${styles.iconDoc}`}>
                    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <div className={styles.cardActions}>
                    <button
                      className={styles.actionIconBtn}
                      title="Hapus"
                      onClick={() => handleDelete(item.id)}
                    >
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>

                <h4 className={styles.materialTitle}>{item.title}</h4>

                <div className={styles.tagsGroup}>
                  <span className={styles.tagClass}>{item.subject}</span>
                  <span className={styles.tagType}>{item.classTag}</span>
                </div>

                <div className={styles.cardFooter}>
                  <div className={styles.dateMeta}>
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Deadline: {item.deadline}</span>
                  </div>
                  <span className={styles.detailLink}>
                    {item.submitted}/{item.totalStudents} kumpul
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* ===== MODAL BUAT TUGAS ===== */}
      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContainer}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>Buat Tugas Baru</h3>
              <button className={styles.closeModalBtn} onClick={() => setIsModalOpen(false)}>
                &times;
              </button>
            </div>

            <form onSubmit={handleAddTugas} className={styles.modalForm}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Judul Tugas</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Latihan Soal Turunan"
                  className={styles.formInput}
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                />
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Mata Pelajaran</label>
                  <select
                    className={styles.formSelect}
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                  >
                    <option value="Matematika">Matematika</option>
                    <option value="Fisika">Fisika</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Kelas Target</label>
                  <select
                    className={styles.formSelect}
                    value={newClassTag}
                    onChange={(e) => setNewClassTag(e.target.value)}
                  >
                    <option value="Kelas 10-A">Kelas 10-A</option>
                    <option value="Kelas 10-B">Kelas 10-B</option>
                    <option value="Kelas 11-A">Kelas 11-A</option>
                    <option value="Kelas 11-B">Kelas 11-B</option>
                    <option value="Kelas 12-A">Kelas 12-A</option>
                    <option value="Kelas 12-B">Kelas 12-B</option>
                    <option value="Kelas 12-C">Kelas 12-C</option>
                  </select>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Deadline</label>
                <input
                  type="date"
                  required
                  className={styles.formInput}
                  value={newDeadline}
                  onChange={(e) => setNewDeadline(e.target.value)}
                />
              </div>

              <div className={styles.modalActions}>
                <button
                  type="button"
                  className={styles.cancelBtn}
                  onClick={() => setIsModalOpen(false)}
                >
                  Batal
                </button>
                <button type="submit" className={styles.submitBtn}>
                  Simpan Tugas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}