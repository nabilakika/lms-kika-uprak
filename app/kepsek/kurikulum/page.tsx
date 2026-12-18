'use client';

import { useState } from 'react';
import styles from './kurikulum.module.css';

interface SubjectProgress {
  id: string;
  name: string;
  percentage: number;
  status: 'Lengkap' | 'Progres';
  iconVariant: 'blue' | 'gray' | 'indigo';
  icon: React.ReactNode;
}

interface CurriculumDoc {
  id: string;
  title: string;
  category: 'Standar Nasional' | 'Rencana Pembelajaran';
  uploadDate: string;
  validationStatus: 'Verified' | 'Pending Review';
  iconType: 'doc' | 'book' | 'file';
}

const subjectProgressList: SubjectProgress[] = [
  {
    id: '1',
    name: 'Matematika',
    percentage: 100,
    status: 'Lengkap',
    iconVariant: 'blue',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: '2',
    name: 'Biologi',
    percentage: 85,
    status: 'Progres',
    iconVariant: 'gray',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    id: '3',
    name: 'Sejarah',
    percentage: 92,
    status: 'Lengkap',
    iconVariant: 'indigo',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: '4',
    name: 'Bahasa Inggris',
    percentage: 100,
    status: 'Lengkap',
    iconVariant: 'blue',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
  },
];

const documentsList: CurriculumDoc[] = [
  {
    id: '1',
    title: 'Standar Kompetensi Lulusan (SKL) 2023',
    category: 'Standar Nasional',
    uploadDate: '12 Sep 2023',
    validationStatus: 'Verified',
    iconType: 'doc',
  },
  {
    id: '2',
    title: 'Silabus Matematika Peminatan XII',
    category: 'Rencana Pembelajaran',
    uploadDate: '15 Sep 2023',
    validationStatus: 'Verified',
    iconType: 'book',
  },
  {
    id: '3',
    title: 'RPP Terintegrasi Karakter - Biologi',
    category: 'Rencana Pembelajaran',
    uploadDate: '18 Sep 2023',
    validationStatus: 'Pending Review',
    iconType: 'file',
  },
];

export default function ManagementKurikulumKepsekPage() {
  const [selectedCategory, setSelectedCategory] = useState('Semua Kategori');

  const filteredDocuments = documentsList.filter(
    (doc) => selectedCategory === 'Semua Kategori' || doc.category === selectedCategory
  );

  const getIconBoxClass = (variant: SubjectProgress['iconVariant']) => {
    switch (variant) {
      case 'blue':
        return styles.iconBoxBlue;
      case 'gray':
        return styles.iconBoxGray;
      case 'indigo':
        return styles.iconBoxIndigo;
    }
  };

  // Parameter Donut SVG 90%
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (90 / 100) * circumference;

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
              <p className={styles.logoSubtitle}>Kepala Sekolah</p>
            </div>
          </div>

          {/* Navigasi Sidebar */}
          <nav className={styles.nav}>
            <a href="/kepsek" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Beranda</span>
            </a>

            <a href="/kepsek/guru" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span>Management Guru</span>
            </a>

            <a href="/kepsek/kurikulum" className={`${styles.navItem} ${styles.navItemActive}`}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <span>Management Kurikulum</span>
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
          <h2 className={styles.pageTitle}>Management Kurikulum</h2>

          <div className={styles.userInfo}>
            <span className={styles.userName}>Kepala Sekolah</span>
            <div className={styles.userAvatar}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Top Overview Section */}
        <div className={styles.overviewGrid}>
          {/* Left: Total Progres Card */}
          <div className={styles.totalProgressCard}>
            <h3 className={styles.totalProgressTitle}>Total Progres</h3>

            <div className={styles.donutWrapper}>
              <svg className={styles.donutSvg} viewBox="0 0 112 112">
                <circle
                  cx="56"
                  cy="56"
                  r={radius}
                  fill="none"
                  stroke="#e0f2fe"
                  strokeWidth="10"
                />
                <circle
                  cx="56"
                  cy="56"
                  r={radius}
                  fill="none"
                  stroke="#00aeef"
                  strokeWidth="10"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                />
              </svg>
              <span className={styles.donutPercentage}>90%</span>
            </div>

            <div className={styles.progressSummaryRows}>
              <div className={styles.summaryRow}>
                <span className={styles.summaryLabel}>Sudah Lengkap</span>
                <span className={styles.summaryValue}>18 Matpel</span>
              </div>
              <div className={styles.summaryRow}>
                <span className={styles.summaryLabel}>Dalam Review</span>
                <span className={styles.summaryValue}>2 Matpel</span>
              </div>
            </div>
          </div>

          {/* Right: 2x2 Subject Progress Cards */}
          <div className={styles.subjectsGrid}>
            {subjectProgressList.map((subject) => (
              <div key={subject.id} className={styles.subjectCard}>
                <div>
                  <div className={styles.subjectTopRow}>
                    <div className={getIconBoxClass(subject.iconVariant)}>
                      {subject.icon}
                    </div>
                    <span
                      className={
                        subject.status === 'Lengkap'
                          ? styles.badgeComplete
                          : styles.badgeInProgress
                      }
                    >
                      {subject.status}
                    </span>
                  </div>

                  <h4 className={styles.subjectName}>{subject.name}</h4>
                </div>

                <div>
                  <div className={styles.progressBarTrack}>
                    <div
                      className={styles.progressBarFill}
                      style={{ width: `${subject.percentage}%` }}
                    />
                  </div>
                  <p className={styles.progressFooterText}>{subject.percentage}% Selesai</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section: Pusat Dokumen Kurikulum */}
        <section>
          <div className={styles.docSectionHeader}>
            <h3 className={styles.docSectionTitle}>Pusat Dokumen Kurikulum</h3>

            <div className={styles.filterWrapper}>
              <svg className={styles.filterIcon} width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M6 12h12m-9 8h6" />
              </svg>
              <select
                className={styles.categorySelect}
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="Semua Kategori">Semua Kategori</option>
                <option value="Standar Nasional">Standar Nasional</option>
                <option value="Rencana Pembelajaran">Rencana Pembelajaran</option>
              </select>
            </div>
          </div>

          <div className={styles.tableCard}>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Nama Dokumen</th>
                    <th>Kategori</th>
                    <th>Tanggal Upload</th>
                    <th>Status Validasi</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDocuments.map((doc) => (
                    <tr key={doc.id}>
                      <td>
                        <div className={styles.docNameCell}>
                          {doc.iconType === 'doc' && (
                            <svg className={styles.docIcon} width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          )}
                          {doc.iconType === 'book' && (
                            <svg className={styles.docIcon} width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                          )}
                          {doc.iconType === 'file' && (
                            <svg className={styles.docIcon} width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                            </svg>
                          )}
                          <span className={styles.docTitle}>{doc.title}</span>
                        </div>
                      </td>

                      <td className={styles.docCategory}>{doc.category}</td>

                      <td className={styles.docDate}>{doc.uploadDate}</td>

                      <td>
                        {doc.validationStatus === 'Verified' ? (
                          <span className={styles.statusVerified}>
                            <svg width="15" height="15" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span>Verified</span>
                          </span>
                        ) : (
                          <span className={styles.statusPending}>
                            <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>
                              Pending
                              <br />
                              Review
                            </span>
                          </span>
                        )}
                      </td>

                      <td>
                        <button className={styles.previewBtn}>Pratinjau</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}