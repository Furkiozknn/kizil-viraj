# Kızıl Viraj

*English:* free browser game, [play it here](https://furkiozknn.github.io/kizil-viraj/). The menu has a Türkçe/English button.

Gün batımında kısa ve hızlı arcade yarış: el freniyle kay, çizgini bul, kendi hayaletini geç.
Tek kişi ya da aynı klavyede iki kişi (bölünmüş ekran).

A short low-poly arcade racer at sunset for the browser: drift with the handbrake, chase your own ghost,
race three AI cars or a friend in split screen, or keep the sun from setting in Chase the Sun. One HTML file, three.js.

**Oyna / Play:** https://furkiozknn.github.io/kizil-viraj/ · [itch.io](https://furkiozknn.itch.io/kizil-viraj)

![Kızıl Viraj](yayin-gorsel/afis.png)

## Kipler

- **Zamana karşı:** önündeki üç hayalet rakibi sırayla geç, kendi en iyi turunun hayaletiyle yarış; altın, gümüş, bronz madalya
- **Yarış:** üç yapay zekâ rakip, üç tur; Kolay, Orta, Zor
- **Güneşi Kovala:** güneş batarken sür; ışıklı kapılar, güneş taşları ve temiz kaymalar güneşi yükseltir, duvara
  çarpmak alçaltır. Hava gerçekten kararır, farlar yanar. Tek kişi ya da güneşi paylaşan iki kişi
- **İki kişi:** aynı klavyede, üst ve alt bölünmüş ekran, iki yapay zekâ rakiple

Üç pist (Liman Turu, Bağ Yolu, Kanyon Geçidi) ve üç araç (Serçe, Kartal, Boğa). Pistler bir öncekinde
bronz alınca, araçlar madalya puanıyla açılır.

## Market

Her yarış jeton kazandırır; güneş taşları Güneşi Kovala'da toplanır. İkisiyle motor ayarı, lastik, nitro, güneş merceği,
boya, renkli duman, egzoz alevi ve alt ışık alınır. Ürünlerin seviye kilidi ve sınırı vardır. Yükseltmeler yalnız Yarış ve
tek kişilik Güneşi Kovala'da çalışır, rekor turuna sayılmaz. Gerçek parayla satış yoktur.
Ürünler standart, nadir, altın ve efsane diye ayrılır; efsane parayla alınmaz, yalnız oyundaki bir başarıyla açılır.

## Kontroller

| Eylem | 1. oyuncu | 2. oyuncu |
|---|---|---|
| Gaz, fren, direksiyon | W A S D (tek kişide oklar da olur) | Ok tuşları |
| El freni (kayma) | Boşluk | Sağ Shift |
| Nitro (marketten alındıysa) | N | |
| Kamera | C | |
| Yeniden başla | R | |
| Müzik | M | |
| Duraklat | Esc | |

El freniyle kayarken puan birikir; kaymayı çarpmadan bitirirsen kısa bir itiş alırsın. Oyun kolu ve
dokunmatik düğmeler de var (gerçek cihazla denenmedi).

## Yerelde çalıştırma

```
python -m http.server 8798 --bind 127.0.0.1
```

Sonra tarayıcıda `http://127.0.0.1:8798/` adresini aç. three.js `three/` klasöründedir, internet gerekmez.
Testler: `node test/core.test.mjs`

## Yapı

- `index.html`: oyunun tamamı; `market.js`: market kuralları ve ekranı (çekirdek mantık ayrı bir betik bloğunda, görünüm ve ses ayrı)
- `test/`: çekirdek testleri, oyuncu profili benzetimi, tarayıcıda gerçek girdiyle oynatma araçları
- `DURUM.md`: durum

## Bilinen eksikler

Prototip. Pistler düz (yükseklik yok), tuş atama yok, çevrimiçi yok.
Android tablette denendi; gerçek oyuncuyla, oyun koluyla ve telefonda denenmedi.

## Sürüm

- `v0.1.0`: ilk sürüm. 3 pist, 3 araç, hayaletli zamana karşı, yapay zekâlı yarış, aynı klavyede iki kişi.
- `v0.1.1`: direksiyon yönü düzeltildi (sol tuş sağa çeviriyordu; klavye, dokunmatik ve oyun kolu).
- `v0.2.0`: yeni kip "Güneşi Kovala" (tek kişi ve ortak güneşli iki kişi); rakipler öndeki araca çarpmak yerine
  geçiyor; menü küçük pencereye sığıyor.
- `v0.2.1`: yeni araba modelleri ve müzik.
- `v0.3.0`: İngilizce arayüz (menüdeki düğme), genel ses seviyesi ve oyun sonunda skor paylaşma.
- `v0.3.1`: itch.io tam ekran düğmesi sağ alttaki ses ve paylaş düğmelerini örtmüyor.
- `v0.3.2`: telefonda dokunmatik anlatım ve yerleşim, İngilizce arayüzde kalan Türkçeler, ses düzeyi dengesi.
- `v0.3.3`: dokunmatikte duraklat düğmesi. Android geri tuşu oyunu duraklatır, sayfadan çıkarmaz; duraklatınca dil ve ses düğmeleri skoru örtmez, menüde sürüm yazar.
- `v0.4.0`: her pistin kendi synthwave parçası var, Güneşi Kovala'nın da. Menüdeki sürüm yazısına dokununca hazır varlıkların kaynakları açılır.
- `v0.4.1`: telefonda KAY (el freni) düğmesi. Dar ekranda düğmeler ve hız yazısı üst üste binmez.
- `v0.4.2`: three.js oyunun kendi klasöründen yüklenir; oyun başka bir siteye bağlı kalmadan açılır.
- `v0.5.0`: kısa ara sahneler: gün batımında liman yolu, son tur, güneşi kovalama ve yarışın sonları. Dokunuş ya da tuş hemen geçer; girişi menüdeki Hikâye düğmesi yeniden oynatır.
- `v0.6.0`: yeni yol kenarları: katmanlı çamlar, meşeler, çalılar, kayalar ve ağaç gölgeleri. Bağ Yolu serviler ve zeytinlerle, Kanyon Geçidi kayalar ve kuru otlarla doldu.
- `v0.7.0`: gerçek kayıt sesler: motor, lastik kayması ve çarpma. Motorun devri hıza ve gaza göre yükselir.
- `v0.8.0`: pist kenarları doldu: lastik duvarları, viraj okları, saman balyaları, bayraklar, tribünler ve çadırlar. Kanyonda kaktüsler, bağ yolunda kağnılar var.
- `v0.8.1`: tablet ve telefonda daha akıcı: kare hızı düşerse çözünürlük kendiliğinden kademeli azalır.
- `v0.9.0`: market açıldı: yarışlardan jeton, Güneşi Kovala'dan güneş taşı kazan; motor, lastik, nitro, güneş merceği, boya, renkli duman, egzoz alevi ve alt ışık al. Ürünlerin seviye kilidi ve sınırı var.
- `v0.9.1`: market kilit yazıları sürücü seviyesini kendi adıyla söyler; İngilizcede tekil para adı düzeldi.
- `v0.10.0`: market ürünleri standart, nadir, altın ve efsane diye ayrıldı; her kademenin kendi rozeti ve çerçevesi var. Altın varak artık parayla değil, üç pistte altın madalyayla açılır.
- `v0.11.0`: telefon ve tablet için yeni düzen: BAŞLA hep görünür, düğmeler büyük, iki parmak birden çalışır, devam edince üçten geri sayar. Yarıda bırakılan Güneşi Kovala turunun kazancı kaydedilir. Tablette hız 60 kareye çıktı, müzik dosyası küçüldü, İngilizcede kalan yazılar çevrildi.
- `v0.11.1`: oyun uzun süre arkada bekleyip dönünce araba gölgesi ve tabelalar silinmez; en büyük yazı boyunda market başlığındaki sayı kapatma düğmesinin altında kalmaz.
- `v0.12.0`: araç bariyere değince durmaz, sürtünüp kayar. İlk açılışta seçili kip rakipli yarış; hiç sürmeden biten koşu jeton vermez. Markette ürün alınca düğme yerinden oynamaz.
- `v0.12.1`: dik tutulan telefonda güneş ipucu mesafe yazısının üstüne binmez.
- `v0.12.2`: Zamana karşı kipinde en iyi turunun hayaleti artık gerçekten çıkar, aradaki fark ekranda yazar.
- `v0.13.0`: marketteki her ürünün artık oyunun içinden çekilmiş resmi var. Motor, lastik, nitro, boya ve dumanın ne yaptığı okumadan anlaşılır; kilit, kademe ve stok resmin üstünde görünür.
- `v0.14.0`: Zamana karşı kipinde önünde üç hayalet rakip var, sırayla geçersin. Kaydıkça arka tekerlerden beyaz, sarı ve kırmızı kıvılcım çıkar. Yarış bitince hemen yeniden başlatmak artık jetonları silmez, kazanılan madalya da yazılır; silinmiş jetonlar madalyalara göre geri gelir.
- `v0.14.1`: arabaların güneşin tersine uzanan gölgesi var, artık yolun üstünde yüzer gibi durmazlar. Asfaltta hafif bir doku görünür. Güneşi Kovala kipinde güneş battıkça gölge silinir. Zayıf cihazda ikisi de kendiliğinden kapanır, oyun yavaşlamaz.

## Lisans

Kod MIT. Bkz. [LICENSE](LICENSE).

three.js 0.160.0 (`three/`): three.js yazarları, MIT. Bkz. `three/LICENSE`.

Müzik: "Sketchbook 2024-09-22", Abstraction (Tallbeard Studios), [FREE Music Loop Bundle](https://tallbeard.itch.io/music-loop-bundle), CC0. Ayrıntı: `muzik/KAYNAK.txt`.

Araba modelleri: Kenney, [Car Kit](https://kenney-assets.itch.io/car-kit), CC0. Ayrıntı: `model/KAYNAK.txt`.

Ağaç, çalı ve kayalar: BOOM, [Poly Forest](https://boomstudio.itch.io/poly-forest), CC0. Ayrıntı: `model/KAYNAK.txt`.

Tribün, tabela, lastik duvarı ve öteki pist kenarı nesneleri: Kayque Rotondo, [Race Track & Street Props](https://kkyqr.itch.io/race-track-street-props-low-poly-3d) ve [Retro Town Buildings](https://kkyqr.itch.io/retro-town-buildings-low-poly-3d), CC0. Ayrıntı: `model/KAYNAK.txt`.

Motor sesi: NOX SOUND, [Essentials Series](https://nox-sound-design.itch.io/essentials-series-sfx-nox-sound); lastik kayması (Landeplage) ve çarpma: Kenney, [Starter Kit Racing](https://github.com/KenneyNL/Starter-Kit-Racing), CC0. Ayrıntı: `ses/KAYNAK.txt`.

Pist müzikleri: NewC, [Spacewave](https://newc-42.itch.io/spacewave), CC0. Ayrıntı: `muzik/KAYNAK.txt`.
