'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './penilaian.module.css';

interface StudentGrade {
  id: string;
  name: string;
  nis: string;
  avatar: string;
  tugas: number;
  kuis: number;
  ujian: number;
  status: 'DI ATAS RATA-RATA' | 'DI BAWAH RATA-RATA' | 'RATA-RATA';
}

const initialStudents: StudentGrade[] = [
  {
    id: '1',
    name: 'Andi Setiawan',
    nis: '231001',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120',
    tugas: 88,
    kuis: 92,
    ujian: 85,
    status: 'DI ATAS RATA-RATA',
  },
  {
    id: '2',
    name: 'Budi Raharjo',
    nis: '231002',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120',
    tugas: 65,
    kuis: 70,
    ujian: 62,
    status: 'DI BAWAH RATA-RATA',
  },
  {
    id: '3',
    name: 'Citra Lestari',
    nis: '231003',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
    tugas: 95,
    kuis: 94,
    ujian: 98,
    status: 'DI ATAS RATA-RATA',
  },
  {
    id: '4',
    name: 'Dedi Kurniawan',
    nis: '231004',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120',
    tugas: 78,
    kuis: 75,
    ujian: 80,
    status: 'RATA-RATA',
  },
];

export default function PenilaianGuruPage() {
  const router = useRouter();
  const [students, setStudents] = useState<StudentGrade[]>(initialStudents);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState('X IPA 1');
  const [selectedSubject, setSelectedSubject] = useState('Matematika');
  const [selectedPeriod, setSelectedPeriod] = useState('Semester Ganjil 2026/2027');

  // State Edit Modal
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<StudentGrade | null>(null);

  const handleLogout = () => {
    router.push('/login');
  };

  // Hitung Rata-Rata Otomatis
  const calculateAverage = (tugas: number, kuis: number, ujian: number) => {
    return ((tugas + kuis + ujian) / 3).toFixed(1);
  };

  // Tentukan Status Otomatis
  const determineStatus = (avg: number): 'DI ATAS RATA-RATA' | 'DI BAWAH RATA-RATA' | 'RATA-RATA' => {
    if (avg >= 85) return 'DI ATAS RATA-RATA';
    if (avg < 75) return 'DI BAWAH RATA-RATA';
    return 'RATA-RATA';
  };

  // Handler Buka Edit
  const handleEditClick = (student: StudentGrade) => {
    setEditingStudent({ ...student });
    setIsEditOpen(true);
  };

  // Handler Simpan Perubahan Nilai
  const handleSaveStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStudent) return;

    const avg = parseFloat(calculateAverage(editingStudent.tugas, editingStudent.kuis, editingStudent.ujian));
    const newStatus = determineStatus(avg);

    const updated = students.map((s) =>
      s.id === editingStudent.id ? { ...editingStudent, status: newStatus } : s
    );

    setStudents(updated);
    setIsEditOpen(false);
  };

  // Filter Data
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.nis.includes(searchQuery)
  );

  // Handler Fungsi Ekspor ke CSV
  const handleExportCSV = () => {
    const headers = ['Nama Siswa', 'NIS', 'Kelas', 'Mata Pelajaran', 'Nilai Tugas', 'Nilai Kuis', 'Nilai Ujian', 'Rata-rata', 'Status'];
    
    const rows = filteredStudents.map((s) => {
      const avg = calculateAverage(s.tugas, s.kuis, s.ujian);
      return [
        `"${s.name}"`,
        `"${s.nis}"`,
        `"${selectedClass}"`,
        `"${selectedSubject}"`,
        s.tugas,
        s.kuis,
        s.ujian,
        avg,
        `"${s.status}"`
      ].join(',');
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Penilaian_${selectedClass}_${selectedSubject}.csv`);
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
              <path d="M15 20.5V25.5L20 27.5L25 25.5V20.5L20 22.5L15 20.5Z" fill="#FFFFFF" />
            </svg>
            <div>
              <h1 className={styles.logoTitle}>E – Learning</h1>
              <p className={styles.logoSubtitle}>Guru</p>
            </div>
          </div>

          <nav className={styles.nav}>
            <Link href="/guru" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Dashboard</span>
            </Link>

            <Link href="/guru/siswa-dan-kelas" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
              <span>Siswa dan Kelas</span>
            </Link>

            <Link href="/guru/materi" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Materi</span>
            </Link>

            <Link href="/guru/tugas" className={styles.navItem}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <span>Tugas</span>
            </Link>

            <Link href="/guru/penilaian" className={`${styles.navItem} ${styles.navItemActive}`}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span>Penilaian</span>
            </Link>
          </nav>
        </div>

        <button className={styles.logoutBtn} onClick={handleLogout}>Logout</button>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className={styles.mainContent}>
        {/* Top Header */}
        <div className={styles.topBar}>
          <h2 className={styles.pageTitle}>Penilaian Siswa</h2>
          <div className={styles.userInfo}>
            <span className={styles.userName}>Bu Kika</span>
            <div className={styles.userAvatar}>
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Controls: Search & Export */}
        <div className={styles.controlHeader}>
          <div className={styles.searchWrapper}>
            <svg className={styles.searchIcon} width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Cari data siswa"
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <button className={styles.exportBtn} onClick={handleExportCSV}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>Ekspor sebagai CSV/Excel</span>
          </button>
        </div>

        {/* Filters dengan Input Ketik Manual */}
        <div className={styles.filterCard}>
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Kelas</label>
            <input
              type="text"
              className={styles.filterInput}
              placeholder="Masukkan Kelas (cth: X IPA 1)"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            />
          </div>

          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Mata Pelajaran</label>
            <input
              type="text"
              className={styles.filterInput}
              placeholder="Masukkan Mata Pelajaran"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
            />
          </div>

          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Periode</label>
            <input
              type="text"
              className={styles.filterInput}
              placeholder="Masukkan Periode (cth: Semester Ganjil 2026/2027)"
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
            />
          </div>
        </div>

        {/* Grades Table */}
        <div className={styles.tableCard}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Nama Siswa & ID</th>
                <th>Nilai Tugas</th>
                <th>Nilai Kuis</th>
                <th>Nilai Ujian</th>
                <th>Rata-rata</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => {
                const avg = calculateAverage(student.tugas, student.kuis, student.ujian);
                return (
                  <tr key={student.id}>
                    <td>
                      <div className={styles.studentInfo}>
                        <img src={student.avatar} alt={student.name} className={styles.studentAvatar} />
                        <div>
                          <p className={styles.studentName}>{student.name}</p>
                          <p className={styles.studentNis}>NIS: {student.nis}</p>
                        </div>
                      </div>
                    </td>
                    <td>{student.tugas}</td>
                    <td>{student.kuis}</td>
                    <td>{student.ujian}</td>
                    <td className={styles.scoreBold}>{avg}</td>
                    <td>
                      <span
                        className={`${styles.badge} ${
                          student.status === 'DI ATAS RATA-RATA'
                            ? styles.badgeAbove
                            : student.status === 'DI BAWAH RATA-RATA'
                            ? styles.badgeBelow
                            : styles.badgeAverage
                        }`}
                      >
                        {student.status}
                      </span>
                    </td>
                    <td>
                      <button className={styles.actionBtn} onClick={() => handleEditClick(student)} title="Edit Nilai">
                        <svg width="18" height="18" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Table Pagination Footer */}
          <div className={styles.tableFooter}>
            <span>Menampilkan 1-4 dari 42 siswa</span>
            <div className={styles.pagination}>
              <button className={styles.pageBtn}>&lt;</button>
              <button className={`${styles.pageBtn} ${styles.pageBtnActive}`}>1</button>
              <button className={styles.pageBtn}>2</button>
              <button className={styles.pageBtn}>3</button>
              <span>...</span>
              <button className={styles.pageBtn}>11</button>
              <button className={styles.pageBtn}>&gt;</button>
            </div>
          </div>
        </div>

        {/* Summary Analytics Cards */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <div className={`${styles.statIcon} ${styles.statIconBlue}`}>
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <span className={styles.statBadgeGreen}>+5.2%</span>
            </div>
            <div className={styles.statLabel}>RATA-RATA KELAS</div>
            <h3 className={styles.statValue}>82.4</h3>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <div className={`${styles.statIcon} ${styles.statIconStar}`}>
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <span className={styles.statBadgeBlue}>12 Siswa</span>
            </div>
            <div className={styles.statLabel}>NILAI TERTINGGI</div>
            <h3 className={styles.statValue}>98.0</h3>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <div className={`${styles.statIcon} ${styles.statIconRed}`}>
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <span className={styles.statBadgeRed}>3 Siswa</span>
            </div>
            <div className={styles.statLabel}>DIBAWAH KKM</div>
            <h3 className={styles.statValue}>7.1%</h3>
          </div>
        </div>
      </main>

      {/* ===== MODAL EDIT NILAI ===== */}
      {isEditOpen && editingStudent && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>Edit Nilai: {editingStudent.name}</h3>
              <button className={styles.closeBtn} onClick={() => setIsEditOpen(false)}>
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveStudent}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Nilai Tugas</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  className={styles.formInput}
                  value={editingStudent.tugas}
                  onChange={(e) => setEditingStudent({ ...editingStudent, tugas: Number(e.target.value) })}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Nilai Kuis</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  className={styles.formInput}
                  value={editingStudent.kuis}
                  onChange={(e) => setEditingStudent({ ...editingStudent, kuis: Number(e.target.value) })}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Nilai Ujian</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  className={styles.formInput}
                  value={editingStudent.ujian}
                  onChange={(e) => setEditingStudent({ ...editingStudent, ujian: Number(e.target.value) })}
                />
              </div>

              <div className={styles.modalActions}>
                <button type="button" className={styles.cancelModalBtn} onClick={() => setIsEditOpen(false)}>
                  Batal
                </button>
                <button type="submit" className={styles.saveModalBtn}>
                  Simpan Nilai
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}