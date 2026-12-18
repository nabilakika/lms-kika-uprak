'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './materi.module.css';

interface MaterialItem {
  id: string;
  title: string;
  subject: string; // 'Matematika' | 'Fisika'
  classTag: string;
  typeTag: 'PDF' | 'Video' | 'Document';
  date: string;
  grade: number; // 10, 11, 12
}

const initialMaterials: MaterialItem[] = [
  {
    id: '1',
    title: 'Aljabar Linear: Dasar Matriks',
    subject: 'Matematika',
    classTag: 'Kelas 10-A',
    typeTag: 'PDF',
    date: '12 Okt 2023',
    grade: 10,
  },
  {
    id: '2',
    title: 'Kalkulus Lanjut: Turunan',
    subject: 'Matematika',
    classTag: 'Kelas 11-B',
    typeTag: 'Video',
    date: '08 Okt 2023',
    grade: 11,
  },
  {
    id: '3',
    title: 'Statistika & Peluang',
    subject: 'Matematika',
    classTag: 'Kelas 12-C',
    typeTag: 'Document',
    date: '05 Okt 2023',
    grade: 12,
  },
  {
    id: '4',
    title: 'Termodinamika Sesi 1',
    subject: 'Fisika',
    classTag: 'Kelas 11-A',
    typeTag: 'PDF',
    date: '10 Okt 2023',
    grade: 11,
  },
  {
    id: '5',
    title: 'Listrik Statis & Dinamis',
    subject: 'Fisika',
    classTag: 'Kelas 12-B',
    typeTag: 'Video',
    date: '02 Okt 2023',
    grade: 12,
  },
];

