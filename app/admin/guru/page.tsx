'use client';

import { useState, useEffect } from 'react';
import styles from './guru.module.css';

interface TeacherItem {
  id: number;
  nip: string;
  fullName: string;
  subject: string;
  phone: string;
  status: 'Aktif' | 'Cuti';
}

const STORAGE_KEY = 'elearning_guru_data';

const initialTeachers: TeacherItem[] = [
  {
    id: 1,
    nip: '198501012010011001',
    fullName: 'Budi Santoso, S.Pd',
    subject: 'Matematika',
    phone: '081234567801',
    status: 'Aktif',
  },
  {
    id: 2,
    nip: '198703152011012002',
    fullName: 'Siti Aminah, S.Pd',
    subject: 'Bahasa Indonesia',
    phone: '081234567802',
    status: 'Aktif',
  },
  {
    id: 3,
    nip: '199001202015011003',
    fullName: 'Rudi Hartono, M.Pd',
    subject: 'Ilmu Pengetahuan Alam',
    phone: '081234567803',
    status: 'Aktif',
  },
  {
    id: 4,
    nip: '199205102018012004',
    fullName: 'Dewi Lestari, S.Pd',
    subject: 'Bahasa Inggris',
    phone: '081234567804',
    status: 'Cuti',
  },
];

