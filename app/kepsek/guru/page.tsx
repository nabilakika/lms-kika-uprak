'use client';

import { useState } from 'react';
import styles from './guru.module.css';

interface TeacherData {
  id: string;
  initials: string;
  avatarVariant: 'sky' | 'gray' | 'slate' | 'lightBlue';
  name: string;
  nip: string;
  specialization: string;
  department: 'Sains & Matematika' | 'Sosial' | 'Bahasa';
  classes: string[];
  status: 'AKTIF' | 'CUTI';
}

const teachersData: TeacherData[] = [
  {
    id: '1',
    initials: 'AS',
    avatarVariant: 'sky',
    name: 'Agus Salim, M.Pd.',
    nip: '198205122010011005',
    specialization: 'Matematika Dasar',
    department: 'Sains & Matematika',
    classes: ['X-A', 'X-B', 'XII-IPA 1'],
    status: 'AKTIF',
  },
  {
    id: '2',
    initials: 'SP',
    avatarVariant: 'gray',
    name: 'Siti Pertiwi, S.Si.',
    nip: '198804202015022003',
    specialization: 'Biologi Modern',
    department: 'Sains & Matematika',
    classes: ['XI-IPA 2', 'XI-IPA 3'],
    status: 'CUTI',
  },
  {
    id: '3',
    initials: 'BW',
    avatarVariant: 'slate',
    name: 'Bambang Wijaya, S.Pd.',
    nip: '197509302000121001',
    specialization: 'Sejarah Indonesia',
    department: 'Sosial',
    classes: ['XII-IPS 1', 'XII-IPS 2'],
    status: 'AKTIF',
  },
  {
    id: '4',
    initials: 'DR',
    avatarVariant: 'lightBlue',
    name: 'Dewi Rahmawati, M.Hum.',
    nip: '199201012019032012',
    specialization: 'Bahasa Inggris',
    department: 'Bahasa',
    classes: ['X-C', 'XI-IPA 1'],
    status: 'AKTIF',
  },
];

export default function ManagementGuruKepsekPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua Status');
  const [deptFilter, setDeptFilter] = useState('Semua Departemen');

  const filteredTeachers = teachersData.filter((teacher) => {
    const matchesSearch =
      teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.nip.includes(searchQuery) ||
      teacher.specialization.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === 'Semua Status' || teacher.status === statusFilter;

    const matchesDept =
      deptFilter === 'Semua Departemen' || teacher.department === deptFilter;

    return matchesSearch && matchesStatus && matchesDept;
  });

  const getAvatarClass = (variant: TeacherData['avatarVariant']) => {
    switch (variant) {
      case 'sky':
        return styles.avatarSky;
      case 'gray':
        return styles.avatarGray;
      case 'slate':
        return styles.avatarSlate;
      case 'lightBlue':
        return styles.avatarLightBlue;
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

            <a href="/kepsek/guru" className={`${styles.navItem} ${styles.navItemActive}`}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span>Management Guru</span>
            </a>

            <a href="#" className={styles.navItem}>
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
          <h2 className={styles.pageTitle}>Management Guru</h2>

          <div className={styles.userInfo}>
            <span className={styles.userName}>Kepala Sekolah</span>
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
            placeholder="Cari data guru...."
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* 3 Summary Stat Cards */}
        <div className={styles.statsGrid}>
          {/* Card 1: Total Guru */}
          <div className={styles.statCard}>
            <div>
              <p className={styles.statLabel}>Total Guru</p>
              <div className={styles.statValueRow}>
                <h3 className={styles.statValuePrimary}>84</h3>
              </div>
              <p className={styles.statTrendPositive}>
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                <span>+2 Bulan Ini</span>
              </p>
            </div>
            <div className={styles.statIconBlue}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>

          {/* Card 2: Hadir Hari Ini */}
          <div className={styles.statCard}>
            <div>
              <p className={styles.statLabel}>Hadir Hari Ini</p>
              <div className={styles.statValueRow}>
                <h3 className={styles.statValuePrimary}>79</h3>
                <span className={styles.statValueSub}>/84</span>
              </div>
              <div className={styles.miniProgressTrack}>
                <div className={styles.miniProgressFill} style={{ width: '94%' }} />
              </div>
            </div>
            <div className={styles.statIconGray}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11l2 2 4-4" />
              </svg>
            </div>
          </div>

          {/* Card 3: Distribusi Mapel */}
          <div className={styles.statCard}>
            <div>
              <p className={styles.statLabel}>Distribusi Mapel</p>
              <div className={styles.statValueRow}>
                <h3 className={styles.statValuePrimary}>12</h3>
              </div>
              <p className={styles.statSubText}>Kategori Keahlian</p>
            </div>
            <div className={styles.statIconIndigo}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6l-2 4h4l-2-4zM6 14l-2 4h4l-2-4zM18 14l-2 4h4l-2-4z" />
              </svg>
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
                <option value="AKTIF">Aktif</option>
                <option value="CUTI">Cuti</option>
              </select>

              <select
                className={styles.selectDropdown}
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
              >
                <option value="Semua Departemen">Semua Departemen</option>
                <option value="Sains & Matematika">Sains &amp; Matematika</option>
                <option value="Sosial">Sosial</option>
                <option value="Bahasa">Bahasa</option>
              </select>
            </div>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Nama &amp; NIP</th>
                  <th>Spesialisasi</th>
                  <th>Kelas Diampu</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredTeachers.map((teacher) => (
                  <tr key={teacher.id}>
                    <td>
                      <div className={styles.teacherCell}>
                        <div className={getAvatarClass(teacher.avatarVariant)}>
                          {teacher.initials}
                        </div>
                        <div>
                          <h4 className={styles.teacherName}>{teacher.name}</h4>
                          <p className={styles.teacherNip}>NIP. {teacher.nip}</p>
                        </div>
                      </div>
                    </td>

                    <td className={styles.specializationText}>
                      {teacher.specialization}
                    </td>

                    <td>
                      <div className={styles.classBadges}>
                        {teacher.classes.map((cls, idx) => (
                          <span key={idx} className={styles.classPill}>
                            {cls}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td>
                      <span
                        className={
                          teacher.status === 'AKTIF'
                            ? styles.statusAktif
                            : styles.statusCuti
                        }
                      >
                        {teacher.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          <div className={styles.tableFooter}>
            <span>Menampilkan 1-10 dari 84 Tenaga Pendidik</span>

            <div className={styles.pagination}>
              <button className={styles.pageBtn}>&lt;</button>
              <button className={`${styles.pageBtn} ${styles.pageBtnActive}`}>1</button>
              <button className={styles.pageBtn}>2</button>
              <button className={styles.pageBtn}>3</button>
              <button className={styles.pageBtn}>&gt;</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}