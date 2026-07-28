# Yönetici ve yayınlama rehberi

## 1. Firebase'i kurun

> **Maliyet notu:** GitHub Pages ücretsizdir; fakat Firebase'in güncel Cloud Storage hizmeti yeni projelerde Blaze (ödeme profili) planını zorunlu tutar. Bazı konumlarda Google Cloud'un "Always Free" kotası uygulanır, fakat bunu sınırsız/garantili ücretsiz olarak kabul etmeyin. Düğün öncesi Google Cloud Billing'den küçük bir bütçe ve uyarı tanımlayın; istenmeyen dosya yüklemelerine karşı düğün sonrası yüklemeyi kapatın.

Firebase Console'da yeni bir proje oluşturun. Projeye bir **Web app** ekleyin ve verilen ayarları `js/firebase-config.js` içine yapıştırın.

Ardından:

1. **Authentication > Sign-in method** bölümünden **Anonymous** yöntemini etkinleştirin.
2. **Storage** bölümünü açın. Rules sekmesinde `firebase/storage.rules` dosyasının içeriğini yapıştırıp yayınlayın.
3. Storage kullanımı ücretsiz kotayı aşarsa Firebase, plan yükseltme isteyebilir. Özellikle uzun videolar depolama alanını hızlı tüketir.

Bu sayfa, misafirlerin yükledikleri dosyaları herkese açık yapmaz. Dosyalarınızı Firebase Console > Storage > Files altından görür ve indirirsiniz.

## 2. GitHub Pages ile ücretsiz yayınlama

1. GitHub'da yeni ve tercihen **private** bir repository oluşturun.
2. Bu proje dosyalarını repository'nin ana dizinine yükleyin.
3. Repository Settings > Pages > **Deploy from a branch** seçin; `main` ve `/(root)` seçip kaydedin.
4. Adresiniz birkaç dakika içinde `https://kullaniciadi.github.io/repo-adi/` biçiminde açılır.

GitHub Pages kullanırken `upload.html` ve diğer bağlantılar zaten göreli olduğundan ek ayar gerekmez.

## 3. Firebase Hosting ile yayınlama

Bilgisayarınızda Firebase CLI kuruluysa proje klasöründe giriş yapıp `firebase deploy` komutunu çalıştırın. İlk seferde doğru Firebase projesini seçmeniz istenir. `firebase.json` Hosting ve Storage Rules yapılandırmasını içerir.

## 4. QR kod oluşturma

Siteyi yayınladıktan sonra çıkan gerçek adresi bir QR kod aracına yapıştırın. Oluşan QR kodu en az 5×5 cm basın; pankartta 8–12 cm daha rahat okutulur. `assets/qr-placeholder.svg` yalnızca tasarım yer tutucusudur, gerçek bir bağlantı içermez.

Önerilen pankart metni:

> Anılarınızı bizimle paylaşın
>
> QR kodu okutarak çektiğiniz fotoğraf ve videoları bize gönderebilirsiniz. İsim yazmak isteğe bağlıdır. ♡

## 5. Düğün öncesi kontrol listesi

- Telefonunuzdan QR kodu okutup deneme fotoğrafı yükleyin.
- Firebase Storage'da dosyanın göründüğünü doğrulayın.
- Wi-Fi ve mobil veride sayfayı deneyin.
- Depolama kotanızı kontrol edin.
- Düğün sonrasında dosyaları bilgisayarınıza indirin.

## Güvenlik notu

Bu proje herkese yükleme izni verir; QR kodu veya bağlantı herkese yayılırsa istenmeyen dosyalar da yüklenebilir. Linki sadece davetlilerle paylaşın. Düğün bitince Firebase Console'dan Anonymous Authentication'ı veya Storage kuralındaki `allow write` satırını kapatın.
