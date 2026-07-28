// Firebase Console > Project settings > Your apps > Web app içindeki ayarları buraya ekleyin.
// Bu dosyada gizli anahtar yoktur; erişimi Storage Rules korur.
export const firebaseConfig = {
  apiKey: "AIzaSyDPeT_VIkeD2NZtSK9wOurHjnVahejJ8pQ",
  authDomain: "zekiye-barkin-dugun.firebaseapp.com",
  projectId: "zekiye-barkin-dugun",
  storageBucket: "zekiye-barkin-dugun.firebasestorage.app",
  messagingSenderId: "764868135966",
  appId: "1:764868135966:web:b43c3feb7fcd4ee80cb20f",
  measurementId: "G-NDS8TGQNG0"
};

export const firebaseIsConfigured = !Object.values(firebaseConfig).some((value) => value.includes('YOUR_'));
