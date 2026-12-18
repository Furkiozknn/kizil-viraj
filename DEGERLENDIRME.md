# Kızıl Viraj — Değerlendirme (18 Aralık 2026, ilk prototip)

Süreç: `_ortak\DEGERLENDIRME.md`. Ölçümler **[ölçüm]**, yorumlarım **[yargı]** diye ayrıldı.
Rakip ve yorum araştırması `REKABET.md`'de.

## 0. Gerçekten çalıştırınca görülen davranış [ölçüm]
- **Ortam:** başsız Edge, Intel UHD, 960x540 ve 1280x720.
- **Kare hızı:** tek kişi ve iki kişi bölünmüş ekran 60 kare/sn (en düşük 59). 19-91 çizim çağrısı, ~31-35 bin üçgen.
  - 2 dakikalık sürekli kayma testinde (Bağ Yolu, 4 araç) kare hızı çoğunlukla 60'tı. 88. saniyede bir kez 33-40'a düştü, sonra 60'a döndü.
  - 3 dakikalık klavye testinin sonunda 27 ölçüldü (en düşük 22). Nedeni belirlenemedi; aynı anda başka oturumların tarayıcı testleri çalışıyordu.
  - İz tamponunun her izde tümüyle GPU'ya gönderilmesi düzeltildi: artık karede bir kez, yalnız değişen aralık gidiyor.
- **Gerçek klavye olaylarıyla model sürüş (180 sn, düzeltmeden sonra):** ilk tur 1:57,95, 16 çarpma, 65 sn yol dışı, 524 kayma puanı.
  - CDP üzerinden her karar ~0,3-0,4 sn gecikmeyle gidiyor; bu insan tepkisinden yavaş. Sürüş hissinin ölçüsü olarak profil benzetimi esas alındı.