export default function ManagementGuruAdminPage() {
  const [teachers, setTeachers] = useState<TeacherItem[]>(initialTeachers);
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    nip: '',
    fullName: '',
    subject: '',
    phone: '',
    status: 'Aktif' as 'Aktif' | 'Cuti',
  });

  // Load data dari localStorage saat halaman pertama kali dibuka
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setTeachers(parsed);
        }
      } catch (e) {
        console.error('Gagal membaca data localStorage:', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Simpan setiap perubahan data ke localStorage agar tidak hilang saat refresh
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(teachers));
    }
  }, [teachers, isLoaded]);

  const filteredTeachers = teachers.filter(
    (teacher) =>
      teacher.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.nip.includes(searchQuery) ||
      teacher.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.phone.includes(searchQuery)
  );

  // Buka Modal Tambah
  const openAddModal = () => {
    setEditingId(null);
    setFormData({
      nip: '',
      fullName: '',
      subject: '',
      phone: '',
      status: 'Aktif',
    });
    setIsModalOpen(true);
  };

  // Buka Modal Edit
  const openEditModal = (teacher: TeacherItem) => {
    setEditingId(teacher.id);
    setFormData({
      nip: teacher.nip,
      fullName: teacher.fullName,
      subject: teacher.subject,
      phone: teacher.phone,
      status: teacher.status,
    });
    setIsModalOpen(true);
  };

  // Simpan data (Tambah / Edit)
  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId !== null) {
      setTeachers((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...item, ...formData } : item
        )
      );
    } else {
      const newTeacher: TeacherItem = {
        id: Date.now(),
        ...formData,
      };
      setTeachers((prev) => [...prev, newTeacher]);
    }

    setIsModalOpen(false);
  };

  // Hapus data
  const handleDelete = (id: number, name: string) => {
    const confirmed = window.confirm(`Yakin ingin menghapus data guru "${name}"?`);
    if (confirmed) {
      setTeachers((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleExportCSV = () => {
    const headers = ['NO', 'NIP', 'NAMA LENGKAP', 'MATA PELAJARAN', 'NO. TELEPON', 'STATUS'];
    const rows = filteredTeachers.map((t, index) =>
      [
        index + 1,
        `"${t.nip}"`,
        `"${t.fullName}"`,
        `"${t.subject}"`,
        `"${t.phone}"`,
        `"${t.status}"`,
      ].join(',')
    );

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'Data_Guru_Admin.csv');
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

            <a href="/admin/kelas" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <span>Management Kelas</span>
            </a>

            <a href="/admin/guru" className={`${styles.navItem} ${styles.navItemActive}`}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
              <span>Management Guru</span>
            </a>

            <a href="/admin/mapel" className={styles.navItem}>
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

            <a href="/admin/kepsek" className={styles.navItem}>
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
          <h2 className={styles.pageTitle}>Management Guru</h2>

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
          <h1 className={styles.bannerTitle}>Management Guru</h1>

          <div className={styles.actionButtons}>
            <button onClick={openAddModal} className={styles.primaryBtn}>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              <span>Tambah Guru</span>
            </button>

            <button className={styles.secondaryBtn}>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              <span>Import CSV</span>
            </button>

            <button onClick={handleExportCSV} className={styles.secondaryBtn}>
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
                  <th style={{ textAlign: 'center' }}>NO</th>
                  <th>NIP</th>
                  <th>
                    NAMA
                    <br />
                    LENGKAP
                  </th>
                  <th>
                    MATA
                    <br />
                    PELAJARAN
                  </th>
                  <th>NO. TELEPON</th>
                  <th>STATUS</th>
                  <th style={{ textAlign: 'center' }}>AKSI</th>
                </tr>
              </thead>
              <tbody>
                {filteredTeachers.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', color: '#94a3b8', padding: '2rem' }}>
                      Data tidak ditemukan.
                    </td>
                  </tr>
                ) : (
                  filteredTeachers.map((teacher, index) => (
                    <tr
                      key={teacher.id}
                      className={
                        index === filteredTeachers.length - 1 ? styles.rowHighlight : ''
                      }
                    >
                      <td className={styles.noText}>{index + 1}</td>
                      <td className={styles.nipText}>{teacher.nip}</td>
                      <td className={styles.teacherName}>{teacher.fullName}</td>
                      <td className={styles.subjectText}>{teacher.subject}</td>
                      <td className={styles.phoneText}>{teacher.phone}</td>
                      <td>
                        <span
                          className={
                            teacher.status === 'Aktif'
                              ? styles.statusAktif
                              : styles.statusCuti
                          }
                        >
                          {teacher.status}
                        </span>
                      </td>
                      <td>
                        <div className={styles.actionIcons}>
                          {/* Ikon Edit (Pensil Biru) */}
                          <button
                            onClick={() => openEditModal(teacher)}
                            className={styles.editIconBtn}
                            title="Edit Guru"
                          >
                            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                          </button>

                          {/* Ikon Hapus (Tempat Sampah Merah) */}
                          <button
                            onClick={() => handleDelete(teacher.id, teacher.fullName)}
                            className={styles.deleteIconBtn}
                            title="Hapus Guru"
                          >
                            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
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

          {/* Footer Data Count */}
          <div className={styles.tableFooter}>
            <span>{filteredTeachers.length} data ditampilkan</span>
          </div>
        </section>
      </main>

      {/* ===== MODAL TAMBAH / EDIT GURU ===== */}
      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalCard}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>
                {editingId !== null ? 'Edit Data Guru' : 'Tambah Guru Baru'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className={styles.closeBtn}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveForm}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>NIP</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: 198501012010011001"
                  className={styles.formInput}
                  value={formData.nip}
                  onChange={(e) => setFormData({ ...formData, nip: e.target.value })}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Nama Lengkap</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Budi Santoso, S.Pd"
                  className={styles.formInput}
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Mata Pelajaran</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Matematika"
                  className={styles.formInput}
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>No. Telepon</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: 081234567801"
                  className={styles.formInput}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Status</label>
                <select
                  className={styles.formSelect}
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value as 'Aktif' | 'Cuti',
                    })
                  }
                >
                  <option value="Aktif">Aktif</option>
                  <option value="Cuti">Cuti</option>
                </select>
              </div>

              <div className={styles.modalFooter}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className={styles.cancelBtn}
                >
                  Batal
                </button>
                <button type="submit" className={styles.saveBtn}>
                  {editingId !== null ? 'Simpan Perubahan' : 'Simpan Data'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}