# Kızıl Viraj (15. Yarış) — durum (25 Ara 2026, v0.14.1)

v0.2.1: araba modelleri `model/` (Kenney CC0; `modelCar`, `boyaliDoku`; yüklenmezse kutu arabalar) ve müzik `muzik/ufuk.ogg` (CC0; açılamazsa eski üretilen döngü).

Tek `index.html`, three.js 0.160 (`three/` klasörü). Kısa ve hızlı arcade yarış: kay, çizgini bul, kendi hayaletini geç.

## Özellikler
- **Kipler:**
  - zamana karşı (hayaletle, madalya);
    - Üç hayalet rakip (Rüzgâr, Kum, Kor) önde başlar, sırayla geçilir ve geçilince söner. `HAYALET` sabitleri, `hayaletTempo`, `hayaletYeri` (dışarıya `Core.medals.hayalet`).
      Madalya turunun çizgisini izlerler. Tempo oyuncunun rekoruna göredir, rekor yoksa kolaydır. `race.cars` içinde değildirler: çarpışma, sıralama, süre, puan ve madalya onları görmez.
  - yarış (3 yapay zekâ rakip, 3 tur, Kolay/Orta/Zor);
  - iki kişi aynı klavyede, üst/alt bölünmüş ekran, 2 yapay zekâ rakiple.
  - Güneşi Kovala (v0.2.0): ortak süre güneştir (`GUNES` sabitleri). Kapı ödülü o çeyreğin tahmini süresine göre ve her
    kapıda azalır; taş +1,6 sn, kayma saniyesi başına +0,6 sn, duvar −1,5 sn. İki kişide mesafe ortalamadır. Kayıt `save.gunes` / `gunesIki`.
- **İçerik:** 3 pist (Liman Turu, Bağ Yolu, Kanyon Geçidi), 3 araç (Serçe, Kartal, Boğa).
  - Pist bir öncekinde bronzla açılır.
  - Araç madalya puanıyla açılır: Kartal 2, Boğa 5.
- **Sürüş:**
  - Bisiklet modeli fizik, arcade denge yardımı.
  - El freniyle kayma: puan, temiz bitince itiş.
  - Çarpma, yol dışı tozu, lastik izi.
  - 3 sn saplanınca otomatik piste dönüş.
- **Ses:** kodla motor, lastik, rüzgâr, çarpma, gün batımı synth müziği (M).
- **Kontroller:**
  - WASD ya da oklar; Boşluk el freni; C kamera; R yeniden; Esc duraklat.
  - İkinci oyuncu oklar ve Sağ Shift.
  - Oyun kolu ve dokunmatik düğmeler var.
- **Görünüş:** "Akşam kıyı yolu". Low-poly toon, gün batımı gradyanı ve gren. Palet görünüm kodunda tek yerde (`PAL`).

## Testler
- `node test/core.test.mjs`: pistler, araç değerleri, viraj kararlılığı, yapay zekâ turları, belirlenimcilik, tur hilesi, hayalet, kayma, madalyalar.
- `node test/profil-sim.mjs [profil dakika]`: 8 klavye oyuncusu profili; sonuç `test/sonuc/profil8.txt`.
- **Tarayıcı:** `test/tarayici.mjs` (adım dosyaları `test/adim-*.json`) ve `test/gercek-girdi.mjs --driver test/surucu-klavye.js` (CDP tuş basılı tutma).
  - "Güneşi Kovala" süresi: `node test/profil-sim.mjs gunes` (profillerde çoğunlukla 2,5-5 dk, 2,3-8 km).
  - Rakip kaçınması: 18 benzetim yarışında araç çarpışması Kolay 73 → 24, Orta 56 → 27, Zor 176 → 14; bitiş süreleri ~aynı.
  - Ağır işler `sh test/kilitli.sh "<komut>"` ile ortak kilit altında.

## Bilinen eksikler
- Pistler düz.
- Tuş atama yok.
- Ses başsız tarayıcıda denenemedi.

