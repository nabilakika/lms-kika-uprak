'use client';

import Link from 'next/link';
import { FormEvent, useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import styles from './siswa-kelas.module.css';

interface StudentItem {
  id: number;
  name: string;
  nisn: string;
  initials?: string;
  class: string;
  
  gender: 'L' | 'P';
  parentContact: string;
  status: 'Aktif' | 'Nonaktif';
}

const STORAGE_KEY = 'guru_siswa_kelas_v1';

const initialStudents: StudentItem[] = [
  {
    id: 1,
    name: 'Ahmad Fauzi',
    nisn: '0087431208',
    initials: 'AF',
    class: 'X-MIPA 1',
    gender: 'L',
    parentContact: '0812-3456-7890',
    status: 'Aktif',
  },
  {
    id: 2,
    name: 'Nadia Pratiwi',
    nisn: '0087431208',
    initials: 'NP',
    class: 'X-MIPA 1',
    gender: 'P',
    parentContact: '0890-8765-4321',
    status: 'Aktif',
  },
  {
    id: 3,
    name: 'Siti Aisyah',
    nisn: '0087431207',
    initials: 'SA',
    class: 'XI-MIPA 3',
    gender: 'P',
    parentContact: '0821-4455-6677',
    status: 'Aktif',
  },
  {
    id: 4,
    name: 'Kevin Pratama',
    nisn: '0087431206',
    initials: 'KP',
    class: 'X-MIPA 1',
    gender: 'L',
    parentContact: '0819-0918-2736',
    status: 'Aktif',
  },
];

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

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}

