'use client';

import { useState } from 'react';
import styles from './penilaian.module.css';

interface StudentReport {
  id: string;
  initials: string;
  avatarVariant: 'gray' | 'plain' | 'sky' | 'slate';
  name: string;
  nis: string;
  className: string;
  math: number;
  physics: number;
  biology: number;
  chemistry: number;
  english: number;
  finalAverage: number;
}

const studentReports: StudentReport[] = [
  {
    id: '1',
    initials: 'AS',
    avatarVariant: 'gray',
    name: 'Aditya Saputra',
    nis: '2024001',
    className: '10 - Alpha',
    math: 88,
    physics: 82,
    biology: 90,
    chemistry: 85,
    english: 92,
    finalAverage: 87.4,
  },
  {
    id: '2',
    initials: 'BL',
    avatarVariant: 'plain',
    name: 'Bunga Lestari',
    nis: '2024002',
    className: '10 - Alpha',
    math: 92,
    physics: 88,
    biology: 94,
    chemistry: 90,
    english: 96,
    finalAverage: 92.0,
  },
  {
    id: '3',
    initials: 'CW',
    avatarVariant: 'sky',
    name: 'Chandra Wijaya',
    nis: '2024003',
    className: '10 - Alpha',
    math: 75,
    physics: 70,
    biology: 78,
    chemistry: 72,
    english: 80,
    finalAverage: 75.0,
  },
  {
    id: '4',
    initials: 'DP',
    avatarVariant: 'slate',
    name: 'Diana Putri',
    nis: '2024004',
    className: '10 - Alpha',
    math: 84,
    physics: 86,
    biology: 82,
    chemistry: 88,
    english: 85,
    finalAverage: 85.0,
  },
];

