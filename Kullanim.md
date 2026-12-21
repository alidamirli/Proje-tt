# Bayrak Yarışı

Bayrak-Yarisi.html dosyasını Edge veya Chrome ile aç. Dosya tek başına çalışır. Puanların saklanması için aynı dosya yolunu ve aynı tarayıcı profilini kullan.

## Deneme
Ülke düğmeleri veya klavyedeki 1–7 tuşları birer hediye ekler. Örnek yarışı sıfırlayabilirsin. Deneme puanları canlı skora eklenmez.

## 1 jetonluk hediyeler

Azerbaycan — Rose, Türkiye — TikTok, İsrail — GG, Filistin — Tulip, Suriye — Ice Cream Cone, Ermenistan — Wink wink, Rusya — Heart Me.

Birim fiyatı iletilirse oyun yalnızca 1 jetonu kabul eder. Fiyat yoksa hediye adı veya ID eşleşmesi kullanılır.

## Yayın
1. https://tikfinity.zerody.one/ adresinden TikFinity Desktop uygulamasını aynı bilgisayara kur ve uygulamadaki kurulumu tamamla. TikTok LIVE yayınına bağlan.
2. Oyunu tek sekmede açıp TikTok LIVE seç. TikFinity bağlantı göstergesi yalnızca yerel uygulamayla iletişimi gösterir. Yayının bağlı olduğunu ayrıca TikFinity'den kontrol et.
3. Hediye ve yarış ayarlarında yayındaki hediye adlarını veya ID numaralarını eşleştir. İlk değer ekranda görünür. Örneğin Gül,Rose,5655 yazabilirsin. Hediye seçenekleri değişebilir. Eşleşmeyen hediye ilerleme sağlamaz. Panelde son hediyenin adı ve numarası görünür.
4. Yayın ekranını aç düğmesine bas. OBS veya LIVE Studio'da tarayıcı penceresini yakala. Siyah kenarları kırpıp 1080 × 1920 dikey sahneye yerleştir. Pencereyi simge durumuna küçültme. Esc ile panele dön.
5. Her hediye kendi takımını bir adım ilerletir. Seriler tamamlandığında sayılır. Hedefe ilk ulaşan 1 puan alır. Yeni tur otomatik başlar. Fazla hediyeler ve kutlama sırasında gelenler sıradaki tura aktarılır.

Bağlantı kesilirse oyun otomatik tekrar dener. Kesinti sırasında kaçırılan hediyeler sonradan alınamayabilir. Canlı puanlar tarayıcının yerel depolamasında tutulur. Tarayıcı verilerini silmek puanları silebilir.

Bayrak görselleri FlagCDN tarafından sağlanmıştır (https://flagcdn.com/). TikFinity Event API için ws://localhost:21213/ kullanılır.


## TikTok LIVE Studio için dikey bağlantı

Link kaynağının genişliğini 720, yüksekliğini 1280 yap. 1080 × 1920 de kullanabilirsin. Kaynağın kırpmasını sıfırla ve sahneye sığdır.

- Yerel sunucu çalışırken http://127.0.0.1:8787/yayin adresini kullan.
- Güncel sürüm GitHub Pages’e yüklendikten sonra yayın için https://alidamirli.github.io/Proje-tt/?yayin=1 kullan. Panel için adresin sonundaki ?yayin=1 bölümünü kaldır.

Deneme yazısı yayın kaynağında görünmemeli. Bağlantı bekleniyor yazısı TikFinity bağlantısı kurulana kadar görünür. GitHub Pages üzerinden yerel bağlantı engellenirse yerel sunucuyu kullan. İki adresin ayarları ve skorları ayrıdır.

## GitHub Pages ile tablet

PC’de TikFinity açıkken https://alidamirli.github.io/Proje-tt/pc.html sayfasını aç ve tarayıcı yerel ağ erişimi sorarsa izin ver. Android tabletle QR kodunu okut ve Chrome’da aç. Kodu sadece yayından önce göster. Oyun alanına dokunarak tam ekrana geç. Güncel bilgisayar panelini aynı sekmede yenilemek kodu korur. Sıfırdan başlamak için Yeni yarış seç. Eski sürümden geçerken QR kodunun altındaki oyun bağlantısını kopyala, eski bilgisayar sekmesini kapat ve yeni panelde Eski yarışa bağlan seçeneğine yapıştır. Tablet sayfasını yenilemek aynı skoru korur.

PeerJS Cloud eşleştirmeyi sağlar. Hediye bilgileri WebRTC üzerinden doğrudan gider. Aynı ağdaki cihazlar birbirine ulaşabilmeli. Kopukluk sırasında gelen hediyeler kaybolabilir. TikFinity bağlantısı TikTok yayınının başladığını doğrulamaz.
