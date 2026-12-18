'use client';

import { useState } from 'react';
import styles from './kepsek.module.css';

interface AgendaItem {
  id: string;
  month: string;
  day: string;
  badgeVariant: 'blue' | 'gray' | 'red' | 'muted';
  title: string;
  subtitle: string;
}

interface ReportItem {
  id: string;
  initials: string;
  avatarVariant: 'gray' | 'slate';
  senderName: string;
  reportType: string;
  status: 'Diterima' | 'Pending';
  time: string;
}

const agendaList: AgendaItem[] = [
  {
    id: '1',
    month: 'OCT',
    day: '24',
    badgeVariant: 'blue',
    title: 'Rapat Kurikulum K-13',
    subtitle: 'Ruang Rapat Utama • 09:00',
  },
  {
    id: '2',
    month: 'NOV',
    day: '02',
    badgeVariant: 'gray',
    title: 'Ujian Tengah Semester',
    subtitle: 'Seluruh Jenjang Kelas',
  },
  {
    id: '3',
    month: 'NOV',
    day: '15',
    badgeVariant: 'red',
    title: 'Deadline Akreditasi',
    subtitle: 'Pengiriman Dokumen Final',
  },
  {
    id: '4',
    month: 'DES',
    day: '20',
    badgeVariant: 'muted',
    title: 'Libur Akhir Semester',
    subtitle: 'Mulai Tanggal 20 Des',
  },
];

const recentReports: ReportItem[] = [
  {
    id: '1',
    initials: 'BP',
    avatarVariant: 'gray',
    senderName: 'Budi Pratama, M.Pd',
    reportType: 'Laporan Mingguan Kls 10A',
    status: 'Diterima',
    time: '2 jam yang lalu',
  },
  {
    id: '2',
    initials: 'LS',
    avatarVariant: 'slate',
    senderName: 'Laras S., S.Si',
    reportType: 'Pengajuan Media Ajar Baru',
    status: 'Pending',
    time: '5 jam yang lalu',
  },
];