## Çevrimiçi (sonra)
- Durum `Race` içinde, girdiler `step(inputs)` ile ayrı; adım belirlenimci.
- Eşler arası (WebRTC veri kanalı) yalnız girdiler adım numarasıyla gönderilir, iki tarafta aynı yarış oynatılır. Sabit barındırmada sinyal sunucusu gerektiği için ilk sürümde yok.

## Yedek
`_yedek\yaris_20261218-225446_direksiyon-duzeltme.zip` (direksiyon yönü düzeltildi: sol tuş artık sola çeviriyor)

## Dil, ses, paylaşma (v0.3.0, 22.12.2026)
- `ortak.js` + `ceviri.js`. Kodda Türkçe metin anahtardır; yeni metin ekleyince `ceviri` tablosuna İngilizcesi de eklenir (`#` sayı, `{}` herhangi metin, sıra aynı kalmalı).
- Çevrilmemiş metinler: konsolda `Ortak.eksik`.

## v0.3.2 (22.12.2026)
- Telefonda dokunmatik anlatım ve yerleşim, İngilizce arayüzde kalan Türkçeler, ses düzeyi dengesi.
- Dokunmatikte ayrı metin: çeviri tablosunda `DOKUNMA`. Paylaşma düğmesi tıklanarak denendi.

## v0.3.3 (23.12.2026)
- Dokunmatikte duraklat düğmesi. Android geri tuşu oyunu duraklatır, sayfadan çıkarmaz; duraklatınca dil ve ses düğmeleri skoru örtmez, menüde sürüm yazar.

## v0.4.0 (23.12.2026)
- Her pistin kendi synthwave parçası var, Güneşi Kovala'nın da. Menüdeki sürüm yazısına dokununca hazır varlıkların kaynakları açılır.

## v0.4.1 (23.12.2026)
- Telefonda KAY (el freni) düğmesi. Dar ekranda düğmeler ve hız yazısı üst üste binmez.

## v0.4.2 (23.12.2026)
- Three.js oyunun kendi klasöründen yüklenir; oyun başka bir siteye bağlı kalmadan açılır.

