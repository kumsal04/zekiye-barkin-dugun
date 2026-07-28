# Zekiye & Barkın | Düğün Anıları

Misafirlerin QR kod ile açıp hesap oluşturmadan fotoğraf ve video yükleyebileceği, Firebase tabanlı statik düğün sitesi.

> Önemli: GitHub Pages ücretsizdir. Ancak Firebase'in güncel Cloud Storage kurulumu yeni projelerde Blaze (ödeme profili) planı ister. Küçük kullanımda ücretsiz kota uygulanabilir; yine de Firebase/Google Cloud üzerinden bütçe uyarısı kurun.

## Hızlı başlangıç

1. Firebase projesi oluşturun ve **Authentication > Sign-in method > Anonymous** seçeneğini açın.
2. **Storage** bölümünü açın ve `firebase/storage.rules` içeriğini Storage Rules alanına yapıştırıp yayınlayın.
3. `js/firebase-config.js` dosyasındaki örnek ayarları Firebase Web App ayarlarınızla değiştirin.
4. Dosyaları GitHub reposuna yükleyip GitHub Pages ile yayınlayın veya `firebase deploy` kullanın.
5. Yayındaki adresi `assets/qr-placeholder.svg` yerine gerçek QR koda dönüştürün.

Detaylı açıklamalar: [docs/ADMIN-GUIDE.md](docs/ADMIN-GUIDE.md)

## Düzenlenebilir bilgiler

İsim, tarih ve metinler `js/site-config.js` dosyasındadır. Tek bir yerde değiştirmeniz yeterlidir.

## Yerelde deneme

Dosyalar modül kullandığı için doğrudan dosyaya çift tıklamak yerine basit bir yerel sunucu ile açın. Örneğin VS Code Live Server kullanılabilir. Firebase ayarları eklenmeden yükleme bölümü demo mesajı verir.
