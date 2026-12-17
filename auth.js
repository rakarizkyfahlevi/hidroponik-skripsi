// auth.js — hanya inisialisasi Firebase (fitur login sudah dihapus).
// Halaman harus memuat firebase-app-compat.js, firebase-database-compat.js, firebase-config.js sebelum file ini.
firebase.initializeApp(SG_FIREBASE_CONFIG);
const sgDb = firebase.database();