## Ara sahneler (23.12.2026)
- `sahne.js` ortak katman (bantlar, alt yazı, geçme, bir kez kaydı); kareler `index.html` "ara sahneler" bölümünde, oyunun kendi pisti, araçları ve güneşiyle canlı çizilir. Giriş ilk BAŞLA'da ve menüdeki Hikâye'de; orta sahne tek kişide bir kez: son tura girerken, Güneşi Kovala'da ilk tur bitince. Kapanış: ilk madalya ve her yeni altın, Güneşi Kovala'da her yeni unvan; kaybetme yalnız ilk kez.
- Gerçek yarış sahnede donar, görünen araçlar kopyadır; sonuç sahneden önce kaydedilir. Deneme: `__sahne.giris()`, `__sahne.orta(0|1)`, `__sahne.son('madalya'|'kayip'|'unvan'|'batti')`.
- Kamera görüş uzaklığı 2600'den 3200'e çıktı: pistlerin güneşe bakan yerlerinde (yolun %13-20'si) gökyüzünde siyah delik görünüyordu.

## v0.5.0 (23.12.2026)
- Kısa ara sahneler: gün batımında liman yolu, son tur, güneşi kovalama ve yarışın sonları. Dokunuş ya da tuş hemen geçer; girişi menüdeki Hikâye düğmesi yeniden oynatır.

## Doğa modelleri (v0.6.0, 23.12.2026)
- Çam, meşe, çalı, kaya, kütük ve ot `model/doga/` (BOOM, Poly Forest, CC0). `doga(tür, yedekŞekil, renk, liste, yerleştir)` listeyi 150 m'lik karelere böler; model gelince `giydir` aynı kutuya oturtur ve yüzleri pistin paletine boyar. Yüklenmezse yedek şekiller (eski koni ve kayalar) kalır.
- Uzaktaki kare sade çizilir (`dogaLod`, 90 m), ot 60 m'den sonra çizilmez. Ölçüm (PC, 1280x720): en çok 117 bin üçgen, 106 çizim, 60 kare/sn; iki kişide 60. Ayrıntılı hâli tek başına 370 bin üçgendi.
- Yol boyu yerleşimi ikinci rastgele diziden gelir (`rk`); eski ağaçların yeri değişmedi. Virajın iç yanında ağaçlar geride durur, yol görünür. Hiçbiri çarpışmaya girmez.
- Bütün mağaza görselleri yeni görünüşle çekildi (`test/adim-kapak.json`).

## v0.6.0 (23.12.2026)
- Yeni yol kenarları: katmanlı çamlar, meşeler, çalılar, kayalar ve ağaç gölgeleri. Bağ Yolu serviler ve zeytinlerle, Kanyon Geçidi kayalar ve kuru otlarla doldu.

## v0.7.0 (23.12.2026)
- Gerçek kayıt sesler: motor, lastik kayması ve çarpma. Motorun devri hıza ve gaza göre yükselir.

## Pist kenarı nesneleri
- `model/pist.glb` (293 KB, 19 nesne, köşe renkli, dokusuz). Kod: `ESYA`, `esyaKur`, `esyaYukle`, `buildWorld` içinde `koyE`/`koyI`; görünürlük `dogaLod`. Dosya gelmezse yol kenarı boş kalır. Hiçbiri çarpışmaya girmez.
- Ölçüm (PC): 70-132 bin üçgen, 60-119 çizim, 56-57 kare/sn. Tablet (Galaxy Tab A7): 45, otomatik çözünürlükle (`lowN`) 50-57 kare/sn. Yavaşlatan nesneler değil, dolgu (piksel).

## v0.8.0 (23.12.2026)
- Pist kenarları doldu: lastik duvarları, viraj okları, saman balyaları, bayraklar, tribünler ve çadırlar. Kanyonda kaktüsler, bağ yolunda kağnılar var.

## v0.8.1 (23.12.2026)
- Tablet ve telefonda daha akıcı: kare hızı düşerse çözünürlük kendiliğinden kademeli azalır.

## Market
- Kurallar ve ekran `market.js` (bütün web oyunlarında aynı; burada değişirse ötekilere kopyala, test `test/market.test.mjs`). Ürünler, cüzdan ve ödül `index.html` içinde `// ---------- market`.
- Kademe: üründe `kd` (yoksa standart, `n` nadir, `a` altın, `e` efsane). Efsanenin fiyatı `[{}]`, koşulu `kosul()`.
- Kayıt: `save.jeton`, `save.tas`, `save.kazanc` (seviye bundan, eşik 50·n·(n−1)/2), `save.market` {al, tak, kapali}. Eski kayıt ilk açılışta madalya puanı ×40 + güneş mesafesi/100 jetonla başlar.
- Yükseltme (`guc`), nitro ve mercek yalnız Yarış ve tek kişilik Güneşi Kovala'da. Yükseltmeyle ya da nitroyla dönülen tur `save.best`e yazılmaz; hayalet yalnız Zamana karşı'da tutulur.
- Kazanç: yarış 60/40/28/18 × zorluk, zamana karşı 18 + madalya×9, iki kişi 25, güneş 8 + mesafe/80 (en çok 150), hepsine kayma puanı/60 (en çok 25).

## v0.9.0 (23.12.2026)
- Market açıldı: yarışlardan jeton, Güneşi Kovala'dan güneş taşı kazan; motor, lastik, nitro, güneş merceği, boya, renkli duman, egzoz alevi ve alt ışık al. Ürünlerin seviye kilidi ve sınırı var.

## v0.9.1 (23.12.2026)
- Market kilit yazıları sürücü seviyesini kendi adıyla söyler; İngilizcede tekil para adı düzeldi.

## v0.10.0 (23.12.2026)
- Market ürünleri standart, nadir, altın ve efsane diye ayrıldı; her kademenin kendi rozeti ve çerçevesi var. Altın varak artık parayla değil, üç pistte altın madalyayla açılır.

## v0.11.0 (23.12.2026)
- Telefon ve tablet için yeni düzen: BAŞLA hep görünür, düğmeler büyük, iki parmak birden çalışır, devam edince üçten geri sayar. Yarıda bırakılan Güneşi Kovala turunun kazancı kaydedilir. Tablette hız 60 kareye çıktı, müzik dosyası küçüldü, İngilizcede kalan yazılar çevrildi.

## Android paketi (23.12.2026)
- Paket adı `io.github.furkiozknn.kizilviraj`, v0.13.0, sürüm kodu 1. Kaynak bu deponun dışında, `D:\Claude Code\android` klasöründe; oyun dosyaları buradan kopyalanır. Kancalar: `Ortak.geri()`, `Ortak.oyunda`, `window.GIZLILIK`, `__durum()`.
- v0.13.0 paketi (24.12.2026): 0.12.2 üstüne yalnız market resimleri. Paketin içi depodaki dosyalarla aynı; yalnız kaynaklar listesine paketteki iki kütüphanenin lisans satırı eklenir. İzin yok, imza anahtarı aynı; APK 7,8 MB, AAB 8,4 MB. Bilgisayarda 0.12.2 paketinden güncelleme denendi: alınan ürünler duruyor, bütün resimler geliyor. Tablette 0.12.2 üstüne kuruldu: açılıyor, kayıt duruyor, market resimleri geliyor; bu paketle tur oynanmadı.
- Google Play'e yüklenecekler tek klasörde: `D:\Claude Code\android\kizil-viraj\yukleme` (AAB, ikon, kapak, ekran görüntüleri, mağaza metni, form cevapları, gizlilik metni). `python -X utf8 yukleme.py kizil-viraj` klasörü yeniden kurar ve Google'ın koşullarına göre denetler. Hedef yaş 13 ve üstü; gizlilik metni de öyle der, aynı metin oyunun içinde var, biri değişirse öteki de değişmeli. Gizlilik sayfası yayında (24.12.2026): `furkiozknn.github.io/kizil-viraj/gizlilik.html`; aynı metin Android paketinin içinde de var, biri değişirse öteki de değişmeli.
- Tablet (Galaxy Tab A7, Android 12) denemesi v0.12.2 ile 38/38, ayrıca 0.12.1 üstüne güncelleme (kayıt korundu) ve Zamana karşı hayaleti (kaydedildi, uygulama kapanıp açılınca durdu, yolda göründü): temiz kurulum, uçak kipinde ilk açılış, geri tuşu, arka plan, zorla kapatma, güncelleme, döndürme, kenar kaydırması, çentik payı, büyük yazı, paylaşma, İngilizce. 20 dakikada 30,5 derece, bellek 140 MB, dışarı giden istek yok.
- Hız: gren katmanındaki `mix-blend-mode` tablette 60 kareyi 48'e indiriyordu; kaldırıldı. Şimdi 50-60 kare ve tam keskinlik; düşerse `Core.Olcek` çözünürlüğü azaltır.
- `muzik/ufuk.ogg` yeniden sıkıştırıldı: 2,2 MB yerine 0,9 MB, süre ve döngü noktası aynı.
- Elde denenemeyen: gelen arama, dar ve çentikli gerçek telefon, kulaklık çıkınca ses.

## v0.11.1 (23.12.2026)
- Oyun uzun süre arkada bekleyip dönünce araba gölgesi ve tabelalar silinmez; en büyük yazı boyunda market başlığındaki sayı kapatma düğmesinin altında kalmaz.

## v0.12.0 (23.12.2026)
- Araç bariyere değince durmaz, sürtünüp kayar. İlk açılışta seçili kip rakipli yarış; hiç sürmeden biten koşu jeton vermez. Markette ürün alınca düğme yerinden oynamaz.

## v0.12.1 (23.12.2026)
- Dik tutulan telefonda güneş ipucu mesafe yazısının üstüne binmez.

## v0.12.2 (24.12.2026)
- Zamana karşı kipinde en iyi turunun hayaleti artık gerçekten çıkar, aradaki fark ekranda yazar. İlk sürümden beri çıkmıyordu: `closeGhostLap` olayı araç numarası taşımadığı için `onEvents` onu atlıyordu; birim testi eklendi.

## v0.13.0 (24.12.2026)
- Marketteki her ürünün artık oyunun içinden çekilmiş resmi var. Motor, lastik, nitro, boya ve dumanın ne yaptığı okumadan anlaşılır; kilit, kademe ve stok resmin üstünde görünür.
- GitHub ve itch.io'da yayında (24.12.2026), Google Play'e yüklenmedi. Resimler `market/`; üreten: `D:\Claude Code\yayin\araclar\market-gorsel.mjs`. Ürün, fiyat ve kural aynı.

## Kayma kıvılcımı (v0.14.0)
- Oyuncu kaydıkça arka tekerlerden kıvılcım çıkar: beyaz (kayıyor), sarı (itiş kazanıldı, `KAYMA_ESIK` 0,6 sn), kırmızı (itiş çubuğun yarısını doldurur, ~1,3 sn). Kural `Core.kaymaKademe`, çizim `kivilcim`; duman havuzunu kullanır, ek çizim çağrısı yok.
- Kırmızı itiş tavanına bağlanmadı: tavan ~3,6 sn kayma ister, `profil-sim` oyuncularının 927 kaymasında en uzunu 3,37 sn.
- Kıvılcımlar ve hayaletler tablette denendi (25.12.2026): saniyede 57-58 kare, eski sürümle aynı. Gerçek telefonda denenmedi.

## v0.14.0 (25.12.2026)
- Zamana karşı kipinde önünde üç hayalet rakip var, sırayla geçersin. Kaydıkça arka tekerlerden beyaz, sarı ve kırmızı kıvılcım çıkar. Yarış bitince hemen yeniden başlatmak artık jetonları silmez, kazanılan madalya da yazılır; silinmiş jetonlar madalyalara göre geri gelir.

## v0.14.1 (25.12.2026)
- Arabaların güneşin tersine uzanan gölgesi var, artık yolun üstünde yüzer gibi durmazlar. Asfaltta hafif bir doku görünür. Güneşi Kovala kipinde güneş battıkça gölge silinir. Zayıf cihazda ikisi de kendiliğinden kapanır, oyun yavaşlamaz.

## Sonraki güncelleme (liste, 24.12.2026)

23.12.2026 karakter testi ve telefon boyu denemesinden kalanlar. Hiçbiri oyunu bozmuyor; işe başlarken önce hâlâ geçerli mi bak.

- İki yanı çentikli telefonda (yan) BAŞLA ve Market düğmelerinin sağ 11 pikseli ile başlığın solu güvenli alanın dışında.
- Bariyere çok dik (76 dereceden fazla) çarpınca araç 3 saniye duruyor: burnunu çevir ya da piste geri koymayı 1 saniyeye indir. Sürtünürken gövdenin yarısı bariyerin içinde.
- İlk biten yarış 27 jeton, en ucuz ürün 35: ilk yarışa bir kerelik ~25 jeton. Yalnız gaza basmak 634 metrede 16 jeton veriyor.
- "KAYMA" yazısı ekranda kalıyor; yeni alınan boyaya ikinci dokunuş boyayı çıkarıyor; duraklatma ekranı yarıda bırakınca ödül olmadığını söylemiyor; 4. olunca "birincilik madalyası: bronz" yanıltıyor.
- Güneş taşı az (4 kilometrede 1, ürünler 6 ve 20); motor ayarı düşük hızda hissedilmiyor.
- Yükseltmeli turlara ayrı rekor tablosu, üç altından sonra usta süresi, "yükseltmesiz kazandı" rozeti. Bozuk kayıtta pist/araç/zorluk sınır denetimi.
