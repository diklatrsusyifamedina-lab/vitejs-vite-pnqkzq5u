import React, { useState } from 'react';

// 1. IMPORT LOGO DARI FOLDER ASSETS ANDA
import logoRSU from './assets/logo-rs.png'; 

// ==========================================================
// DATABASE UTAMA KARYAWAN RSU SYIFA MEDINA (LENGKAP)
// ==========================================================
const dataKaryawanAsli = [
  // --- DATA DOKTER SPESIALIS & UMUM ---
  { nik: "DR-01", nama: "Dr. H. Pudjana Basuki Pandji, Sp.B.,MD.,FInaCS", unit: "Bedah", dept: "Medis", jpl: 0, target: 40 },
  { nik: "DR-02", nama: "Dr. Emfud Machfuddin, Sp.OG", unit: "Obgyn", dept: "Medis", jpl: 0, target: 40 },
  { nik: "DR-03", nama: "Dr. T. Izrul Amin, Sp.OG", unit: "Obgyn", dept: "Medis", jpl: 0, target: 40 },
  { nik: "DR-04", nama: "Dr. H. Asep Hidayat Surdjo, Sp.A M.Kes", unit: "Anak", dept: "Medis", jpl: 0, target: 40 },
  { nik: "DR-05", nama: "Dr. Prasetyo Notonegoro, Sp.PK", unit: "Patklin", dept: "Medis", jpl: 0, target: 40 },
  { nik: "DR-06", nama: "Dr. Fikrianisa Safrina, Sp.PA", unit: "PA", dept: "Medis", jpl: 0, target: 40 },
  { nik: "DR-07", nama: "Dr. Eko Bacharibjatoen, Sp.PD", unit: "Dalam", dept: "Medis", jpl: 0, target: 40 },
  { nik: "DR-08", nama: "Dr. Nabilla Rhamdani, Sp.N", unit: "Saraf", dept: "Medis", jpl: 0, target: 40 },
  { nik: "DR-09", nama: "Dr. Siti Fairuz Nadya, Sp.An-TI", unit: "Anestesi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "DR-10", nama: "Dr. Rizki Rijatullah, MM", unit: "Umum", dept: "Medis", jpl: 0, target: 40 },
  { nik: "DR-11", nama: "Dr. Muh Ridhwan Hamdani", unit: "Umum", dept: "Medis", jpl: 0, target: 40 },
  { nik: "DR-12", nama: "Dr. Fitri Adhitia Rosalin", unit: "Umum", dept: "Medis", jpl: 0, target: 40 },
  { nik: "DR-13", nama: "Dr. Romiz Naufal Fathoni", unit: "Umum", dept: "Medis", jpl: 0, target: 40 },
  { nik: "DR-14", nama: "Dr. Firyal Hasna Azahra", unit: "Umum", dept: "Medis", jpl: 0, target: 40 },
  { nik: "DR-15", nama: "Dr. Tito Lisalto Usman", unit: "Umum", dept: "Medis", jpl: 0, target: 40 },

  // --- DATA KARYAWAN MEDIS & NON-MEDIS ---
  { nik: "009.94.60", nama: "Hj Eutik Sukaesih, S.Kep", unit: "Komite Mutu", dept: "Medis", jpl: 0, target: 40 },
  { nik: "145.21.95", nama: "Ade Asri Damayanti, A.Md Kep", unit: "Komite PPI", dept: "Medis", jpl: 0, target: 40 },
  { nik: "182.23.95", nama: "Ria Nur Sriasih, S.Kep Ners", unit: "Ranap Riyadh", dept: "Medis", jpl: 0, target: 40 },
  { nik: "197.24.99", nama: "Siti Ifah Lathifah, A.Md Kep", unit: "Ranap Riyadh", dept: "Medis", jpl: 0, target: 40 },
  { nik: "K.176.08.02", nama: "Silvi Oktaviani, A.Md Kep", unit: "Ranap Riyadh", dept: "Medis", jpl: 0, target: 40 },
  { nik: "200.24.93", nama: "Asep Saeful Rohman, S.Kep Ners", unit: "Ranap Riyadh", dept: "Medis", jpl: 0, target: 40 },
  { nik: "199.24.98", nama: "Rendy Mulia Bachtiar, A.Md Kep", unit: "Ranap Riyadh", dept: "Medis", jpl: 0, target: 40 },
  { nik: "K.154.09.00", nama: "Rivan Fadlur Rohman, S.Kep Ners", unit: "Ranap Jabal Nur", dept: "Medis", jpl: 0, target: 40 },
  { nik: "201.24.00", nama: "Ana Anisa Yunita, A.Md Kep", unit: "Ranap Jabal Nur", dept: "Medis", jpl: 0, target: 40 },
  { nik: "K.164.02.01", nama: "Resa Novitasari, A.Md Kep", unit: "Ranap Jabal Nur", dept: "Medis", jpl: 0, target: 40 },
  { nik: "121.17.88", nama: "Yogi Laksana Putra, S.Kep Ners", unit: "Ranap Jabal Nur", dept: "Medis", jpl: 0, target: 40 },
  { nik: "134.19.93", nama: "Ulpah Nurpadilah, A.Md Kep", unit: "Ranap Jabal Nur", dept: "Medis", jpl: 0, target: 40 },
  { nik: "076.12.80", nama: "Rena Herlina, A.Md.Kep", unit: "Rawat Jalan", dept: "Medis", jpl: 0, target: 40 },
  { nik: "011.00.73", nama: "Rita Susanti, AMK", unit: "Rawat Jalan", dept: "Medis", jpl: 0, target: 40 },
  { nik: "035.09.86", nama: "Rahmi Purnamawati, A.Md Kep", unit: "Rawat Jalan", dept: "Medis", jpl: 0, target: 40 },
  { nik: "114.16.89", nama: "Ita Herlita, AM Keb", unit: "Rawat Jalan", dept: "Medis", jpl: 0, target: 40 },
  { nik: "K.157.09.98", nama: "Rizky Nadya Ayu Shafira, A.Md Kep", unit: "Rawat Jalan", dept: "Medis", jpl: 0, target: 40 },
  { nik: "129.18.92", nama: "Gita Agustina Munggaran, S.Kep Ners", unit: "IGD", dept: "Medis", jpl: 0, target: 40 },
  { nik: "188.24.94", nama: "Ayu Tri Utami, S.Kep Ners", unit: "IGD", dept: "Medis", jpl: 0, target: 40 },
  { nik: "K.167.03.02", nama: "Nisa Maharima, A.Md Kep", unit: "IGD", dept: "Medis", jpl: 0, target: 40 },
  { nik: "152.22.95", nama: "Candra Taufik Hidayat, A.Md Kep", unit: "IGD", dept: "Medis", jpl: 0, target: 40 },
  { nik: "207.24.98", nama: "Neneng Windi Agustin, A.Md Kep", unit: "IGD", dept: "Medis", jpl: 0, target: 40 },
  { nik: "K.174.06.03", nama: "Yuda Nugraha, A.Md Kep", unit: "IGD", dept: "Medis", jpl: 0, target: 40 },
  { nik: "041.10.88", nama: "R Pebi Julianto, A.Md Kep", unit: "OK", dept: "Medis", jpl: 0, target: 40 },
  { nik: "039.10.88", nama: "Gilang Nugraha, AMK", unit: "OK", dept: "Medis", jpl: 0, target: 40 },
  { nik: "K.159.11.03", nama: "Alfi Muhamad S", unit: "CSSD", dept: "Medis", jpl: 0, target: 40 },
  { nik: "085.12.85", nama: "Aris Ramdani", unit: "CSSD", dept: "Medis", jpl: 0, target: 40 },
  { nik: "150.21.90", nama: "Shinta Sugistina, S.T Keb", unit: "Kebidanan", dept: "Medis", jpl: 0, target: 40 },
  { nik: "130.18.88", nama: "Nita Tania Ahmad, AM. Keb", unit: "Kebidanan", dept: "Medis", jpl: 0, target: 40 },
  { nik: "162.22.94", nama: "Ade Milah, A.Md Keb", unit: "Kebidanan", dept: "Medis", jpl: 0, target: 40 },
  { nik: "163.22.95", nama: "Syifa Caesarina, A.Md Keb", unit: "Kebidanan", dept: "Medis", jpl: 0, target: 40 },
  { nik: "164.22.88", nama: "Fitri Nurliah, AM Keb", unit: "Kebidanan", dept: "Medis", jpl: 0, target: 40 },
  { nik: "K.190.05.98", nama: "Bdn. Dede Nurlela, S.Keb", unit: "Kebidanan", dept: "Medis", jpl: 0, target: 40 },
  { nik: "K.191.05.01", nama: "Bella Siti Nurfadillah, A.Md Keb", unit: "Kebidanan", dept: "Medis", jpl: 0, target: 40 },
  { nik: "143.21.92", nama: "Fitri Nurwahyuni, S.Kep Ners", unit: "Perinatologi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "144.21.83", nama: "Winaningsih, A.Md Kep", unit: "Perinatologi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "K.175.06.99", nama: "Nahla Syafira, S.Kep Ners", unit: "Perinatologi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "187.24.99", nama: "Shinta Khomalasari, A.Md Kep", unit: "Perinatologi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "K.151.08.97", nama: "Anisa Sri Rahayu, S.Kep Ners", unit: "Perinatologi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "067.12.88", nama: "Aryati Martyasari, S.Farm, Apt", unit: "Farmasi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "180.23.96", nama: "Rial Febriana, S.Farm, Apt", unit: "Farmasi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "036.09.89", nama: "Aditya Sanjaya", unit: "Farmasi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "026.06.85", nama: "Yana Kurniawan, S.Farm", unit: "Farmasi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "096.13.89", nama: "Erna Lisnayanti", unit: "Farmasi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "122.17.90", nama: "Lia Yulyanti", unit: "Farmasi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "021.05.79", nama: "Nanin Rosdiana, A.Md AK", unit: "Laboratorium Patklin", dept: "Medis", jpl: 0, target: 40 },
  { nik: "030.07.84", nama: "Irma Tresnawati, A.Md AK", unit: "Laboratorium Patklin", dept: "Medis", jpl: 0, target: 40 },
  { nik: "068.12.83", nama: "Rian Sopiana Riyani, A.Md AK", unit: "Laboratorium Patklin", dept: "Medis", jpl: 0, target: 40 },
  { nik: "153.22.96", nama: "Nita Lestya, A.Md AK", unit: "Laboratorium Patklin", dept: "Medis", jpl: 0, target: 40 },
  { nik: "157.21.97", nama: "Dian Madinatul Munawaroh, A.Md AK", unit: "Laboratorium Patklin", dept: "Medis", jpl: 0, target: 40 },
  { nik: "176.22.90", nama: "Nur Ana Rizqiah, A.Md AK", unit: "Laboratorium Patklin", dept: "Medis", jpl: 0, target: 40 },
  { nik: "029.05.80", nama: "Dewi Asri, A.Md Ak", unit: "Lab Patologi Anatomi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "027.06.88", nama: "Dadan Hamdani", unit: "Lab Patologi Anatomi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "K.170.06.00", nama: "Rizki Mulya Hidayattulloh, A.Md AK", unit: "Lab Patologi Anatomi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "156.22.96", nama: "Chanifa Dinni, A.Md Rad", unit: "Radiologi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "K.158.11.01", nama: "Rini Ayu Lestari, A.Md Kes", unit: "Radiologi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "K.147.07.02", nama: "Saniya Baidha'a Az-Zahra, A.Md Gz", unit: "Gizi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "071.12.85", nama: "Estu Mulyani", unit: "Gizi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "086.13.90", nama: "Nunung Nurjanah", unit: "Gizi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "042.10.79", nama: "Alumudin", unit: "Gizi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "K.181.09.00", nama: "Dita Nurfadila", unit: "Gizi", dept: "Medis", jpl: 0, target: 40 },
  { nik: "125.17.78", nama: "Nuraidah, Amd", unit: "Kasir", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "194.24.00", nama: "Tyara Ahsanu Ghina", unit: "Kasir", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "K.149.08.05", nama: "Bunga Maharani", unit: "Kasir", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "K.180.09.94", nama: "Fauzi Rizki Alamsyah", unit: "Kasir", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "015.02.80", nama: "Dewi Rostianti, Amd", unit: "Bendahara", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "116.16.83", nama: "Resi Meilana, S.E", unit: "Akuntansi", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "094.13.80", nama: "Sutoyo, Amd", unit: "K3 & Kesling", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "100.14.93", nama: "Firman Abdul Aziz, S.Kom", unit: "Logistik", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "024.05.83", nama: "Sunarsi", unit: "Logistik Farmasi", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "112.16.63", nama: "Gani Sumargana, S.E", unit: "IPSRS", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "K.183.12.99", nama: "Ajan Nurzaman", unit: "IPSRS", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "128.18.94", nama: "Alistanovia Listiani, S.E", unit: "Administrasi Kepegawaian", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "K.169.05.01", nama: "Wafa Nur Afifah, S.Sos", unit: "Diklat", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "169.22.97", nama: "Tantriyani, A.Md Kes", unit: "Sekretariat", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "102.14.89", nama: "Galih Wekasa, S.T", unit: "IT", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "064.11.83", nama: "Sigit Candrasa", unit: "IT", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "193.24.96", nama: "Abdul Jabar, S.T", unit: "Marketing", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "045.10.88", nama: "Resa Listapani, S.E", unit: "Marketing", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "099.14.77", nama: "Dewi Sugiawati, S.Sos", unit: "PIPP", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "191.24.95", nama: "Sitta Adhiati Rochman, SKM", unit: "Admisi dan Registrasi", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "131.18.87", nama: "Vemi S Ramdhaniyanti", unit: "Admisi dan Registrasi", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "186.24.97", nama: "Ilma Husna Nadia, SKM", unit: "Admisi dan Registrasi", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "183.23.90", nama: "Aa Hendra Maulana", unit: "Admisi dan Registrasi", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "K.188.10.04", nama: "Sania Adistira, A.Md Kes", unit: "Admisi dan Registrasi", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "132.18.92", nama: "Lia Nuraliyah, A.Md RMIK", unit: "Casemix", dept: "Medis", jpl: 0, target: 40 },
  { nik: "172.22.96", nama: "Ayu Indriyani, A.Md RMIK", unit: "Casemix", dept: "Medis", jpl: 0, target: 40 },
  { nik: "K.193.06.03", nama: "Nadzwa Nahdatun Niessa, A.Md Kes", unit: "Casemix", dept: "Medis", jpl: 0, target: 40 },
  { nik: "113.16.92", nama: "Gina Rahmi, A.Md RMIK", unit: "Rekam Medis", dept: "Medis", jpl: 0, target: 40 },
  { nik: "K.192.06.03", nama: "Alvi Alivia Zamzami, A.Md Kes", unit: "Rekam Medis", dept: "Medis", jpl: 0, target: 40 },
  { nik: "181.23.92", nama: "Cucu Umyati", unit: "Laundry", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "206.24.96", nama: "Helmi Karunia Wijaya", unit: "Laundry", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "K.05.09.66", nama: "Eti Rohaeti", unit: "Laundry", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "049.11.65", nama: "Agus Salim", unit: "Keamanan", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "043.10.78", nama: "Andi Kuswara", unit: "Keamanan", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "K.01.10.74", nama: "Yayat Supriatna", unit: "Keamanan", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "K.187.04.88", nama: "Ken Sheila", unit: "Keamanan", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "034.08.88", nama: "Eka Saputra", unit: "Driver", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "185.24.96", nama: "Mochamad Fahreza Agung A.B", unit: "Driver", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "K.148.08.97", nama: "Aditya Permana", unit: "Driver", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "K.184.12.00", nama: "Agis Musahadah", unit: "Cleaning Service", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "010.95.73", nama: "Kin Sakiyudin A.S", unit: "Cleaning Service", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "K.186.12.05", nama: "Hasan Malik Ibrahim", unit: "Cleaning Service", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "072.12.89", nama: "Nirwan Nirwana", unit: "Cleaning Service", dept: "Non Medis", jpl: 0, target: 40 },
  { nik: "137.20.93", nama: "Dede Abdul Rosyid", unit: "Cleaning Service", dept: "Non Medis", jpl: 0, target: 40 }
];

const katalogPelatihanAsli = [
  { id: "PEL-01", tema: "Bantuan Hidup Dasar (BHD) & Code Blue", kategori: "Medis", jpl: 8, pemateri: "Tim Komite Medik & Anestesi", deskripsi: "Pelatihan wajib kompetensi resusitasi jantung paru untuk seluruh staf klinis." },
  { id: "PEL-02", tema: "Pencegahan & Pengendalian Infeksi (PPI) Dasar", kategori: "Medis", jpl: 6, pemateri: "Komite PPI RSU Syifa Medina", deskripsi: "Edukasi hand hygiene, APD paten, isolasi, dan pembuangan limbah medis infeksius." },
  { id: "PEL-03", tema: "Manajemen Mutu & Keselamatan Pasien (PMKP)", kategori: "Medis", jpl: 12, pemateri: "Tim Akreditasi & Komite Mutu", deskripsi: "Fokus pada pencatatan Indikator Mutu Nasional (INM) dan pelaporan insiden." },
  { id: "PEL-04", tema: "Service Excellence & Hospitality RS", kategori: "Non Medis", jpl: 8, pemateri: "Bagian Humas & Marketing", deskripsi: "Standar komunikasi terapeutik bagi frontliner, admisi, kasir, dan penunjang." },
  { id: "PEL-05", tema: "Penanggulangan Kebakaran & Evakuasi K3", kategori: "Non Medis", jpl: 4, pemateri: "Tim K3RS & Damkar Kota", deskripsi: "Simulasi taktis pemadaman api menggunakan APAR dan manajemen jalur evakuasi." },
  { id: "PEL-06", tema: "Sistem Rekam Medis Elektronik (RME) Terintegrasi", kategori: "Medis", jpl: 10, pemateri: "Unit IT & Rekam Medis", deskripsi: "Sosialisasi modul input klinis dokter, perawat, serta bridging jaminan BPJS." }
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('dashboard'); 
  const [karyawanList, setKaryawanList] = useState(dataKaryawanAsli);
  const [katalogList] = useState(katalogPelatihanAsli);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('Semua');

  const [formNamaStaf, setFormNamaStaf] = useState('');
  const [formPelatihan, setFormPelatihan] = useState('PEL-01');
  const [successMessage, setSuccessMessage] = useState('');

  const totalStaf = karyawanList.length;
  const totalKumulatifJPL = karyawanList.reduce((sum, item) => sum + item.jpl, 0);
  const stafMencapaiTarget = karyawanList.filter(k => k.jpl >= k.target).length;
  const persentaseKelulusan = totalStaf > 0 ? Math.round((stafMencapaiTarget / totalStaf) * 100) : 0;

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.toLowerCase() === 'admin' && password === 'admin') {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Username atau password keliru. (Gunakan admin/admin)');
    }
  };

  const handleDaftarDiklat = (e) => {
    e.preventDefault();
    if (!formNamaStaf) return;

    const diklatTerpilih = katalogList.find(p => p.id === formPelatihan);
    let targetDitemukan = false;
    
    const updatedList = karyawanList.map(k => {
      if (k.nama.toLowerCase().includes(formNamaStaf.toLowerCase()) || k.nik === formNamaStaf) {
        targetDitemukan = true;
        return { ...k, jpl: k.jpl + diklatTerpilih.jpl };
      }
      return k;
    });

    if (targetDitemukan) {
      setKaryawanList(updatedList);
      setSuccessMessage(`Berhasil menyuntikkan ${diklatTerpilih.jpl} JPL Diklat "${diklatTerpilih.tema}" kepada staf!`);
      setFormNamaStaf('');
    } else {
      setSuccessMessage(`⚠️ Karyawan dengan kata kunci "${formNamaStaf}" tidak ditemukan di database.`);
    }
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  const handleQuickRegister = (temaPelatihan) => {
    setActiveTab('pengajuan');
    setFormPelatihan(katalogList.find(p => p.tema === temaPelatihan)?.id || 'PEL-01');
  };

  const filteredKaryawan = karyawanList.filter(k => {
    const matchesSearch = 
      k.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.nik.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.unit.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = selectedDept === 'Semua' || k.dept === selectedDept;
    return matchesSearch && matchesDept;
  });

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-600 via-emerald-800 to-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
        <div className="sm:mx-auto w-full max-w-md text-center">
          <div className="bg-white p-3 rounded-3xl inline-block shadow-xl mb-4">
            {/* LOGO ASLI HASIL IMPORT */}
            <img src={logoRSU} alt="Logo RSU Syifa Medina" className="w-24 h-24 object-contain mx-auto" />
          </div>
          <h2 className="text-3xl font-black text-white tracking-tight">SIMDIKLAT</h2>
          <p className="text-xs font-bold text-emerald-300 uppercase tracking-widest mt-1">Sistem Informasi Diklat </p>
          <p className="text-sm font-semibold text-orange-400 font-serif italic">RSU Syifa Medina</p>
        </div>

        <div className="mt-8 sm:mx-auto w-full max-w-md px-4">
          <div className="bg-white/95 backdrop-blur-md py-8 px-4 shadow-2xl rounded-3xl sm:px-10 border border-white/20">
            <form className="space-y-5" onSubmit={handleLogin}>
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider">Username Sistem</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="mt-1 block w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
                  placeholder="admin"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider">Kata Sandi (Password)</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 block w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                  placeholder="••••••••"
                />
              </div>

              {loginError && (
                <div className="text-xs text-red-600 font-bold bg-red-50 p-3 rounded-xl text-center border border-red-200">
                  ⚠️ {loginError}
                </div>
              )}

              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-lg text-sm font-black text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-emerald-900/20 transform active:scale-95"
              >
                AUTENTIKASI MASUK
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      {/* SIDEBAR NAVIGATION UTAMA */}
      <div className="w-64 bg-slate-900 text-white flex flex-col justify-between border-r border-slate-800">
        <div>
          <div className="flex items-center space-x-3 px-4 py-5 border-b border-slate-800 bg-slate-950">
            {/* LOGO ASLI HASIL IMPORT PADA SIDEBAR */}
            <img src={logoRSU} alt="Logo Syifa Medina" className="w-10 h-10 bg-white p-1 rounded-xl object-contain" />
            <div>
              <h1 className="font-black text-sm tracking-tight text-white">SIMDIKLAT</h1>
              <p className="text-[10px] text-emerald-400 font-extrabold uppercase">RSU Syifa Medina</p>
            </div>
          </div>

          <nav className="mt-6 px-3 space-y-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl text-xs font-black transition-all ${
                activeTab === 'dashboard' ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span className="text-base">🏠</span>
              <span>DASHBOARD UTAMA</span>
            </button>

            <button
              onClick={() => setActiveTab('katalog')}
              className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl text-xs font-black transition-all ${
                activeTab === 'katalog' ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span className="text-base">📖</span>
              <span>KATALOG PELATIHAN</span>
            </button>

            <button
              onClick={() => setActiveTab('pengajuan')}
              className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl text-xs font-black transition-all ${
                activeTab === 'pengajuan' ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span className="text-base">📝</span>
              <span>PENGAJUAN DIKLAT</span>
            </button>

            <button
              onClick={() => setActiveTab('monitoring')}
              className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl text-xs font-black transition-all ${
                activeTab === 'monitoring' ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span className="text-base">📊</span>
              <span>MONITORING JPL STAF</span>
            </button>
          </nav>
        </div>

        <div className="p-3 border-t border-slate-800 bg-slate-950">
          <div className="flex items-center space-x-2.5 mb-3 px-2">
            <div className="w-7 h-7 bg-emerald-500 rounded-full flex items-center justify-center font-bold text-xs text-white">A</div>
            <div>
              <p className="text-xs font-black">Administrator</p>
              <p className="text-[10px] text-gray-500 font-medium">Unit Diklat & SDM</p>
            </div>
          </div>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="w-full flex items-center justify-center space-x-2 py-2 rounded-xl bg-slate-800 hover:bg-red-900/80 text-gray-400 hover:text-white text-xs font-bold transition-all"
          >
            <span>🚪</span>
            <span>Keluar Aplikasi</span>
          </button>
        </div>
      </div>

      {/* KONTEN UTAMA KANAN */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center shadow-xs">
          <div>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">
              {activeTab === 'dashboard' && "Sistem Manajemen Diklat Terpadu"}
              {activeTab === 'katalog' && "Katalog Standar Kompetensi Diklat"}
              {activeTab === 'pengajuan' && "Registrasi Kelulusan Diklat Internal"}
              {activeTab === 'monitoring' && "Panel Evaluasi JPL Jam Pembelajaran"}
            </h2>
            <p className="text-xs text-slate-500 font-medium">Periode Pemantauan Tahun Anggaran Karyawan Aktif 2026</p>
          </div>
          <div className="bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-xl border border-emerald-200 text-xs font-bold flex items-center space-x-1.5">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
            <span>Server Aktif Terhubung</span>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          {/* TAB 1: DASHBOARD UTAMA */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
                  <div className="text-2xl mb-1">👥</div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Staf Terdata</p>
                  <p className="text-2xl font-black text-slate-900 mt-1">{totalStaf} Orang</p>
                </div>
                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
                  <div className="text-2xl mb-1">⏱️</div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Akumulasi Jam (JPL)</p>
                  <p className="text-2xl font-black text-emerald-600 mt-1">{totalKumulatifJPL} Jam</p>
                </div>
                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
                  <div className="text-2xl mb-1">🎯</div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Staf Lulus Target</p>
                  <p className="text-2xl font-black text-blue-600 mt-1">{stafMencapaiTarget} Orang</p>
                </div>
                <div className="bg-white p-5 rounded-3xl border border-emerald-200 bg-emerald-50/20 shadow-xs">
                  <div className="text-2xl mb-1">📈</div>
                  <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Rasio Capaian RS</p>
                  <p className="text-2xl font-black text-emerald-800 mt-1">{persentaseKelulusan}% Target</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                  <h3 className="font-black text-slate-900 uppercase tracking-wide text-sm border-b pb-3 border-slate-100">📌 Maklumat Standar Jam Pembelajaran (JPL)</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Sesuai dengan ketentuan standar akreditasi rumah sakit dan regulasi internal tata kelola SDM RSU Syifa Medina, setiap personil baik kelompok kualifikasi <strong>Medis</strong> maupun <strong>Non Medis</strong> diwajibkan memenuhi beban pemenuhan kompetensi minimal sebanyak <strong>40 Jam Pembelajaran (JPL)</strong> per periode evaluasi tahunan.
                  </p>
                  <div className="p-4 bg-orange-50 border border-orange-200 rounded-2xl text-xs text-orange-800 font-medium">
                    💡 <strong>Catatan Admin Diklat:</strong> Akselerasi perolehan nilai jam diklat difokuskan melalui program in-house training bulanan seperti simulasi tanggap darurat, pelatihan RME, serta penguatan kompetensi klinis PPI.
                  </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
                  <div>
                    <h3 className="font-black text-slate-900 uppercase tracking-wide text-sm border-b pb-3 border-slate-100">📊 Status Kumulatif</h3>
                    <div className="my-6 flex justify-center">
                      <div className="w-28 h-28 rounded-full border-8 border-slate-100 border-t-emerald-600 flex items-center justify-center transform rotate-45">
                        <span className="text-xl font-black text-slate-900 transform -rotate-45">{persentaseKelulusan}%</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-center text-xs font-bold text-slate-500">Karyawan telah mengunci pemenuhan &ge; 40 JPL</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: KATALOG PELATIHAN */}
          {activeTab === 'katalog' && (
            <div className="space-y-6">
              <div className="p-4 bg-emerald-50 text-emerald-900 text-xs font-bold rounded-2xl border border-emerald-200">
                📚 Klik tombol "Daftarkan Staf" di samping kelas diklat untuk mengalokasikan nilai beban JPL kepada karyawan secara instan.
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {katalogList.map((pelatihan) => (
                  <div key={pelatihan.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between hover:border-emerald-500 transition-all">
                    <div>
                      <div className="flex justify-between items-start mb-3">
                        <span className="px-2.5 py-1 text-[10px] font-black uppercase rounded-lg bg-slate-100 text-slate-700">
                          {pelatihan.id}
                        </span>
                        <span className={`px-2.5 py-1 text-[10px] font-black uppercase rounded-lg ${
                          pelatihan.kategori === 'Medis' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          Kategori {pelatihan.kategori}
                        </span>
                      </div>
                      <h4 className="font-black text-base text-slate-900 leading-snug mb-1">{pelatihan.tema}</h4>
                      <p className="text-xs text-slate-500 font-bold mb-3">🎙️ Narasumber: {pelatihan.pemateri}</p>
                      <p className="text-xs text-slate-600 leading-relaxed mb-4">{pelatihan.deskripsi}</p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                      <div className="text-sm font-black text-emerald-600 font-mono">
                        ⏱️ {pelatihan.jpl} Jam (JPL)
                      </div>
                      <button
                        onClick={() => handleQuickRegister(pelatihan.tema)}
                        className="px-3 py-1.5 bg-slate-900 hover:bg-emerald-600 text-white rounded-xl text-xs font-black transition-all"
                      >
                        Daftarkan Staf &rarr;
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PENGAJUAN DIKLAT */}
          {activeTab === 'pengajuan' && (
            <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <div>
                <h3 className="font-black text-slate-900 text-base uppercase tracking-wide">Formulir Kelulusan Diklat</h3>
                <p className="text-xs text-slate-500 font-medium">Input keikutsertaan in-house training untuk penambahan nilai JPL karyawan.</p>
              </div>

              {successMessage && (
                <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold rounded-2xl text-center shadow-xs">
                  {successMessage}
                </div>
              )}

              <form onSubmit={handleDaftarDiklat} className="space-y-5">
                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase mb-1">Nama / NIP Karyawan</label>
                  <input
                    type="text"
                    required
                    value={formNamaStaf}
                    onChange={(e) => setFormNamaStaf(e.target.value)}
                    placeholder="Masukkan NIP atau penggalan nama staf (Contoh: Eutik)"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-gray-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                  <span className="text-[10px] text-gray-400 font-bold block mt-1">Sistem otomatis mencocokkan input dengan database utama.</span>
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase mb-1">Materi Diklat Terlaksana</label>
                  <select
                    value={formPelatihan}
                    onChange={(e) => setFormPelatihan(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-gray-300 rounded-xl text-sm font-bold focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    {katalogList.map(p => (
                      <option key={p.id} value={p.id}>
                        [{p.id}] {p.tema} — ({p.jpl} JPL)
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-md transition-all"
                >
                  Proses Inject Kredit JPL
                </button>
              </form>
            </div>
          )}

          {/* TAB 4: PANEL MONITORING DETAIL */}
          {activeTab === 'monitoring' && (
            <div className="space-y-5">
              <div className="bg-white p-4 rounded-2xl shadow-xs border border-slate-200 flex flex-col md:flex-row gap-4 justify-between items-center">
                <input
                  type="text"
                  placeholder="Cari berdasarkan NIP, nama staf, atau unit kerja..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full md:w-96 px-4 py-2 border border-gray-300 rounded-xl shadow-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
                />

                <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                  {['Semua', 'Medis', 'Non Medis'].map((dept) => (
                    <button
                      key={dept}
                      onClick={() => setSelectedDept(dept)}
                      className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all ${
                        selectedDept === dept ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      {dept}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-black">
                        <th className="p-3.5 text-xs uppercase tracking-wider">NIP</th>
                        <th className="p-3.5 text-xs uppercase tracking-wider">Nama Lengkap Karyawan</th>
                        <th className="p-3.5 text-xs uppercase tracking-wider">Unit / Bagian</th>
                        <th className="p-3.5 text-center text-xs uppercase tracking-wider">Kategori</th>
                        <th className="p-3.5 text-center text-xs uppercase tracking-wider">Total Jam</th>
                        <th className="p-3.5 text-center text-xs uppercase tracking-wider">Target</th>
                        <th className="p-3.5 text-center text-xs uppercase tracking-wider">Sisa</th>
                        <th className="p-3.5 text-center text-xs uppercase tracking-wider">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredKaryawan.length > 0 ? (
                        filteredKaryawan.map((k, idx) => {
                          const sisaJpl = k.target - k.jpl < 0 ? 0 : k.target - k.jpl;
                          return (
                            <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                              <td className="p-3.5 font-mono text-xs text-slate-500 font-bold">{k.nik}</td>
                              <td className="p-3.5 font-black text-slate-900">{k.nama}</td>
                              <td className="p-3.5 text-slate-600 font-bold text-xs">{k.unit}</td>
                              <td className="p-3.5 text-center">
                                <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase ${
                                  k.dept === 'Medis' ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                                }`}>
                                  {k.dept}
                                </span>
                              </td>
                              <td className="p-3.5 text-center font-black text-emerald-600 font-mono text-xs">{k.jpl} JPL</td>
                              <td className="p-3.5 text-center font-bold text-slate-400 font-mono text-xs">{k.target} JPL</td>
                              <td className="p-3.5 text-center font-bold text-red-500 font-mono text-xs">{sisaJpl} JPL</td>
                              <td className="p-3.5 text-center">
                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                                  k.jpl >= k.target ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                                }`}>
                                  {k.jpl >= k.target ? '✓ Lulus' : '⏱️ Kurang'}
                                </span>
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <tr>
                          <td colSpan="8" className="p-8 text-center text-slate-400 font-medium">
                            Tidak ditemukan data karyawan RSU Syifa Medina yang cocok.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="bg-slate-50 px-4 py-3 border-t border-slate-200 text-xs font-bold text-slate-500 flex justify-between items-center">
                  <span>Menampilkan {filteredKaryawan.length} staf aktif hasil filter</span>
                  <span>Total Database: {karyawanList.length} personil terdaftar</span>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}