'use client';

import { FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './siswa.module.css';

interface StudentItem {
  id: string;
  name: string;
  nisn: string;
  className: string;
  gender: 'L' | 'P';
  guardianContact: string;
  status: 'Aktif' | 'Nonaktif';
}

const STORAGE_KEY = 'lms_kika_admin_students_v1';

const initialStudents: StudentItem[] = [
  {
    id: '1',
    name: 'Ahmad Fauzi',
    nisn: '0087431208',
    className: 'X-MIPA 1',
    gender: 'L',
    guardianContact: '0812-3456-7890',
    status: 'Aktif',
  },
  {
    id: '2',
    name: 'Nadia Pratiwi',
    nisn: '0087431208',
    className: 'X-MIPA 1',
    gender: 'P',
    guardianContact: '0890-8765-4321',
    status: 'Aktif',
  },
  {
    id: '3',
    name: 'Siti Aisyah',
    nisn: '0087431207',
    className: 'XI-MIPA 3',
    gender: 'P',
    guardianContact: '0821-4455-6677',
    status: 'Aktif',
  },
  {
    id: '4',
    name: 'Kevin Pratama',
    nisn: '0087431206',
    className: 'X-MIPA 1',
    gender: 'L',
    guardianContact: '0819-0918-2736',
    status: 'Aktif',
  },
];

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function ManagementSiswaAdminPage() {
  const router = useRouter();

  const [students, setStudents] = useState<StudentItem[]>(initialStudents);
  const [isHydrated, setIsHydrated] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState('Semua Kelas');

  // Muat data tersimpan dari localStorage saat pertama kali dibuka di browser
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setStudents(parsed);
        }
      }
    } catch (err) {
      console.error('Gagal memuat data siswa dari localStorage:', err);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Simpan setiap perubahan data siswa ke localStorage setelah hidrasi selesai
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch (err) {
      console.error('Gagal menyimpan data siswa ke localStorage:', err);
    }
  }, [students, isHydrated]);

  // State untuk Modal Tambah Siswa
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [formError, setFormError] = useState('');
  const [newName, setNewName] = useState('');
  const [newNisn, setNewNisn] = useState('');
  const [newClassName, setNewClassName] = useState('X-MIPA 1');
  const [newGender, setNewGender] = useState<'L' | 'P'>('L');
  const [newGuardianContact, setNewGuardianContact] = useState('');
  const [newStatus, setNewStatus] = useState<'Aktif' | 'Nonaktif'>('Aktif');

  // State untuk Modal Edit Siswa
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [editFormError, setEditFormError] = useState('');
  const [editName, setEditName] = useState('');
  const [editNisn, setEditNisn] = useState('');
  const [editClassName, setEditClassName] = useState('');
  const [editGender, setEditGender] = useState<'L' | 'P'>('L');
  const [editGuardianContact, setEditGuardianContact] = useState('');
  const [editStatus, setEditStatus] = useState<'Aktif' | 'Nonaktif'>('Aktif');

  const classOptions = Array.from(
    new Set(['X-MIPA 1', 'XI-MIPA 3', ...students.map((s) => s.className)])
  );

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.nisn.includes(searchQuery) ||
      student.className.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesClass =
      selectedClass === 'Semua Kelas' || student.className === selectedClass;

    return matchesSearch && matchesClass;
  });

  const resetAddForm = () => {
    setNewName('');
    setNewNisn('');
    setNewClassName('X-MIPA 1');
    setNewGender('L');
    setNewGuardianContact('');
    setNewStatus('Aktif');
    setFormError('');
  };

  const handleOpenAddModal = () => {
    resetAddForm();
    setIsAddModalOpen(true);
  };

  const handleCloseAddModal = () => {
    setIsAddModalOpen(false);
    setFormError('');
  };

  const handleAddStudentSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError('');

    if (!newName.trim()) {
      setFormError('Nama lengkap siswa wajib diisi.');
      return;
    }

    if (!newNisn.trim()) {
      setFormError('NISN wajib diisi.');
      return;
    }

    if (!newClassName.trim()) {
      setFormError('Kelas wajib diisi.');
      return;
    }

    if (!newGuardianContact.trim()) {
      setFormError('Kontak wali / orang tua wajib diisi.');
      return;
    }

    const newStudent: StudentItem = {
      id: Date.now().toString(),
      name: newName.trim(),
      nisn: newNisn.trim(),
      className: newClassName.trim(),
      gender: newGender,
      guardianContact: newGuardianContact.trim(),
      status: newStatus,
    };

    setStudents((prev) => [newStudent, ...prev]);
    handleCloseAddModal();
  };

  const handleOpenEditModal = (student: StudentItem) => {
    setEditingStudentId(student.id);
    setEditName(student.name);
    setEditNisn(student.nisn);
    setEditClassName(student.className);
    setEditGender(student.gender);
    setEditGuardianContact(student.guardianContact);
    setEditStatus(student.status);
    setEditFormError('');
  };

  const handleCloseEditModal = () => {
    setEditingStudentId(null);
    setEditFormError('');
  };

  const handleUpdateStudentSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEditFormError('');

    if (!editingStudentId) return;

    if (!editName.trim()) {
      setEditFormError('Nama lengkap siswa wajib diisi.');
      return;
    }

    if (!editNisn.trim()) {
      setEditFormError('NISN wajib diisi.');
      return;
    }

    if (!editClassName.trim()) {
      setEditFormError('Kelas wajib diisi.');
      return;
    }

    if (!editGuardianContact.trim()) {
      setEditFormError('Kontak wali / orang tua wajib diisi.');
      return;
    }

    setStudents((prev) =>
      prev.map((item) =>
        item.id === editingStudentId
          ? {
              ...item,
              name: editName.trim(),
              nisn: editNisn.trim(),
              className: editClassName.trim(),
              gender: editGender,
              guardianContact: editGuardianContact.trim(),
              status: editStatus,
            }
          : item
      )
    );

    handleCloseEditModal();
  };

  const handleDeleteStudent = (id: string) => {
    setStudents((prev) => prev.filter((item) => item.id !== id));
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  const handleExportCSV = () => {
    const headers = [
      'Nama Siswa',
      'NISN',
      'Kelas',
      'Gender',
      'Kontak Wali/Ortu',
      'Status',
    ];
    const rows = filteredStudents.map((s) =>
      [
        `"${s.name}"`,
        `"${s.nisn}"`,
        `"${s.className}"`,
        `"${s.gender}"`,
        `"${s.guardianContact}"`,
        `"${s.status}"`,
      ].join(',')
    );
    const csvContent =
      'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'Data_Siswa_Admin.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={styles.pageWrapper}>
      {/* ===== SIDEBAR ===== */}
      <aside className={styles.sidebar}>
        <div>
          <div className={styles.logoWrapper}>
            <svg className={styles.logoIcon} viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="20" fill="#EAB308" />
              <circle cx="20" cy="20" r="15" fill="#15803D" />
              <path d="M12 16L20 12L28 16L20 20L12 16Z" fill="#FFFFFF" />
              <path
                d="M15 20.5V25.5L20 27.5L25 25.5V20.5L20 22.5L15 20.5Z"
                fill="#FFFFFF"
              />
            </svg>
            <div>
              <h1 className={styles.logoTitle}>E – Learning</h1>
              <p className={styles.logoSubtitle}>Admin</p>
            </div>
          </div>

          <nav className={styles.nav}>
            <Link href="/admin" className={styles.navItem}>
              <svg
                width="20"
                height="20"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              <span>Beranda</span>
            </Link>

            <Link
              href="/admin/siswa"
              className={`${styles.navItem} ${styles.navItemActive}`}
            >
              <svg
                width="20"
                height="20"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span>Management Siswa</span>
            </Link>

            <Link href="/admin/kelas" className={styles.navItem}>
              <svg
                width="20"
                height="20"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
              <span>Management Kelas</span>
            </Link>

            <Link href="/admin/guru" className={styles.navItem}>
              <svg
                width="20"
                height="20"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 14l9-5-9-5-9 5 9 5z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                />
              </svg>
              <span>Management Guru</span>
            </Link>

            <Link href="/admin/mapel" className={styles.navItem}>
              <svg
                width="20"
                height="20"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <span>Management Mapel</span>
            </Link>

            <Link href="/admin/kurikulum" className={styles.navItem}>
              <svg
                width="20"
                height="20"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
              <span>Management Kurikulum</span>
            </Link>

            <Link href="/admin/kepsek" className={styles.navItem}>
              <svg
                width="20"
                height="20"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <span>Management Kepsek</span>
            </Link>
          </nav>
        </div>

        <button type="button" className={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className={styles.mainContent}>
        <div className={styles.topBar}>
          <h2 className={styles.pageTitle}>Management Siswa</h2>

          <div className={styles.userInfo}>
            <span className={styles.userName}>Admin</span>
            <div className={styles.userAvatar}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className={styles.headerBanner}>
          <div>
            <h1 className={styles.bannerTitle}>Management Siswa</h1>
            <p className={styles.bannerSubtitle}>
              Kelola profil siswa, status keaktifan, dan catatan akademik secara mandiri.
            </p>
          </div>

          <div className={styles.actionButtons}>
            <button
              type="button"
              onClick={handleOpenAddModal}
              className={styles.primaryBtn}
            >
              <svg
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span>Tambah Siswa Baru</span>
            </button>

            <button type="button" className={styles.secondaryBtn}>
              <svg
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                />
              </svg>
              <span>Import CSV</span>
            </button>

            <button
              type="button"
              onClick={handleExportCSV}
              className={styles.secondaryBtn}
            >
              <svg
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              <span>Export Data</span>
            </button>
          </div>
        </div>

        <div className={styles.filterBarCard}>
          <div className={styles.searchWrapper}>
            <svg
              className={styles.searchIcon}
              width="16"
              height="16"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Cari nama siswa, NISN, atau kelas..."
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <select
            className={styles.classSelect}
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            <option value="Semua Kelas">Semua Kelas</option>
            {classOptions.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        <section className={styles.tableCard}>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th style={{ width: '40px' }}></th>
                  <th>PROFIL &amp; NISN</th>
                  <th>KELAS</th>
                  <th className={styles.centerHeader}>GENDER</th>
                  <th>KONTAK WALI / ORTU</th>
                  <th>STATUS KEAKTIFAN</th>
                  <th className={styles.centerHeader}>AKSI</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={7} className={styles.emptyStateCell}>
                      Tidak ada data siswa yang sesuai.
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td></td>
                      <td>
                        <div className={styles.profileCell}>
                          <div
                            className={styles.studentInitials}
                            aria-hidden="true"
                          >
                            {getInitials(student.name)}
                          </div>
                          <div>
                            <h4 className={styles.studentName}>{student.name}</h4>
                            <p className={styles.studentNisn}>
                              NISN: {student.nisn}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td>
                        <span className={styles.classPill}>
                          {student.className}
                        </span>
                      </td>

                      <td className={`${styles.centerCell} ${styles.genderText}`}>
                        {student.gender}
                      </td>

                      <td>
                        <div className={styles.contactCell}>
                          <svg
                            className={styles.phoneIcon}
                            width="14"
                            height="14"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                            />
                          </svg>
                          <span>{student.guardianContact}</span>
                        </div>
                      </td>

                      <td>
                        <span
                          className={
                            student.status === 'Aktif'
                              ? styles.statusActive
                              : styles.statusInactive
                          }
                        >
                          <span
                            className={
                              student.status === 'Aktif'
                                ? styles.statusDot
                                : styles.statusDotInactive
                            }
                          ></span>
                          <span>{student.status}</span>
                        </span>
                      </td>

                      <td>
                        <div className={styles.actionIcons}>
                          <button
                            type="button"
                            onClick={() => handleOpenEditModal(student)}
                            className={styles.editBtn}
                            title="Edit Siswa"
                          >
                            <svg
                              width="16"
                              height="16"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                              />
                            </svg>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteStudent(student.id)}
                            className={styles.deleteBtn}
                            title="Hapus Siswa"
                          >
                            <svg
                              width="16"
                              height="16"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className={styles.tableFooter}>
            <span>
              Menampilkan <strong>{filteredStudents.length}</strong> dari{' '}
              <strong>{students.length}</strong> siswa
            </span>

            <div className={styles.pagination}>
              <button type="button" className={styles.pageNavBtn}>
                &lt;
              </button>
              <button
                type="button"
                className={`${styles.pageBtn} ${styles.pageBtnActive}`}
              >
                1
              </button>
              <button type="button" className={styles.pageBtn}>
                2
              </button>
              <button type="button" className={styles.pageBtn}>
                3
              </button>
              <span className={styles.pageEllipsis}>...</span>
              <button type="button" className={styles.pageBtn}>
                12
              </button>
              <button type="button" className={styles.pageNavBtn}>
                &gt;
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* ===== MODAL TAMBAH SISWA BARU ===== */}
      {isAddModalOpen && (
        <div
          className={styles.modalOverlay}
          onClick={handleCloseAddModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-add-student-title"
        >
          <div
            className={styles.modalCard}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <h3 id="modal-add-student-title" className={styles.modalTitle}>
                Tambah Siswa Baru
              </h3>
              <button
                type="button"
                className={styles.modalCloseBtn}
                onClick={handleCloseAddModal}
                aria-label="Tutup modal"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddStudentSubmit} className={styles.modalForm}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="student-name">
                  Nama Lengkap Siswa *
                </label>
                <input
                  id="student-name"
                  type="text"
                  className={styles.formInput}
                  placeholder="Contoh: Budi Santoso"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                />
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel} htmlFor="student-nisn">
                    NISN *
                  </label>
                  <input
                    id="student-nisn"
                    type="text"
                    className={styles.formInput}
                    placeholder="Contoh: 0087431299"
                    value={newNisn}
                    onChange={(e) => setNewNisn(e.target.value)}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel} htmlFor="student-class">
                    Kelas *
                  </label>
                  <input
                    id="student-class"
                    type="text"
                    className={styles.formInput}
                    placeholder="Contoh: X-MIPA 1"
                    value={newClassName}
                    onChange={(e) => setNewClassName(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel} htmlFor="student-gender">
                    Gender *
                  </label>
                  <select
                    id="student-gender"
                    className={styles.formInput}
                    value={newGender}
                    onChange={(e) =>
                      setNewGender(e.target.value as 'L' | 'P')
                    }
                  >
                    <option value="L">L (Laki-laki)</option>
                    <option value="P">P (Perempuan)</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel} htmlFor="student-status">
                    Status Keaktifan *
                  </label>
                  <select
                    id="student-status"
                    className={styles.formInput}
                    value={newStatus}
                    onChange={(e) =>
                      setNewStatus(e.target.value as 'Aktif' | 'Nonaktif')
                    }
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Nonaktif">Nonaktif</option>
                  </select>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="student-contact">
                  Kontak Wali / Orang Tua *
                </label>
                <input
                  id="student-contact"
                  type="text"
                  className={styles.formInput}
                  placeholder="Contoh: 0812-3456-7890"
                  value={newGuardianContact}
                  onChange={(e) => setNewGuardianContact(e.target.value)}
                />
              </div>

              {formError && <p className={styles.formError}>{formError}</p>}

              <div className={styles.modalActions}>
                <button
                  type="button"
                  onClick={handleCloseAddModal}
                  className={styles.cancelBtn}
                >
                  Batal
                </button>
                <button type="submit" className={styles.primaryBtn}>
                  Simpan Siswa
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===== MODAL EDIT SISWA ===== */}
      {editingStudentId && (
        <div
          className={styles.modalOverlay}
          onClick={handleCloseEditModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-edit-student-title"
        >
          <div
            className={styles.modalCard}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <h3 id="modal-edit-student-title" className={styles.modalTitle}>
                Edit Data Siswa
              </h3>
              <button
                type="button"
                className={styles.modalCloseBtn}
                onClick={handleCloseEditModal}
                aria-label="Tutup modal"
              >
                ✕
              </button>
            </div>

            <form
              onSubmit={handleUpdateStudentSubmit}
              className={styles.modalForm}
            >
              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="edit-student-name">
                  Nama Lengkap Siswa *
                </label>
                <input
                  id="edit-student-name"
                  type="text"
                  className={styles.formInput}
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel} htmlFor="edit-student-nisn">
                    NISN *
                  </label>
                  <input
                    id="edit-student-nisn"
                    type="text"
                    className={styles.formInput}
                    value={editNisn}
                    onChange={(e) => setEditNisn(e.target.value)}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label
                    className={styles.formLabel}
                    htmlFor="edit-student-class"
                  >
                    Kelas *
                  </label>
                  <input
                    id="edit-student-class"
                    type="text"
                    className={styles.formInput}
                    value={editClassName}
                    onChange={(e) => setEditClassName(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label
                    className={styles.formLabel}
                    htmlFor="edit-student-gender"
                  >
                    Gender *
                  </label>
                  <select
                    id="edit-student-gender"
                    className={styles.formInput}
                    value={editGender}
                    onChange={(e) =>
                      setEditGender(e.target.value as 'L' | 'P')
                    }
                  >
                    <option value="L">L (Laki-laki)</option>
                    <option value="P">P (Perempuan)</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label
                    className={styles.formLabel}
                    htmlFor="edit-student-status"
                  >
                    Status Keaktifan *
                  </label>
                  <select
                    id="edit-student-status"
                    className={styles.formInput}
                    value={editStatus}
                    onChange={(e) =>
                      setEditStatus(e.target.value as 'Aktif' | 'Nonaktif')
                    }
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Nonaktif">Nonaktif</option>
                  </select>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label
                  className={styles.formLabel}
                  htmlFor="edit-student-contact"
                >
                  Kontak Wali / Orang Tua *
                </label>
                <input
                  id="edit-student-contact"
                  type="text"
                  className={styles.formInput}
                  value={editGuardianContact}
                  onChange={(e) => setEditGuardianContact(e.target.value)}
                />
              </div>

              {editFormError && (
                <p className={styles.formError}>{editFormError}</p>
              )}

              <div className={styles.modalActions}>
                <button
                  type="button"
                  onClick={handleCloseEditModal}
                  className={styles.cancelBtn}
                >
                  Batal
                </button>
                <button type="submit" className={styles.primaryBtn}>
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}