'use client';

import { useState } from 'react';
import styles from './guru.module.css';

interface TeacherItem {
  id: string;
  name: string;
  nip: string;
  avatarUrl?: string;
  initials?: string;
  specialization: string;
  department: 'Bahasa' | 'Sains & Matematika';
  syllabusProgress: number;
  status: 'Aktif' | 'Cuti';
}

const teacherList: TeacherItem[] = [
  {
    id: '1',
    name: 'Dra. Anita Susanti',
    nip: '198005122005012003',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80',
    specialization: 'B.Indonesia',
    department: 'Bahasa',
    syllabusProgress: 100,
    status: 'Aktif',
  },
  {
    id: '2',
    name: 'Budi Santoso, M.Pd',
    nip: '197508212000031001',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    specialization: 'Matematika',
    department: 'Sains & Matematika',
    syllabusProgress: 80,
    status: 'Aktif',
  },
  {
    id: '3',
    name: 'Citra Wardhani, S.S',
    nip: '199011152015042001',
    initials: 'CW',
    specialization: 'B. Inggris',
    department: 'Bahasa',
    syllabusProgress: 40,
    status: 'Cuti',
  },
];

export default function ManagementGuruKurikulumPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua Status');
  const [deptFilter, setDeptFilter] = useState('Semua Departemen');

  const filteredTeachers = teacherList.filter((teacher) => {
    const matchesSearch =
      teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.nip.includes(searchQuery);

    const matchesStatus =
      statusFilter === 'Semua Status' || teacher.status === statusFilter;

    const matchesDept =
      deptFilter === 'Semua Departemen' || teacher.department === deptFilter;

    return matchesSearch && matchesStatus && matchesDept;
  });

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

            <a href="/kurikulum/guru" className={`${styles.navItem} ${styles.navItemActive}`}>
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
          <h2 className={styles.pageTitle}>Management Guru</h2>

          <div className={styles.userInfo}>
            <span className={styles.userName}>Kurikulum</span>
            <div className={styles.userAvatar}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Header Banner Direktori Guru */}
        <div className={styles.headerBanner}>
          <div>
            <h1 className={styles.bannerTitle}>Direktori Guru</h1>
            <p className={styles.bannerSubtitle}>
              Kelola beban mengajar dan progres silabus staf pengajar.
            </p>
          </div>

          <div className={styles.searchWrapper}>
            <svg className={styles.searchIcon} width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Cari nama atau NIP..."
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* 2 Kartu Ringkasan Statistik */}
        <div className={styles.statsGrid}>
          {/* Total Guru */}
          <div className={styles.statCard}>
            <div className={styles.statIconBlue}>
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div>
              <p className={styles.statLabel}>TOTAL GURU</p>
              <h3 className={styles.statValue}>142</h3>
            </div>
          </div>

          {/* Silabus Lengkap */}
          <div className={styles.statCard}>
            <div className={styles.statIconTeal}>
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className={styles.statLabel}>SILABUS LENGKAP</p>
              <h3 className={styles.statValue}>85%</h3>
            </div>
          </div>
        </div>

        {/* Tabel Daftar Tenaga Pendidik */}
        <section className={styles.tableCard}>
          <div className={styles.tableHeaderTop}>
            <h3 className={styles.tableTitle}>Daftar Tenaga Pendidik</h3>

            <div className={styles.filterControls}>
              <select
                className={styles.selectDropdown}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="Semua Status">Semua Status</option>
                <option value="Aktif">Aktif</option>
                <option value="Cuti">Cuti</option>
              </select>

              <select
                className={styles.selectDropdown}
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
              >
                <option value="Semua Departemen">Semua Departemen</option>
                <option value="Bahasa">Bahasa</option>
                <option value="Sains & Matematika">Sains &amp; Matematika</option>
              </select>
            </div>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Guru</th>
                  <th>Spesialisasi</th>
                  <th>Silabus</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredTeachers.map((teacher) => (
                  <tr key={teacher.id}>
                    <td>
                      <div className={styles.teacherInfoCell}>
                        {teacher.avatarUrl ? (
                          <img
                            src={teacher.avatarUrl}
                            alt={teacher.name}
                            className={styles.avatarImg}
                          />
                        ) : (
                          <div className={styles.avatarInitials}>
                            {teacher.initials}
                          </div>
                        )}
                        <div>
                          <h4 className={styles.teacherName}>{teacher.name}</h4>
                          <p className={styles.teacherNip}>
                            {teacher.id === '3' ? `NIP. ${teacher.nip}` : (
                              <>
                                NIP.<br />{teacher.nip}
                              </>
                            )}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className={styles.subjectBadge}>
                        {teacher.specialization}
                      </span>
                    </td>

                    <td>
                      <div className={styles.silabusCell}>
                        <div className={styles.progressTrack}>
                          <div
                            className={
                              teacher.syllabusProgress < 50
                                ? styles.progressFillRed
                                : styles.progressFillBlue
                            }
                            style={{ width: `${teacher.syllabusProgress}%` }}
                          />
                        </div>
                        <span className={styles.percentageLabel}>
                          {teacher.syllabusProgress}%
                        </span>
                      </div>
                    </td>

                    <td>
                      {teacher.status === 'Aktif' ? (
                        <span className={styles.statusBadgeActive}>
                          <span className={styles.dotActive} />
                          Aktif
                        </span>
                      ) : (
                        <span className={styles.statusBadgeLeave}>
                          <span className={styles.dotLeave} />
                          Cuti
                        </span>
                      )}
                    </td>

                    <td>
                      <button className={styles.actionBtn} title="Opsi">
                        <svg width="18" height="18" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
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
            <span>Menampilkan 1-3 dari 142 data</span>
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