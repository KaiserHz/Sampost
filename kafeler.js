// =====================================================================
//  KAFELER — her kafe için bir kayıt
// =====================================================================
//  Yeni kafe eklemek için:
//  1) Firebase'de o kafe için yeni proje aç (KURULUM.md'deki adımlar).
//  2) Firebase konsolu › Proje ayarları › Genel › "Uygulamalarınız" kısmındaki
//     web uygulamasının firebaseConfig bilgilerini aşağıya kopyala.
//  3) Kafeye bir kod ver (küçük harf, boşluksuz, Türkçe harf yok). Kafe ilk
//     açılışta bu kodu yazar ya da linke ?kafe=KOD ekleyip açar.
//
//  Bu dosyadaki Firebase bilgileri gizli değildir; güvenliği Firestore
//  kuralları (firestore.rules) sağlar.
// =====================================================================

// Senin e-posta adresin. Bu adresle giren kişi her kafede tam yetkili yöneticidir.
// firestore.rules dosyasındaki adresle AYNI olmalı.
window.SAHIPLER = ['SENIN_EPOSTAN@gmail.com'];

window.KAFELER = {

  // Örnek (başındaki // işaretlerini silip kendi bilgilerinle doldur):
  // 'lattelab': {
  //   ad: 'LatteLab',
  //   firebase: {
  //     apiKey: 'AIza...',
  //     authDomain: 'lattelab-adisyon.firebaseapp.com',
  //     projectId: 'lattelab-adisyon',
  //     storageBucket: 'lattelab-adisyon.appspot.com',
  //     messagingSenderId: '1234567890',
  //     appId: '1:1234567890:web:abc123'
  //   }
  // },

};