export default function DashboardKepsekPage() {
  const [selectedClass, setSelectedClass] = useState('Semua Kelas');

  const getAgendaBadgeClass = (variant: AgendaItem['badgeVariant']) => {
    switch (variant) {
      case 'blue':
        return styles.dateBadgeBlue;
      case 'gray':
        return styles.dateBadgeGray;
      case 'red':
        return styles.dateBadgeRed;
      case 'muted':
        return styles.dateBadgeMuted;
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
            <a href="/kepsek" className={`${styles.navItem} ${styles.navItemActive}`}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Beranda</span>
            </a>

            <a href="#" className={styles.navItem}>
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
          <h2 className={styles.pageTitle}>Dashboard Kepala Sekolah</h2>

          <div className={styles.userInfo}>
            <span className={styles.userName}>Kepala Sekolah</span>
            <div className={styles.userAvatar}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Welcome Banner */}
        <div className={styles.welcomeBanner}>
          <h3 className={styles.welcomeTitle}>Selamat Datang, Bapak/Ibu Kepala Sekolah</h3>
          <p className={styles.welcomeText}>
            Berikut adalah ringkasan performa akademik dan operasional sekolah hari ini.
          </p>
        </div>

        {/* 4 Summary Stat Cards */}
        <div className={styles.statsGrid}>
          {/* Card 1: Total Siswa */}
          <div className={styles.statCard}>
            <div className={styles.statTopRow}>
              <div className={styles.statIconBox}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <span className={styles.badgeGrowth}>+2.4%</span>
            </div>
            <p className={styles.statLabel}>TOTAL SISWA</p>
            <h3 className={styles.statValue}>1,248</h3>
          </div>

          {/* Card 2: Total Guru */}
          <div className={styles.statCard}>
            <div className={styles.statTopRow}>
              <div className={styles.statIconBox}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <span className={styles.badgeNeutral}>Tetap</span>
            </div>
            <p className={styles.statLabel}>TOTAL GURU</p>
            <h3 className={styles.statValue}>84</h3>
          </div>

          {/* Card 3: Rata-rata IPK */}
          <div className={styles.statCard}>
            <div className={styles.statTopRow}>
              <div className={styles.statIconBox}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <span className={styles.badgeTarget}>Target: 3.5</span>
            </div>
            <p className={styles.statLabel}>RATA-RATA IPK</p>
            <h3 className={styles.statValue}>3.62</h3>
          </div>

          {/* Card 4: Capaian Kurikulum */}
          <div className={styles.statCard}>
            <div className={styles.statTopRow}>
              <div className={styles.statIconBox}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <p className={styles.statLabel}>CAPAIAN KURIKULUM</p>
            <div className={styles.statValueRow}>
              <h3 className={styles.statValue}>78%</h3>
              <div className={styles.miniProgressTrack}>
                <div className={styles.miniProgressFill} style={{ width: '78%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section: Grafik Performa Akademik & Agenda Sekolah */}
        <div className={styles.middleGrid}>
          {/* Left: Grafik Performa Akademik */}
          <section className={styles.chartCard}>
            <div className={styles.cardHeader}>
              <div>
                <h3 className={styles.cardTitle}>Grafik Performa Akademik</h3>
                <p className={styles.cardSubtitle}>
                  Rata-rata nilai per-bulan Semester Ganjil 2023
                </p>
              </div>

              <select
                className={styles.classDropdown}
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
              >
                <option value="Semua Kelas">Semua Kelas</option>
                <option value="Kelas X">Kelas X</option>
                <option value="Kelas XI">Kelas XI</option>
                <option value="Kelas XII">Kelas XII</option>
              </select>
            </div>

            <div className={styles.chartContainer}>
              <svg viewBox="0 0 600 220" className={styles.chartSvg}>
                <defs>
                  <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00aeef" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#00aeef" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid Lines */}
                <line x1="0" y1="20" x2="600" y2="20" stroke="#e2e8f0" strokeWidth="1" />
                <line x1="0" y1="80" x2="600" y2="80" stroke="#e2e8f0" strokeWidth="1" />
                <line x1="0" y1="140" x2="600" y2="140" stroke="#e2e8f0" strokeWidth="1" />
                <line x1="0" y1="200" x2="600" y2="200" stroke="#cbd5e1" strokeWidth="1" />

                {/* Area Fill Under Curve */}
                <path
                  d="M 0 165 C 60 148, 100 155, 150 155 C 210 155, 250 120, 300 105 C 350 90, 390 102, 450 95 C 480 90, 500 78, 515 68 L 515 200 L 0 200 Z"
                  fill="url(#areaGradient)"
                />

                {/* Smooth Wave Line */}
                <path
                  d="M 0 165 C 60 148, 100 155, 150 155 C 210 155, 250 120, 300 105 C 350 90, 390 102, 450 95 C 480 90, 500 78, 515 68"
                  fill="none"
                  stroke="#00aeef"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />

                {/* Data Point Dots */}
                <circle cx="150" cy="155" r="3.8" fill="#006699" />
                <circle cx="300" cy="122" r="3.8" fill="#006699" />
                <circle cx="450" cy="95" r="3.8" fill="#006699" />
              </svg>

              {/* X-Axis Month Labels */}
              <div className={styles.chartLabels}>
                <span>Juli</span>
                <span>Agustus</span>
                <span>September</span>
                <span>Oktober</span>
                <span>November</span>
                <span>Desember</span>
              </div>
            </div>
          </section>

          {/* Right: Agenda Sekolah */}
          <section className={styles.agendaCard}>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>Agenda Sekolah</h3>
              <svg className={styles.calendarHeaderIcon} width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>

            <div className={styles.agendaList}>
              {agendaList.map((agenda) => (
                <div key={agenda.id} className={styles.agendaItem}>
                  <div className={getAgendaBadgeClass(agenda.badgeVariant)}>
                    <span className={styles.dateMonth}>{agenda.month}</span>
                    <span className={styles.dateDay}>{agenda.day}</span>
                  </div>
                  <div>
                    <h4 className={styles.agendaTitle}>{agenda.title}</h4>
                    <p className={styles.agendaMeta}>{agenda.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className={styles.viewAllCalendarBtn}>Lihat Semua Kalender</button>
          </section>
        </div>

        {/* Bottom Section: Laporan Masuk Terbaru */}
        <section className={styles.reportsCard}>
          <div className={styles.reportsHeader}>
            <h3 className={styles.reportsTitle}>Laporan Masuk Terbaru</h3>
            <a href="#" className={styles.viewAllLink}>
              Semua Laporan
            </a>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>PENGIRIM</th>
                  <th>JENIS LAPORAN</th>
                  <th>STATUS</th>
                  <th>WAKTU</th>
                  <th>AKSI</th>
                </tr>
              </thead>
              <tbody>
                {recentReports.map((report) => (
                  <tr key={report.id}>
                    <td>
                      <div className={styles.senderCell}>
                        <div
                          className={
                            report.avatarVariant === 'gray'
                              ? styles.senderAvatarGray
                              : styles.senderAvatarSlate
                          }
                        >
                          {report.initials}
                        </div>
                        <span className={styles.senderName}>{report.senderName}</span>
                      </div>
                    </td>

                    <td className={styles.reportType}>{report.reportType}</td>

                    <td>
                      <span
                        className={
                          report.status === 'Diterima'
                            ? styles.statusAccepted
                            : styles.statusPending
                        }
                      >
                        {report.status}
                      </span>
                    </td>

                    <td className={styles.timeText}>{report.time}</td>

                    <td>
                      <button className={styles.eyeBtn} title="Lihat Detail Laporan">
                        <svg width="19" height="19" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}