export default function MateriGuruPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState<number | 'all'>('all');
  const [materials, setMaterials] = useState<MaterialItem[]>(initialMaterials);

  // State Modal Upload
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState('Matematika');
  const [newClassTag, setNewClassTag] = useState('Kelas 10-A');
  const [newType, setNewType] = useState<'PDF' | 'Video' | 'Document'>('PDF');
  const [fileName, setFileName] = useState('');

  const handleLogout = () => {
    router.push('/login');
  };

  // Submisi Form Upload
  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    let gradeNumber = 10;
    if (newClassTag.includes('11')) gradeNumber = 11;
    if (newClassTag.includes('12')) gradeNumber = 12;

    const newItem: MaterialItem = {
      id: Date.now().toString(),
      title: newTitle,
      subject: newSubject,
      classTag: newClassTag,
      typeTag: newType,
      date: 'Hari ini',
      grade: gradeNumber,
    };

    setMaterials([newItem, ...materials]);
    setIsModalOpen(false);
    
    // Reset Form
    setNewTitle('');
    setFileName('');
  };

  // Filter Materi
  const filteredMaterials = materials.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = selectedGrade === 'all' || item.grade === selectedGrade;
    return matchesSearch && matchesGrade;
  });

  const mathMaterials = filteredMaterials.filter((item) => item.subject === 'Matematika');
  const physicsMaterials = filteredMaterials.filter((item) => item.subject === 'Fisika');

  const renderIcon = (type: 'PDF' | 'Video' | 'Document') => {
    if (type === 'PDF') {
      return (
        <div className={`${styles.cardIconBox} ${styles.iconPdf}`}>
          <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          <span className={styles.pdfText}>PDF</span>
        </div>
      );
    }
    if (type === 'Video') {
      return (
        <div className={`${styles.cardIconBox} ${styles.iconVideo}`}>
          <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
          </svg>
        </div>
      );
    }
    return (
      <div className={`${styles.cardIconBox} ${styles.iconDoc}`}>
        <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
    );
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
          {[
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
              active: true,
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
          ].map((item) => (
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
          <h2 className={styles.pageTitle}>Materi Pelajaran</h2>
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
            placeholder="Cari materi"
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Action Controls & Filters */}
        <div className={styles.actionRow}>
          <div className={styles.filterPills}>
            <button
              className={`${styles.pillBtn} ${selectedGrade === 'all' ? styles.pillBtnActive : ''}`}
              onClick={() => setSelectedGrade('all')}
            >
              Semua Kelas
            </button>
            <button
              className={`${styles.pillBtn} ${selectedGrade === 10 ? styles.pillBtnActive : ''}`}
              onClick={() => setSelectedGrade(10)}
            >
              Kelas 10
            </button>
            <button
              className={`${styles.pillBtn} ${selectedGrade === 11 ? styles.pillBtnActive : ''}`}
              onClick={() => setSelectedGrade(11)}
            >
              Kelas 11
            </button>
            <button
              className={`${styles.pillBtn} ${selectedGrade === 12 ? styles.pillBtnActive : ''}`}
              onClick={() => setSelectedGrade(12)}
            >
              Kelas 12
            </button>
          </div>

          <button className={styles.uploadBtn} onClick={() => setIsModalOpen(true)}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            Upload Materi
          </button>
        </div>

        {/* Category: Matematika */}
        {mathMaterials.length > 0 && (
          <section className={styles.categorySection}>
            <div className={styles.categoryHeader}>
              <div className={styles.categoryTitleGroup}>
                <span className={styles.categoryBar}></span>
                <h3 className={styles.categoryTitle}>Matematika</h3>
              </div>
              <span className={styles.fileCountBadge}>{mathMaterials.length} File</span>
            </div>

            <div className={styles.cardsGrid}>
              {mathMaterials.map((item) => (
                <div key={item.id} className={styles.materialCard}>
                  <div className={styles.cardTop}>
                    {renderIcon(item.typeTag)}
                    <div className={styles.cardActions}>
                      <button className={styles.actionIconBtn}>
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                      <button className={styles.actionIconBtn}>
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <h4 className={styles.materialTitle}>{item.title}</h4>

                  <div className={styles.tagsGroup}>
                    <span className={styles.tagClass}>{item.classTag}</span>
                    <span className={styles.tagType}>{item.typeTag}</span>
                  </div>

                  <div className={styles.cardFooter}>
                    <div className={styles.dateMeta}>
                      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span>{item.date}</span>
                    </div>
                    <a href="#" className={styles.detailLink}>
                      Lihat Detail &rarr;
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Category: Fisika */}
        {physicsMaterials.length > 0 && (
          <section className={styles.categorySection}>
            <div className={styles.categoryHeader}>
              <div className={styles.categoryTitleGroup}>
                <span className={styles.categoryBar}></span>
                <h3 className={styles.categoryTitle}>Fisika</h3>
              </div>
              <span className={styles.fileCountBadge}>{physicsMaterials.length} File</span>
            </div>

            <div className={styles.cardsGrid}>
              {physicsMaterials.map((item) => (
                <div key={item.id} className={styles.materialCard}>
                  <div className={styles.cardTop}>
                    {renderIcon(item.typeTag)}
                    <div className={styles.cardActions}>
                      <button className={styles.actionIconBtn}>
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                      <button className={styles.actionIconBtn}>
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <h4 className={styles.materialTitle}>{item.title}</h4>

                  <div className={styles.tagsGroup}>
                    <span className={styles.tagClass}>{item.classTag}</span>
                    <span className={styles.tagType}>{item.typeTag}</span>
                  </div>

                  <div className={styles.cardFooter}>
                    <div className={styles.dateMeta}>
                      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span>{item.date}</span>
                    </div>
                    <a href="#" className={styles.detailLink}>
                      Lihat Detail &rarr;
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* ===== UPLOAD MATERI MODAL ===== */}
      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContainer}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>Upload Materi Baru</h3>
              <button className={styles.closeModalBtn} onClick={() => setIsModalOpen(false)}>
                &times;
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className={styles.modalForm}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Judul Materi</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Aljabar Linear: Dasar Matriks"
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
                <label className={styles.formLabel}>Tipe Format</label>
                <select
                  className={styles.formSelect}
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as any)}
                >
                  <option value="PDF">PDF Document</option>
                  <option value="Video">Video Tutorial</option>
                  <option value="Document">Word / Text Document</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Pilih File Materi</label>
                <div className={styles.fileDropArea}>
                  <input
                    type="file"
                    id="fileUpload"
                    className={styles.hiddenFileInput}
                    onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
                  />
                  <label htmlFor="fileUpload" className={styles.fileDropLabel}>
                    <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <span>{fileName ? fileName : 'Klik untuk memilih file materi'}</span>
                  </label>
                </div>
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
                  Simpan & Upload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}