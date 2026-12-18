'use client';

import { FormEvent, useEffect, useState } from 'react';
import styles from './kelas.module.css';

interface ClassItem {
  id: number;
  className: string;
  homeroomTeacher: string;
  studentCount: number;
  academicYear: string;
}

const STORAGE_KEY = 'admin_classes_v1';

const initialClasses: ClassItem[] = [
  {
    id: 1,
    className: 'VII A',
    homeroomTeacher: 'Budi Santoso, S.Pd',
    studentCount: 32,
    academicYear: '2025/2026',
  },
  {
    id: 2,
    className: 'VII B',
    homeroomTeacher: 'Siti Aminah, S.Pd',
    studentCount: 30,
    academicYear: '2025/2026',
  },
  {
    id: 3,
    className: 'VIII A',
    homeroomTeacher: 'Rudi Hartono, M.Pd',
    studentCount: 31,
    academicYear: '2025/2026',
  },
  {
    id: 4,
    className: 'IX A',
    homeroomTeacher: 'Dewi Lestari, S.Pd',
    studentCount: 28,
    academicYear: '2025/2026',
  },
];

export default function ManagementKelasAdminPage() {
  const [classes, setClasses] = useState<ClassItem[]>(initialClasses);
  const [isHydrated, setIsHydrated] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // State Modal Tambah / Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [className, setClassName] = useState('');
  const [homeroomTeacher, setHomeroomTeacher] = useState('');
  const [studentCount, setStudentCount] = useState('');
  const [academicYear, setAcademicYear] = useState('2025/2026');
  const [formError, setFormError] = useState('');

  // Muat data dari localStorage saat pertama kali halaman dibuka
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setClasses(parsed);
        }
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialClasses));
      }
    } catch (err) {
      console.error('Gagal memuat data kelas dari localStorage:', err);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Simpan setiap perubahan data kelas ke localStorage
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(classes));
    } catch (err) {
      console.error('Gagal menyimpan data kelas ke localStorage:', err);
    }
  }, [classes, isHydrated]);

  const filteredClasses = classes.filter(
    (cls) =>
      cls.className.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.homeroomTeacher.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.academicYear.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openAddModal = () => {
    setEditingId(null);
    setClassName('');
    setHomeroomTeacher('');
    setStudentCount('');
    setAcademicYear('2025/2026');
    setFormError('');
    setIsModalOpen(true);
  };

  const openEditModal = (cls: ClassItem) => {
    setEditingId(cls.id);
    setClassName(cls.className);
    setHomeroomTeacher(cls.homeroomTeacher);
    setStudentCount(String(cls.studentCount));
    setAcademicYear(cls.academicYear);
    setFormError('');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormError('');
  };

  const handleSaveClass = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = className.trim();
    const trimmedTeacher = homeroomTeacher.trim();
    const trimmedYear = academicYear.trim();
    const parsedCount = Number(studentCount);

    if (!trimmedName || !trimmedTeacher || !trimmedYear) {
      setFormError('Nama kelas, wali kelas, dan tahun ajaran wajib diisi.');
      return;
    }

    if (!Number.isFinite(parsedCount) || parsedCount < 0) {
      setFormError('Jumlah siswa harus berupa angka 0 atau lebih.');
      return;
    }

    if (editingId !== null) {
      setClasses((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                className: trimmedName,
                homeroomTeacher: trimmedTeacher,
                studentCount: Math.floor(parsedCount),
                academicYear: trimmedYear,
              }
            : item
        )
      );
    } else {
      const nextId =
        classes.length > 0 ? Math.max(...classes.map((item) => item.id)) + 1 : 1;

      const newClass: ClassItem = {
        id: nextId,
        className: trimmedName,
        homeroomTeacher: trimmedTeacher,
        studentCount: Math.floor(parsedCount),
        academicYear: trimmedYear,
      };

      setClasses((prev) => [...prev, newClass]);
    }

    closeModal();
  };

  const handleDeleteClass = (id: number) => {
    setClasses((prev) => prev.filter((item) => item.id !== id));
  };

  const handleExportCSV = () => {
    const headers = ['NO', 'NAMA KELAS', 'WALI KELAS', 'JUMLAH SISWA', 'TAHUN AJARAN'];
    const rows = filteredClasses.map((cls, index) =>
      [
        index + 1,
        `"${cls.className}"`,
        `"${cls.homeroomTeacher}"`,
        cls.studentCount,
        `"${cls.academicYear}"`,
      ].join(',')
    );

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'Data_Kelas_Admin.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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

            <a href="/admin/kelas" className={`${styles.navItem} ${styles.navItemActive}`}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <span>Management Kelas</span>
            </a>

            <a href="/admin/guru" className={styles.navItem}>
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

            <a href="/admin/kurikulum" className={styles.navItem}>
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
          <h2 className={styles.pageTitle}>Management Kelas</h2>

          <div className={styles.userInfo}>
            <span className={styles.userName}>Admin</span>
            <div className={styles.userAvatar}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Header Banner & Action Buttons */}
        <div className={styles.headerBanner}>
          <div>
            <h1 className={styles.bannerTitle}>Management Kelas</h1>
            <p className={styles.bannerSubtitle}>Kelola daftar kelas dan wali kelas</p>
          </div>

          <div className={styles.actionButtons}>
            <button type="button" onClick={openAddModal} className={styles.primaryBtn}>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              <span>Tambah Kelas</span>
            </button>

            <button type="button" className={styles.secondaryBtn}>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              <span>Import CSV</span>
            </button>

            <button type="button" onClick={handleExportCSV} className={styles.secondaryBtn}>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Export Data</span>
            </button>
          </div>
        </div>

        {/* Main Table Card */}
        <section className={styles.contentCard}>
          {/* Search Input */}
          <div className={styles.searchWrapper}>
            <svg className={styles.searchIcon} width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Cari data..."
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Table Wrapper */}
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>NO</th>
                  <th>
                    NAMA
                    <br />
                    KELAS
                  </th>
                  <th>
                    WALI
                    <br />
                    KELAS
                  </th>
                  <th>
                    JUMLAH
                    <br />
                    SISWA
                  </th>
                  <th>
                    TAHUN
                    <br />
                    AJARAN
                  </th>
                  <th>AKSI</th>
                </tr>
              </thead>
              <tbody>
                {filteredClasses.map((cls, index) => (
                  <tr key={cls.id}>
                    <td className={styles.noText}>{index + 1}</td>
                    <td className={styles.classNameText}>{cls.className}</td>
                    <td className={styles.homeroomText}>{cls.homeroomTeacher}</td>
                    <td className={styles.studentCountText}>{cls.studentCount}</td>
                    <td className={styles.academicYearText}>{cls.academicYear}</td>
                    <td>
                      <div className={styles.actionButtonsCell}>
                        <button
                          type="button"
                          onClick={() => openEditModal(cls)}
                          className={styles.editPillBtn}
                          aria-label={`Edit kelas ${cls.className}`}
                          title="Edit"
                          style={{ color: '#0284C7', background: 'transparent', padding: '6px' }}
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                            <path d="m15 5 4 4" />
                          </svg>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteClass(cls.id)}
                          className={styles.deletePillBtn}
                          aria-label={`Hapus kelas ${cls.className}`}
                          title="Hapus"
                          style={{ color: '#DC2626', background: 'transparent', padding: '6px' }}
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M3 6h18" />
                            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                            <line x1="10" y1="11" x2="10" y2="17" />
                            <line x1="14" y1="11" x2="14" y2="17" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer Data Count */}
          <div className={styles.tableFooter}>
            <span>{filteredClasses.length} data ditampilkan</span>
          </div>
        </section>

        {/* ===== MODAL TAMBAH / EDIT KELAS ===== */}
        {isModalOpen && (
          <div
            onClick={closeModal}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 50,
              padding: '16px',
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '14px',
                width: '100%',
                maxWidth: '440px',
                padding: '24px',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.15)',
              }}
            >
              <h3 style={{ margin: '0 0 16px', fontSize: '18px', fontWeight: 700, color: '#0F172A' }}>
                {editingId !== null ? 'Edit Data Kelas' : 'Tambah Kelas Baru'}
              </h3>

              <form onSubmit={handleSaveClass} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px', color: '#334155' }}>
                    Nama Kelas
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: VII C"
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #CBD5E1',
                      fontSize: '14px',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px', color: '#334155' }}>
                    Wali Kelas
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Andi Wijaya, S.Pd"
                    value={homeroomTeacher}
                    onChange={(e) => setHomeroomTeacher(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #CBD5E1',
                      fontSize: '14px',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px', color: '#334155' }}>
                    Jumlah Siswa
                  </label>
                  <input
                    type="number"
                    min={0}
                    placeholder="Contoh: 30"
                    value={studentCount}
                    onChange={(e) => setStudentCount(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #CBD5E1',
                      fontSize: '14px',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px', color: '#334155' }}>
                    Tahun Ajaran
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: 2025/2026"
                    value={academicYear}
                    onChange={(e) => setAcademicYear(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #CBD5E1',
                      fontSize: '14px',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                {formError && (
                  <p style={{ margin: 0, fontSize: '13px', color: '#DC2626', fontWeight: 500 }}>
                    {formError}
                  </p>
                )}

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
                  <button
                    type="button"
                    onClick={closeModal}
                    style={{
                      padding: '9px 16px',
                      borderRadius: '8px',
                      border: '1px solid #CBD5E1',
                      backgroundColor: '#FFFFFF',
                      color: '#334155',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className={styles.primaryBtn}
                    style={{ cursor: 'pointer' }}
                  >
                    Simpan
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}