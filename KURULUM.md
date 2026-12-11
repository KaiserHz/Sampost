# Adisyon — Kurulum

Kod tek bir GitHub projesinde durur, her kafenin kendi Firebase projesi olur.
Telefondan yaparken tarayıcıda **"Masaüstü sitesi"** seçeneğini açman işini kolaylaştırır.

---

## 1. GitHub'a yükle (bir kere)

1. GitHub'da yeni bir proje (repository) aç, adı `adisyon` olsun, **Public** seç.
2. **Add file › Upload files** ile şu dosyaların hepsini yükle:
   `index.html`, `kafeler.js`, `manifest.json`, `sw.js`, `ikon-192.png`, `ikon-512.png`
   (`firestore.rules` ve bu dosyayı yüklemen şart değil.)
3. **Settings › Pages** kısmında *Branch* olarak `main` ve `/ (root)` seç, kaydet.
4. Birkaç dakika sonra site şu adreste açılır:
   `https://KULLANICI_ADIN.github.io/adisyon/`
5. Açıp **Demo ile dene** de. Firebase olmadan her şeyi deneyebilirsin.

---

## 2. Her yeni kafe için Firebase

### a) Projeyi aç
1. console.firebase.google.com › **Proje ekle** › ad ver (ör. `lattelab-adisyon`).
2. Google Analytics'i kapatabilirsin, gerek yok.

### b) Veritabanı
1. **Build › Firestore Database › Create database**.
2. Konum olarak Avrupa'dan birini seç (ör. `europe-west3` Frankfurt). Sonradan değişmez.
3. **Production mode** seç.
4. **Rules** sekmesine `firestore.rules` dosyasının tamamını yapıştır.
   İçindeki `senin_epostan@gmail.com` yerine **kendi e-postanı küçük harfle** yaz.
   **Publish** de.

### c) Giriş
1. **Build › Authentication › Get started**.
2. **Sign-in method** sekmesinde **Google**'ı ve **Email/Password**'ü aç.
3. **Settings › Authorized domains › Add domain**: `KULLANICI_ADIN.github.io` ekle.
   (Bunu yapmazsan Google ile giriş çalışmaz.)

### d) Bağlantı bilgileri
1. Sol üstte dişli › **Project settings › General**.
2. Aşağıda **Your apps** kısmında web simgesine (`</>`) bas, bir ad ver, **Register app**.
3. Çıkan `firebaseConfig` içindeki bilgileri kopyala.
4. GitHub'da `kafeler.js` dosyasını aç (kalem simgesiyle düzenle):
   - `SAHIPLER` içine kendi e-postanı yaz.
   - Örnekteki gibi kafe için bir kayıt ekle, kodunu belirle (ör. `lattelab`).
   - **Commit changes** de.

---

## 3. Kafeyi hazırla

1. Siteyi aç, kafe kodunu yaz (ya da doğrudan şu linki aç:
   `https://KULLANICI_ADIN.github.io/adisyon/?kafe=lattelab`). Kod telefonda hatırlanır.
2. Kendi Google hesabınla gir. Sahip olduğun için yöneticisin.
3. **Örnek menü ve masaları yükle**'ye bas ya da **Yönetim**'den kendin ekle.
4. **Yönetim › Menü**: ürünleri ve fiyatları kafenin menüsüne göre düzenle.
5. **Yönetim › Masalar**: bölümleri ve masaları ayarla.
6. **Yönetim › Personel**: kafe sahibini **Yönetici**, kasadakini **Kasiyer**,
   garsonları **Garson** olarak e-postalarıyla ekle.
7. Personel aynı linki açıp kendi e-postasıyla Google ile girer
   (ya da **Hesap oluştur** der).
8. Telefonlarda tarayıcı menüsünden **Ana ekrana ekle** de; uygulama gibi açılır.

---

## Bilmen gerekenler

- **Güncelleme:** GitHub'daki dosyayı değiştirdiğinde bütün kafeler yeni sürümü alır
  (uygulamayı kapatıp açınca). Büyük değişiklikte `sw.js` içindeki `adisyon-v1`'i
  `adisyon-v2` yap.
- **İnternet kesilirse:** Uygulama çalışmaya devam eder, siparişler telefonda bekler,
  internet gelince kendiliğinden gönderilir. (Bir cihazın girdiği sipariş, internet
  gelene kadar diğer cihazlarda görünmez.)
- **Proje sınırı:** Ücretsiz planda bir Google hesabıyla açılabilecek Firebase proje sayısı
  sınırlı (genelde 5–10). Daha fazla kafe olunca ya ikinci bir Google hesabı ya da ücretli
  plan gerekir.
- **Kurallar:** Kuralları değiştirirsen her kafenin projesine ayrı ayrı yapıştırman gerekir.
- **Fiş:** Bu taslakta fiş yazdırma yok, sonraki adımda eklenecek. Bu uygulamanın fişi
  mali fiş yerine geçmez.