export default function SiswaDanKelasGuruPage() {
  const router = useRouter();
  const pathname = usePathname();

  const [students, setStudents] = useState<StudentItem[]>(initialStudents);
  const [isHydrated, setIsHydrated] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // State Modal Tambah / Edit Siswa
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [nisn, setNisn] = useState('');
  const [studentClass, setStudentClass] = useState('X-MIPA 1');
  const [gender, setGender] = useState<'L' | 'P'>('L');
  const [parentContact, setParentContact] = useState('');
  const [status, setStatus] = useState<'Aktif' | 'Nonaktif'>('Aktif');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const normalized = parsed.map((item: StudentItem) => ({
            ...item,
            initials: item.initials || getInitials(item.name),
          }));
          setStudents(normalized);
        }
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialStudents));
      }
    } catch (err) {
      console.error('Gagal memuat data siswa dari localStorage:', err);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch (err) {
      console.error('Gagal menyimpan data siswa ke localStorage:', err);
    }
  }, [students, isHydrated]);

  const handleLogout = () => {
    router.push('/login');
  };

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.nisn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.class.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.parentContact.includes(searchQuery)
  );

  const openAddModal = () => {
    setEditingId(null);
    setName('');
    setNisn('');
    setStudentClass('X-MIPA 1');
    setGender('L');
    setParentContact('');
    setStatus('Aktif');
    setFormError('');
    setIsModalOpen(true);
  };

  const openEditModal = (student: StudentItem) => {
    setEditingId(student.id);
    setName(student.name);
    setNisn(student.nisn);
    setStudentClass(student.class);
    setGender(student.gender);
    setParentContact(student.parentContact);
    setStatus(student.status);
    setFormError('');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormError('');
  };

  const handleSaveStudent = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedNisn = nisn.trim();
    const trimmedClass = studentClass.trim();
    const trimmedContact = parentContact.trim();

    if (!trimmedName || !trimmedNisn || !trimmedClass || !trimmedContact) {
      setFormError('Nama, NISN, kelas, dan kontak wali/ortu wajib diisi.');
      return;
    }

    const updatedInitials = getInitials(trimmedName);

    if (editingId !== null) {
      setStudents((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                name: trimmedName,
                nisn: trimmedNisn,
                class: trimmedClass,
                gender,
                parentContact: trimmedContact,
                status,
                initials: updatedInitials,
              }
            : item
        )
      );
    } else {
      const nextId =
        students.length > 0 ? Math.max(...students.map((item) => item.id)) + 1 : 1;

      const newStudent: StudentItem = {
        id: nextId,
        name: trimmedName,
        nisn: trimmedNisn,
        initials: updatedInitials,
        class: trimmedClass,
        gender,
        parentContact: trimmedContact,
        status,
      };

      setStudents((prev) => [...prev, newStudent]);
    }

    closeModal();
  };

  const handleDeleteStudent = (student: StudentItem) => {
    const confirmed = window.confirm(`Hapus data siswa "${student.name}"?`);
    if (!confirmed) return;
    setStudents((prev) => prev.filter((item) => item.id !== student.id));
  };

  const handleExportCSV = () => {
    const headers = ['NO', 'NAMA', 'NISN', 'KELAS', 'GENDER', 'KONTAK WALI / ORTU', 'STATUS KEAKTIFAN'];
    const rows = filteredStudents.map((s, index) =>
      [
        index + 1,
        `"${s.name}"`,
        `"${s.nisn}"`,
        `"${s.class}"`,
        `"${s.gender}"`,
        `"${s.parentContact}"`,
        `"${s.status}"`,
      ].join(',')
    );

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'Data_Siswa_dan_Kelas.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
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
          <h2 className={styles.pageTitle}>Siswa dan Kelas</h2>
          <div className={styles.userInfo}>
            <span className={styles.userName}>Bu Kika</span>
            <div className={styles.userAvatar}>
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Banner Header */}
        <section
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            padding: '24px 28px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            boxShadow: '0 1px 3px rgba(15, 23, 42, 0.05)',
          }}
        >
          <div>
            <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 800, color: '#0F172A', lineHeight: 1.2 }}>
              Management Siswa dan Kelas
            </h1>
            <p style={{ margin: '6px 0 0', fontSize: '14px', color: '#64748B' }}>
              Kelola profil siswa, status keaktifan, dan catatan akademik secara mandiri.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={openAddModal}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#00B0FF',
                color: '#0F172A',
                fontWeight: 700,
                fontSize: '14px',
                padding: '11px 18px',
                borderRadius: '10px',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              <span>Tambah Siswa Baru</span>
            </button>

            <button
              type="button"
              onClick={() => alert('Fitur Import CSV segera tersedia.')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#BAE6FD',
                color: '#0F172A',
                fontWeight: 700,
                fontSize: '14px',
                padding: '11px 18px',
                borderRadius: '10px',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              <span>Import CSV</span>
            </button>

            <button
              type="button"
              onClick={handleExportCSV}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#BAE6FD',
                color: '#0F172A',
                fontWeight: 700,
                fontSize: '14px',
                padding: '11px 18px',
                borderRadius: '10px',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Export Data</span>
            </button>
          </div>
        </section>

        {/* Section: Manajemen Siswa */}
        <section className={styles.managementSection}>
          <div className={styles.tableCard}>
            {/* Search Bar */}
            <div className={styles.searchWrapper}>
              <svg className={styles.searchIcon} width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Cari siswa, NISN, atau kelas..."
                className={styles.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Table */}
            <div className={styles.tableResponsive}>
              <table className={styles.studentTable}>
                <thead>
                  <tr>
                    <th></th>
                    <th>PROFIL &amp; NISN</th>
                    <th>KELAS</th>
                    <th>GENDER</th>
                    <th>KONTAK WALI / ORTU</th>
                    <th>STATUS KEAKTIFAN</th>
                    <th></th>
                    <th>AKSI</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => {
                    const isActiveStatus = student.status === 'Aktif';
                    return (
                      <tr key={student.id}>
                        <td></td>

                        {/* PROFIL & NISN */}
                        <td>
                          <div className={styles.studentProfileCell}>
                            <div className={styles.initialsAvatar}>
                              {student.initials || getInitials(student.name)}
                            </div>
                            <div className={styles.studentInfo}>
                              <span className={styles.studentName}>{student.name}</span>
                              <span className={styles.studentId}>NISN: {student.nisn}</span>
                            </div>
                          </div>
                        </td>

                        {/* KELAS */}
                        <td>
                          <span
                            className={styles.classPill}
                            style={{
                              backgroundColor: '#E0F2FE',
                              color: '#0284C7',
                              fontWeight: 600,
                            }}
                          >
                            {student.class}
                          </span>
                        </td>

                        {/* GENDER */}
                        <td style={{ color: '#475569', fontWeight: 500 }}>{student.gender}</td>

                        {/* KONTAK WALI / ORTU */}
                        <td>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#475569' }}>
                            <svg
                              width="15"
                              height="15"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="#64748B"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                            </svg>
                            <span>{student.parentContact}</span>
                          </div>
                        </td>

                        {/* STATUS KEAKTIFAN */}
                        <td>
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              padding: '5px 12px',
                              borderRadius: '9999px',
                              backgroundColor: isActiveStatus ? '#E0F2FE' : '#F1F5F9',
                              color: isActiveStatus ? '#0284C7' : '#64748B',
                              fontSize: '13px',
                              fontWeight: 600,
                            }}
                          >
                            <span
                              style={{
                                width: '7px',
                                height: '7px',
                                borderRadius: '50%',
                                backgroundColor: isActiveStatus ? '#0EA5E9' : '#94A3B8',
                                display: 'inline-block',
                              }}
                            />
                            {student.status}
                          </span>
                        </td>

                        <td></td>

                        {/* AKSI */}
                        <td>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
                            <button
                              type="button"
                              onClick={() => openEditModal(student)}
                              aria-label={`Edit ${student.name}`}
                              title="Edit"
                              style={{
                                background: 'transparent',
                                border: 'none',
                                color: '#0284C7',
                                cursor: 'pointer',
                                padding: '4px',
                                display: 'inline-flex',
                                alignItems: 'center',
                              }}
                            >
                              <svg
                                width="17"
                                height="17"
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
                              onClick={() => handleDeleteStudent(student)}
                              aria-label={`Hapus ${student.name}`}
                              title="Hapus"
                              style={{
                                background: 'transparent',
                                border: 'none',
                                color: '#DC2626',
                                cursor: 'pointer',
                                padding: '4px',
                                display: 'inline-flex',
                                alignItems: 'center',
                              }}
                            >
                              <svg
                                width="17"
                                height="17"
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
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className={styles.paginationRow}>
              <span className={styles.paginationInfo}>
                Menampilkan <strong>{filteredStudents.length}</strong> dari <strong>72</strong> siswa
              </span>
              <div className={styles.paginationControls}>
                <button
                  type="button"
                  className={styles.pageArrow}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label="Halaman sebelumnya"
                >
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                {[1, 2, 3].map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setCurrentPage(pageNum)}
                    className={`${styles.pageNumber} ${currentPage === pageNum ? styles.activePage : ''}`}
                  >
                    {pageNum}
                  </button>
                ))}
                <span className={styles.pageEllipsis}>...</span>
                <button
                  type="button"
                  onClick={() => setCurrentPage(12)}
                  className={`${styles.pageNumber} ${currentPage === 12 ? styles.activePage : ''}`}
                >
                  12
                </button>
                <button
                  type="button"
                  className={styles.pageArrow}
                  onClick={() => setCurrentPage((p) => Math.min(12, p + 1))}
                  aria-label="Halaman berikutnya"
                >
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ===== MODAL TAMBAH / EDIT SISWA ===== */}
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
                {editingId !== null ? 'Edit Data Siswa' : 'Tambah Siswa Baru'}
              </h3>

              <form onSubmit={handleSaveStudent} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '4px', color: '#334155' }}>
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Rina Wijaya"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '8px',
                      border: '1px solid #CBD5E1',
                      fontSize: '14px',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '4px', color: '#334155' }}>
                    NISN
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: 0087431299"
                    value={nisn}
                    onChange={(e) => setNisn(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '8px',
                      border: '1px solid #CBD5E1',
                      fontSize: '14px',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '4px', color: '#334155' }}>
                      Kelas
                    </label>
                    <input
                      type="text"
                      placeholder="X-MIPA 1"
                      value={studentClass}
                      onChange={(e) => setStudentClass(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '9px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '14px',
                        boxSizing: 'border-box',
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '4px', color: '#334155' }}>
                      Gender
                    </label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value as 'L' | 'P')}
                      style={{
                        width: '100%',
                        padding: '9px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '14px',
                        backgroundColor: '#FFFFFF',
                        boxSizing: 'border-box',
                      }}
                    >
                      <option value="L">L</option>
                      <option value="P">P</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '4px', color: '#334155' }}>
                    Kontak Wali / Ortu
                  </label>
                  <input
                    type="text"
                    placeholder="0812-3456-7890"
                    value={parentContact}
                    onChange={(e) => setParentContact(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '8px',
                      border: '1px solid #CBD5E1',
                      fontSize: '14px',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '4px', color: '#334155' }}>
                    Status Keaktifan
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as 'Aktif' | 'Nonaktif')}
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '8px',
                      border: '1px solid #CBD5E1',
                      fontSize: '14px',
                      backgroundColor: '#FFFFFF',
                      boxSizing: 'border-box',
                    }}
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Nonaktif">Nonaktif</option>
                  </select>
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
                    style={{
                      padding: '9px 18px',
                      borderRadius: '8px',
                      border: 'none',
                      backgroundColor: '#00B0FF',
                      color: '#0F172A',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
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