- **Konsol:** ilk açılışta iki hata vardı (motor sesinde NaN, MeshToonMaterial'da geçersiz flatShading). İkisi de düzeltildi; şimdi hata 0.
- **İlk görünüm:**
  - Yol şeridi alttan bakılınca görünmüyordu: yüz yönü ters, çift yüzlü yapıldı.
  - Yol dışındaki toz kamerayı kaplıyordu: boyut ve oran küçültüldü.
- **Gerçek klavye olaylarıyla** (CDP tuş basma/bırakma, `test/surucu-klavye.js`):
  - İlk sürümde model ilk virajda çimene saplandı, 146 sn'de tur atamadı. Çimen sürtünmesi (m·1,6·v) arabayı neredeyse durduruyordu.
  - Düzeltmeler: sürtünme m·0,32·v, çimen tutuşu 0,72. 3 sn saplanınca araç otomatik olarak piste geri konuyor.

## 1. Rakipler
`REKABET.md` bölüm 2: 11 rakip; 6'sı tarayıcı, 5'i Steam. Hiçbiri oynanmadı; sayfa ve yorum okundu.

## 2. Rakiplerle karşılaştırma (10 üzerinden) [yargı]

| Ölçüt | Kızıl Viraj | Tarayıcı ortalaması (Drift Hunters, Scia, Night City) | Steam küçük arcade (Absolute Drift, Super Woden GP) |
|---|---|---|---|
| Araç hissi | 6 | 6 | 8 |
| Hız duygusu (kamera, FOV, ses) | 6 | 5 | 8 |
| İçerik (pist, araç) | 3 | 7 | 8 |
| İlerleme | 4 | 7 | 7 |
| Görsel kimlik | 7 | 5 | 8 |
| Ses ve müzik | 5 | 4 | 8 |
| Aynı ekranda iki kişi | 7 | 5 | 7 |
| Hayalet ve tekrar | 7 | 5 | 7 |
| Yapay zekâ | 4 | 5 | 5 |
| Erişim (kurulumsuz, hafif, Türkçe) | 9 | 7 | 4 |

**Üstün olabileceğimiz yer:** kurulumsuz, reklamsız, zayıf GPU'da 60 kare/sn, iki kişi aynı klavyede, Türkçe.
- Tarayıcı rakiplerinde reklam ve satın alma var; Night City'de 10 aracın 8'i satın alınıyor (sayfa).

## 3. Oynanış simülasyonu: 8 profil [ölçüm, model]
**Model:** klavye oyuncusu.
- Yapay zekânın önerisini tepki gecikmesiyle (0,15-0,35 sn) dijital tuşa çevirir.
- Direksiyon eşiklidir ve oyundaki `keySteer` ile yumuşar.
- Kısa hatalar yapar: direksiyonu bırakma ya da fazla çevirme.
- Pratikle gelişmez; bu yüzden gerçek oyuncudan karamsardır.

Dosya: `test/sonuc/profil8.txt`.

| Profil | Süre | İlk tur | Madalya puanı | Açılan pist / araç | Not |
|---|---|---|---|---|---|
| Sıradan | 10 dk | 63 sn | 3/9 | 3 / 2 | Bronzlar 3., 7. ve 10. dakikada |
| Acemi | 6 dk | 84 sn | 0/9 | 1 / 1 | Bronz yok; 58 sn yol dışı |
| Hırslı | 15 dk | 59 sn | 5/9 | 3 / 3 | Gümüşler 6. ve 10. dakikada |
| Hikâye (yarış) | 12 dk | 66 sn | 0/9 | 1 / 1 | Yarışlarda 90 çarpma; kazanamadı |
| Keşifçi (karışık) | 12 dk | 71 sn | 2/9 | 3 / 2 | 2 galibiyet |
| Yoğun (yarış) | 10 dk | 58 sn | 2/9 | 3 / 2 | 2 galibiyet |
| Telefon | 4 dk | 72 sn | 0/9 | 1 / 1 | Kısa oturum, ilk tur bitti |
| Yayıncı (yarış) | 10 dk | 60 sn | 2/9 | 3 / 2 | 2 galibiyet |

**Ayar geçmişi** (aynı model, aynı tohum):
- İlk rakip becerisi (Orta 0,92-0,975) ile yarış profillerinin hiçbiri madalya alamadı.
- Bronz eşiği 1,18×referans iken 15 dakikada hiç madalya yoktu.
- Şimdiki değerler:
  - Varsayılan rakip Kolay (0,56-0,66).
  - Kolay rakipte birincilik bronz, Orta'da gümüş, Zor'da altın.
  - Madalya eşikleri 1,03 / 1,13 / 1,30 × yapay zekâ referans turu.
  - Kartal 2 puanda, Boğa 5 puanda açılıyor.

## 4. Puanlar [yargı]

| Profil | Puan |
|---|---|
| Sıradan | 6 |
| Acemi | 4 |
| Hırslı | 6 |
| Hikâye | 4 |
| Keşifçi | 5 |
| Yoğun | 6 |
| Telefon | 4 |
| Yayıncı | 6 |

**Genel: 5,1.**
- Hikâye yok; dokunmatik denenmedi.
- Yapay zekâ çarpışmaktan kaçınmıyor: yarış profillerinde 23-90 çarpma.

## 2b. Varsayımsal harcama senaryosu
1. **Satılabilecek şey:** yalnız erken açılan araç (Kartal, Boğa). Pistler bronzla açıldığı için satılacak bekleme yok.
   - Boğa en hızlı araç; bu "güç satar".
   - Tur süreleri yakın: yapay zekâ referansı Liman'da Serçe 42,7, Kartal 41,9, Boğa 42,3 sn. Fark küçük.
2. **Üç düzey** (aynı beceri, sıradan profil, 40 dk):

| | Bedava | Az harcayan (Kartal'ı hemen alır) | Bol harcayan (hepsi açık) |
|---|---|---|---|
| İlk açılım | 3. dk Bağ Yolu, 6,8. dk Kartal [ölçüm] | 0. dk Kartal | 0. dk her şey |
| Tüm içerik | 3 pist 6,8. dakikada; Boğa 40 dk'da açılmadı (3/9 puan) [ölçüm] | Aynı; Boğa yine madalyaya bağlı | Hemen |
| Yeni bir şey açılmadan en uzun süre | ~29 dk (11,2 → 40. dk) [ölçüm] | Aynı | — |
| Oyun bitince kalan | Altın madalyalar, rekor ve hayalet | Aynı | Aynı; beceri hâlâ belirleyici |

3. **Yanıtlar:**
   - Bedava oynayan 3 pistin hepsine 7 dakikada ulaşıyor.
   - Boğa için 5 puan, yani gümüş düzeyi gerekiyor. Gelişmeyen model buna 40 dakikada ulaşamadı.
   - Gerçek oyuncu pratikle gelişir [yargı]. Yine de bu bir duvar adayı.
   - Harcama bu oyunda süreyi değil yalnız araç seçimini değiştirir. Madalya ve rekor beceriye bağlı.
   - Alım isteği doğuracak an: altın için uğraşırken "daha hızlı araçla olur mu" düşüncesi [yargı].
4. **Tasarıma çeviri (uygulandı):** araç eşikleri 3/6'dan 2/5'e indirildi.
   - Sıradan profil Kartal'ı 6,8. dakikada aldı; önceki eşikte 39. dakikadaydı.
   - Gerçek insanın gerçek parayla davranışı test edilemez.

## 5. Bilinen eksikler
- Yapay zekâ diğer araçlardan kaçınmıyor; kalabalık başlangıçta çok temas oluyor.
- İçerik az: 3 pist, 3 araç; pistler düz (yükselti yok).
- Tuş atama ekranı yok.
- Kamera aracın hemen arkasındaki rakibi göstermiyor; yakın rakip kameranın önüne girebiliyor.

## 6. Yapılamayan testler
- Gerçek insan, oyun kolu, dokunmatik.
- Ses (başsız tarayıcı sessiz çalışıyor).
- Rakip oyunlar.
