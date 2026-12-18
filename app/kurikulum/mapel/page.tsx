'use client';

import { useState } from 'react';
import styles from './mapel.module.css';

interface MapelItem {
  id: string;
  code: string;
  name: string;
  category: 'Wajib' | 'Peminatan';
  jp: number;
  teacherCount: number;
}

const mapelList: MapelItem[] = [
  {
    id: '1',
    code: 'MP-01',
    name: 'Pendidikan Agama Islam',
    category: 'Wajib',
    jp: 3,
    teacherCount: 4,
  },
  {
    id: '2',
    code: 'MP-02',
    name: 'Pendidikan Pancasila',
    category: 'Wajib',
    jp: 2,
    teacherCount: 3,
  },
  {
    id: '3',
    code: 'MP-03',
    name: 'Bahasa Indonesia',
    category: 'Wajib',
    jp: 4,
    teacherCount: 5,
  },
  {
    id: '4',
    code: 'MP-15',
    name: 'Fisika Lanjut',
    category: 'Peminatan',
    jp: 5,
    teacherCount: 2,
  },
  {
    id: '5',
    code: 'MP-16',
    name: 'Sosiologi Terapan',
    category: 'Peminatan',
    jp: 4,
    teacherCount: 2,
  },
];

const categoryTabs = ['Semua', 'Wajib', 'Peminatan'];

export default function DaftarMapelKurikulumPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const filteredMapel = mapelList.filter((item) => {
    const matchesSearch =
      item.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'Semua' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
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

            <a href="/kurikulum/guru" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
              <span>Management Guru</span>
            </a>

            <a href="/kurikulum/mapel" className={`${styles.navItem} ${styles.navItemActive}`}>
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
          <h2 className={styles.pageTitle}>Daftar Mata Pelajaran</h2>

          <div className={styles.userInfo}>
            <span className={styles.userName}>Kurikulum</span>
            <div className={styles.userAvatar}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className={styles.filterCard}>
          <div className={styles.searchWrapper}>
            <svg className={styles.searchIcon} width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Cari Kode atau Nama Mapel..."
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className={styles.filterButtons}>
            {categoryTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedCategory(tab)}
                className={`${styles.pillBtn} ${
                  selectedCategory === tab ? styles.pillBtnActive : ''
                }`}
              >
                {tab}
              </button>
            ))}

            <button className={styles.pillBtn}>
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M6 12h12m-9 8h6" />
              </svg>
              <span>Filter Lainnya</span>
            </button>
          </div>
        </div>

        {/* Tabel Daftar Mata Pelajaran */}
        <section className={styles.tableCard}>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Kode</th>
                  <th>Nama Mapel</th>
                  <th>Kategori</th>
                  <th>JP</th>
                  <th>Guru</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredMapel.map((item) => (
                  <tr key={item.id}>
                    <td className={styles.codeCell}>{item.code}</td>
                    <td>
                      <span className={styles.subjectLink}>{item.name}</span>
                    </td>
                    <td>
                      <span
                        className={
                          item.category === 'Wajib'
                            ? styles.badgeWajib
                            : styles.badgePeminatan
                        }
                      >
                        {item.category}
                      </span>
                    </td>
                    <td className={styles.numberCell}>{item.jp}</td>
                    <td className={styles.numberCell}>{item.teacherCount}</td>
                    <td>
                      <button className={styles.actionBtn} title="Opsi Mapel">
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

          {/* Footer & Pagination */}
          <div className={styles.tableFooter}>
            <span>Menampilkan 1-5 dari 42 mapel</span>

            <div className={styles.pagination}>
              <button className={styles.pageBtn}>&lt;</button>
              <button className={`${styles.pageBtn} ${styles.pageBtnActive}`}>1</button>
              <button className={styles.pageBtn}>2</button>
              <button className={styles.pageBtn}>&gt;</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}