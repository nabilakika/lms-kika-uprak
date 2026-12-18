'use client';

import { useState } from 'react';
import styles from './kurikulum.module.css';

interface StructureDetail {
  id: string;
  subject: string;
  iconVariant: 'blue' | 'gray' | 'sky';
  curriculum: string;
  credit: string;
  templateFile: string;
  status: 'TERVERIFIKASI' | 'DRAF';
}

const structureDetails: StructureDetail[] = [
  {
    id: '1',
    subject: 'Matematika',
    iconVariant: 'blue',
    curriculum: 'Kurikulum Merdeka',
    credit: '144 JP / Tahun',
    templateFile: 'Math_Std_24',
    status: 'TERVERIFIKASI',
  },
  {
    id: '2',
    subject: 'Literasi Inggris',
    iconVariant: 'gray',
    curriculum: 'Kurikulum Merdeka',
    credit: '108 JP / Tahun',
    templateFile: 'Lit_Global_v1',
    status: 'DRAF',
  },
  {
    id: '3',
    subject: 'IPA Terpadu',
    iconVariant: 'sky',
    curriculum: 'K-13 Revisi',
    credit: '120 JP / Tahun',
    templateFile: 'Science_Legacy',
    status: 'TERVERIFIKASI',
  },
];

export default function ManagementKurikulumAdminPage() {
  const [selectedLevel, setSelectedLevel] = useState('Semua Tingkatan');

  const getSubjectIconBoxClass = (variant: StructureDetail['iconVariant']) => {
    switch (variant) {
      case 'blue':
        return styles.subjectIconBoxBlue;
      case 'gray':
        return styles.subjectIconBoxGray;
      case 'sky':
        return styles.subjectIconBoxSky;
    }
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
              <p className={styles.logoSubtitle}>Admin</p>
            </div>
          </div>

          {/* Navigasi Sidebar */}
          <nav className={styles.nav}>
            <a href="/admin" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Beranda</span>
            </a>

            <a href="/admin/siswa" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span>Management Siswa</span>
            </a>

            <a href="#" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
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
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Management Mapel</span>
            </a>

            <a href="/admin/kurikulum" className={`${styles.navItem} ${styles.navItemActive}`}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <span>Management Kurikulum</span>
            </a>

            <a href="#" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>Management Kepsek</span>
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
          <h2 className={styles.pageTitle}>Management Kurikulum</h2>

          <div className={styles.userInfo}>
            <span className={styles.userName}>Admin</span>
            <div className={styles.userAvatar}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Top Cards Grid: Tahun Akademik & Templat Dokumen */}
        <div className={styles.topCardsGrid}>
          {/* Left Cyan Card */}
          <div className={styles.academicYearCard}>
            <div>
              <p className={styles.academicLabel}>
                Tahun Akademik
                <br />
                Global
              </p>
              <h3 className={styles.academicYearValue}>2023/2024</h3>

              <div className={styles.semesterBadge}>
                <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>Aktif: Semester 2</span>
              </div>
            </div>

            <button className={styles.changeCycleBtn}>
              <span>Ubah Siklus</span>
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Right White Card: Templat Dokumen */}
          <div className={styles.templateCard}>
            <div>
              <div className={styles.templateHeader}>
                <div>
                  <h3 className={styles.templateTitle}>Templat Dokumen</h3>
                  <p className={styles.templateSubtitle}>
                    Kelola silabus dan standar rencana pelaksanaan pembelajaran.
                  </p>
                </div>

                <div className={styles.templateHeaderIcon}>
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>

              <div className={styles.templateFilesGrid}>
                <div className={styles.fileChip}>
                  <svg className={styles.fileChipIcon} width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>Syllabus_V2.pdf</span>
                </div>

                <div className={styles.fileChip}>
                  <svg className={styles.fileChipIcon} width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  <span>LessonPlan_KM.docx</span>
                </div>
              </div>
            </div>

            <div className={styles.templateFooter}>
              <button className={styles.viewAllTemplatesLink}>Lihat Semua Templat</button>
            </div>
          </div>
        </div>

        {/* Middle Section: Versi Kurikulum Aktif */}
        <section>
          <div className={styles.sectionHeaderRow}>
            <h3 className={styles.sectionTitle}>Versi Kurikulum Aktif</h3>

            <button className={styles.newVersionBtn}>
              <span>+</span>
              <span>Versi Baru</span>
            </button>
          </div>

          <div className={styles.versionsGrid}>
            {/* Card 1: Kurikulum Merdeka */}
            <div className={styles.versionCard}>
              <div>
                <div className={styles.topBorderActive} />
                <div className={styles.versionCardBody}>
                  <div className={styles.versionTopRow}>
                    <span className={styles.badgeNational}>Standar Nasional</span>
                    <button className={styles.moreDotsBtn}>
                      <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                      </svg>
                    </button>
                  </div>

                  <h4 className={styles.versionTitle}>Kurikulum Merdeka</h4>
                  <p className={styles.versionDesc}>
                    Kurikulum standar nasional yang berfokus pada fleksibilitas dan...
                  </p>

                  <div className={styles.progressMetaRow}>
                    <span className={styles.progressMetaLabel}>Struktur Terdefinisi</span>
                    <span className={styles.progressMetaCount}>24 / 24</span>
                  </div>
                  <div className={styles.progressTrack}>
                    <div className={styles.progressFillTeal} style={{ width: '100%' }} />
                  </div>
                </div>
              </div>

              <div className={styles.versionCardFooter}>
                <span>
                  Terakhir diperbarui: 2 hari yang
                  <br />
                  lalu
                </span>
                <button className={styles.manageLink}>
                  <span>Kelola</span>
                  <span>→</span>
                </button>
              </div>
            </div>

            {/* Card 2: Kurikulum K-13 (Revisi) */}
            <div className={styles.versionCard}>
              <div>
                <div className={styles.topBorderLegacy} />
                <div className={styles.versionCardBody}>
                  <div className={styles.versionTopRow}>
                    <span className={styles.badgeLegacy}>Standar Lama</span>
                    <button className={styles.moreDotsBtn}>
                      <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                      </svg>
                    </button>
                  </div>

                  <h4 className={styles.versionTitle}>Kurikulum K-13 (Revisi)</h4>
                  <p className={styles.versionDesc}>
                    Struktur kurikulum 2013 yang tetap dipertahankan untuk tingkat kelas...
                  </p>

                  <div className={styles.progressMetaRow}>
                    <span className={styles.progressMetaLabel}>Struktur Terdefinisi</span>
                    <span className={styles.progressMetaCount}>18 / 24</span>
                  </div>
                  <div className={styles.progressTrack}>
                    <div className={styles.progressFillTeal} style={{ width: '75%' }} />
                  </div>
                </div>
              </div>

              <div className={styles.versionCardFooter}>
                <span>Terakhir diperbarui: 12 Okt 2023</span>
                <button className={styles.manageLink}>
                  <span>Kelola</span>
                  <span>→</span>
                </button>
              </div>
            </div>

            {/* Card 3: Tambah Kurikulum Baru */}
            <div className={styles.addCurriculumCard}>
              <div className={styles.addIconCircle}>
                <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className={styles.addCardTitle}>Tambah Kurikulum Baru</h4>
              <p className={styles.addCardDesc}>
                Tentukan struktur khusus untuk kebutuhan sekolah tertentu.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom Section: Detail Struktur */}
        <section className={styles.detailCard}>
          <div className={styles.detailHeader}>
            <div>
              <h3 className={styles.detailTitle}>Detail Struktur</h3>
              <p className={styles.detailSubtitle}>
                Pemetaan mata pelajaran individu dan alokasi kredit.
              </p>
            </div>

            <div className={styles.detailControls}>
              <select
                className={styles.levelSelect}
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
              >
                <option value="Semua Tingkatan">Semua Tingkatan</option>
                <option value="Kelas X">Kelas X</option>
                <option value="Kelas XI">Kelas XI</option>
                <option value="Kelas XII">Kelas XII</option>
              </select>

              <button className={styles.filterIconBtn} title="Filter Struktur">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M6 12h12m-9 8h6" />
                </svg>
              </button>
            </div>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>
                    NAMA MATA
                    <br />
                    PELAJARAN
                  </th>
                  <th>KURIKULUM</th>
                  <th>KREDIT (JP)</th>
                  <th>TEMPLAT</th>
                  <th>STATUS</th>
                  <th>AKSI</th>
                </tr>
              </thead>
              <tbody>
                {structureDetails.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className={styles.subjectCell}>
                        <div className={getSubjectIconBoxClass(item.iconVariant)}>
                          {item.iconVariant === 'blue' && (
                            <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                            </svg>
                          )}
                          {item.iconVariant === 'gray' && (
                            <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                            </svg>
                          )}
                          {item.iconVariant === 'sky' && (
                            <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                            </svg>
                          )}
                        </div>
                        <span className={styles.subjectTitle}>{item.subject}</span>
                      </div>
                    </td>

                    <td className={styles.curriculumText}>{item.curriculum}</td>

                    <td className={styles.creditText}>{item.credit}</td>

                    <td>
                      <a href="#" className={styles.templateLink}>
                        <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                        <span>{item.templateFile}</span>
                      </a>
                    </td>

                    <td>
                      <span
                        className={
                          item.status === 'TERVERIFIKASI'
                            ? styles.statusVerified
                            : styles.statusDraft
                        }
                      >
                        {item.status}
                      </span>
                    </td>

                    <td>
                      <button className={styles.editActionBtn} title="Edit Struktur">
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          <div className={styles.tableFooter}>
            <span>Menampilkan 1 sampai 3 dari 42 mata pelajaran</span>

            <div className={styles.pagination}>
              <button className={styles.pageTextBtn}>Sebelumnya</button>
              <button className={`${styles.pageNumBtn} ${styles.pageNumBtnActive}`}>1</button>
              <button className={styles.pageNumBtn}>2</button>
              <button className={styles.pageNumBtn}>3</button>
              <button className={styles.pageTextBtn}>Selanjutnya</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}