export default function PenilaianKurikulumPage() {
  const [academicYear, setAcademicYear] = useState('2026/2027');
  const [semester, setSemester] = useState('Semester Ganjil');
  const [selectedClass, setSelectedClass] = useState('Semua Kelas');
  const [selectedSubject, setSelectedSubject] = useState('Semua Mata Pelajaran');

  const handleExportCSV = () => {
    const headers = [
      'Student Name',
      'NIS',
      'Class',
      'Mathematics',
      'Physics',
      'Biology',
      'Chemistry',
      'English',
      'Final Average',
    ];

    const rows = studentReports.map((s) =>
      [
        `"${s.name}"`,
        `"${s.nis}"`,
        `"${s.className}"`,
        s.math,
        s.physics,
        s.biology,
        s.chemistry,
        s.english,
        s.finalAverage.toFixed(1),
      ].join(',')
    );

    const csvContent =
      'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Laporan_Rata_Rata_Nilai_${academicYear.replace('/', '-')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getAvatarClass = (variant: StudentReport['avatarVariant']) => {
    switch (variant) {
      case 'gray':
        return styles.avatarGray;
      case 'plain':
        return styles.avatarPlain;
      case 'sky':
        return styles.avatarSky;
      case 'slate':
        return styles.avatarSlate;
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

            <a href="/kurikulum/kelas" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span>Management Kelas</span>
            </a>

            <a href="/kurikulum/guru" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
              <span>Management Guru</span>
            </a>

            <a href="/kurikulum/mapel" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <span>Daftar Mata Pelajaran</span>
            </a>

            <a href="/kurikulum/penilaian" className={`${styles.navItem} ${styles.navItemActive}`}>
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
          <h2 className={styles.pageTitle}>Rata - Rata Nilai Siswa</h2>

          <div className={styles.userInfo}>
            <span className={styles.userName}>Kurikulum</span>
            <div className={styles.userAvatar}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Header Banner & Export Button */}
        <div className={styles.headerBanner}>
          <h1 className={styles.bannerTitle}>Laporan Rata-rata Nilai per Mapel</h1>

          <button onClick={handleExportCSV} className={styles.exportBtn}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>Ekspor sebagai CSV/Excel</span>
          </button>
        </div>

        {/* 3 Summary Stat Cards */}
        <div className={styles.statsGrid}>
          {/* Rata-rata Sekolah */}
          <div className={styles.statCard}>
            <div className={styles.statIconSky}>
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <p className={styles.statLabel}>Rata-rata Sekolah</p>
              <h3 className={styles.statValueSky}>84.2</h3>
            </div>
          </div>

          {/* Siswa Terdata */}
          <div className={styles.statCard}>
            <div className={styles.statIconPlain}>
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <p className={styles.statLabel}>Siswa Terdata</p>
              <h3 className={styles.statValueDark}>1,240</h3>
            </div>
          </div>

          {/* Kelengkapan Nilai */}
          <div className={styles.statCard}>
            <div className={styles.statIconIndigo}>
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <p className={styles.statLabel}>Kelengkapan Nilai</p>
              <h3 className={styles.statValueSky}>98.5%</h3>
            </div>
          </div>
        </div>

        {/* 4 Filter Cards */}
        <div className={styles.filterGrid}>
          <div className={styles.filterBox}>
            <label className={styles.filterLabel}>Tahun Akademik</label>
            <select
              className={styles.filterSelect}
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
            >
              <option value="2026/2027">2026/2027</option>
              <option value="2025/2026">2025/2026</option>
            </select>
          </div>

          <div className={styles.filterBox}>
            <label className={styles.filterLabel}>Semester</label>
            <select
              className={styles.filterSelect}
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
            >
              <option value="Semester Ganjil">Semester Ganjil</option>
              <option value="Semester Genap">Semester Genap</option>
            </select>
          </div>

          <div className={styles.filterBox}>
            <label className={styles.filterLabel}>Kelas</label>
            <select
              className={styles.filterSelect}
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              <option value="Semua Kelas">Semua Kelas</option>
              <option value="10 - Alpha">10 - Alpha</option>
            </select>
          </div>

          <div className={styles.filterBox}>
            <label className={styles.filterLabel}>Mata Pelajaran</label>
            <select
              className={styles.filterSelect}
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
            >
              <option value="Semua Mata Pelajaran">Semua Mata Pelajaran</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Physics">Physics</option>
              <option value="Biology">Biology</option>
              <option value="Chemistry">Chemistry</option>
              <option value="English">English</option>
            </select>
          </div>
        </div>

        {/* Tabel Nilai Siswa */}
        <section className={styles.tableCard}>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Class</th>
                  <th className={styles.centerHeader}>Mathematics</th>
                  <th className={styles.centerHeader}>Physics</th>
                  <th className={styles.centerHeader}>Biology</th>
                  <th className={styles.centerHeader}>Chemistry</th>
                  <th className={styles.centerHeader}>English</th>
                  <th className={styles.finalAvgHeader}>Final Average</th>
                </tr>
              </thead>
              <tbody>
                {studentReports.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <div className={styles.studentCell}>
                        <div className={getAvatarClass(student.avatarVariant)}>
                          {student.initials}
                        </div>
                        <div>
                          <h4 className={styles.studentName}>{student.name}</h4>
                          <p className={styles.studentNis}>NIS: {student.nis}</p>
                        </div>
                      </div>
                    </td>
                    <td className={styles.classText}>{student.className}</td>
                    <td className={`${styles.centerCell} ${styles.scoreNumber}`}>
                      {student.math}
                    </td>
                    <td className={`${styles.centerCell} ${styles.scoreNumber}`}>
                      {student.physics}
                    </td>
                    <td className={`${styles.centerCell} ${styles.scoreNumber}`}>
                      {student.biology}
                    </td>
                    <td className={`${styles.centerCell} ${styles.scoreNumber}`}>
                      {student.chemistry}
                    </td>
                    <td className={`${styles.centerCell} ${styles.scoreNumber}`}>
                      {student.english}
                    </td>
                    <td className={styles.finalAvgCell}>
                      <span
                        className={
                          student.finalAverage >= 80
                            ? styles.avgPillGood
                            : styles.avgPillLow
                        }
                      >
                        {student.finalAverage.toFixed(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer Pagination */}
          <div className={styles.tableFooter}>
            <span>Showing 1 to 4 of 28 students</span>

            <div className={styles.pagination}>
              <button className={styles.pageNavBtn}>&lt;</button>
              <button className={`${styles.pageBtn} ${styles.pageBtnActive}`}>1</button>
              <button className={styles.pageBtn}>2</button>
              <button className={styles.pageBtn}>3</button>
              <button className={styles.pageNavBtn}>&gt;</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}