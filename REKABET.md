# Kızıl Viraj — rakip ve yorum araştırması, tasarım kararları (18 Aralık 2026)

Süreç: `_ortak\REKABET-INCELEMESI.md` adım 2-3 (yapımdan önce), 4b ve 6b (ilk günden).
Ölçümler **[ölçüm]**, yorumlarım **[yargı]** diye ayrıldı.

Araştırma bir alt ajanla yapıldı: WebSearch ve sayfa okuma, giriş yok.
- Tarih 2026-12-18.
- Steam yorum JSON'u açılamadı. Yorumlar her oyunun topluluk sayfasındaki ilk 10 "en çok oy alan" yorumdan okundu; bu örneklem olumluya çarpık olabilir.
- itch.io'da yalnız Varooom 3D'nin yorumları okunabildi.
- Toplam yaklaşık 60 yorum; **örneklem küçük**.

## 1. Referans
- Kullanıcının verdiği tür: "yarış oyunları"; ayrıca `BESINCI-GRUP.md`'deki three.js araç düellosu paylaşımı (threads.com/@_willdecker_). Paylaşımın kendisi açılmadı.
- O paylaşımdan alınan fikir dersleri:
  - toz bulutu arkadakinin görüşünü kapatır;
  - iki kişilik düello;
  - havada direksiyon yok (pistlerimiz düz olduğu için uygulanmadı);
  - dalga dalga iyileştirme.

## 2. Rakipler

| Rakip | Platform, fiyat | Döngü ve içerik | İlerleme | Puan / yorum | Kaynak | Durum |
|---|---|---|---|---|---|---|
| PolyTrack | itch.io HTML5, ücretsiz | Low-poly zamana karşı, döngü ve atlayış, pist düzenleyici, R ile yeniden | Topluluk pistleri, haftalık pist | 4,7/5, 735 | kodub.itch.io/polytrack | Yalnız sayfası |
| Drift Hunters | itch.io HTML5, ücretsiz | Drift puanı, para, araç ayarı; Space el freni, C kamera | 25+ araç, 10 pist | 4,5/5, 218 | ilyakaminetsky.itch.io/drift-hunters | Yalnız sayfası |
| Varooom 3D | itch.io HTML5, ücretsiz | Aşamalı yarış, süre rekoru, turbo | Aşamalar | 4,7/5, 24 | gvaliente.itch.io/varooom-3d | Sayfası ve ~10 yorum |
| Scia | CrazyGames, ücretsiz | Üstten F1; zamana karşı 36 pist + hayalet; kariyer | Terfi, garaj | 9,0/10, 1227 oy | crazygames.com/game/scia | Yalnız sayfası |
| Night City Racing | CrazyGames, ücretsiz | 4 yapay zekâ rakip, 16 pist, NOS | 10 araç | 8,7/10, 1,09 milyon oy | crazygames.com/game/night-city-racing | Yalnız sayfası |
| Real Cars Extreme Racing | CrazyGames, ücretsiz | Kariyer, zamana karşı, 2 kişilik bölünmüş ekran | 30 araç, 180 pist | 8,7/10, 28398 oy | crazygames.com/game/real-cars-extreme-racing | Yalnız sayfası |
| art of rally | Steam, ~12,49 $ | Üstten ralli, el freniyle kaydırma, günlük tablo | 91 etap | %93, 4121 | store.steampowered.com/app/550320 | Sayfası ve 10 yorum |
| Horizon Chase Turbo | Steam (satıştan kalkmış) | 80-90'lar arcade, 4 kişi aynı ekran | 109 pist, 31 araç | %87, 2334 | store.steampowered.com/app/389140 | Sayfası ve 10 yorum |
| Inertial Drift | Steam, ~12,49 $ | Çift çubuk drift, bölünmüş ekran | 16 araç | %84, 1352 | store.steampowered.com/app/1184480 | Sayfası ve 10 yorum |
| Absolute Drift | Steam, ~8,55 $ | Minimalist drift, hayalet, liderlik tablosu | 6 araç, 34 seviye | %89, 1602 | store.steampowered.com/app/320140 | Sayfası ve 10 yorum |
| Super Woden GP | Steam, 4 $ | Üstten 90'lar yarışı, 4 kişi aynı ekran | 70+ araç | %84, 359 | store.steampowered.com/app/1534180 | Sayfası ve 10 yorum |

- **Tarayıcıda oynanan rakip yok.** iframe adresleri sayfa metninde görünmedi.
  - Önceki incelemelerde itch.io (Unity/Godot) oyunlarının bu makinede başsız tarayıcıda başlatılamadığı görüldü.
  - Bu yüzden rakip satırları sayfa ve yorum okumasına dayanıyor.

## 3. Oyuncu yorumları (~60, kaba sayılar)

| | Madde | Kaç yorumda | Kaynak |
|---|---|---|---|
| Övülen | Müzik ve ses | ~14 | art of rally, Inertial Drift, Absolute Drift, Super Woden GP, Varooom 3D |
| Övülen | Drift ve araç hissi, ağırlık aktarımı, "kolay öğrenilir, zor ustalaşılır" | ~8 | art of rally, Inertial Drift, Absolute Drift |
| Övülen | Görsel stil | ~8 | art of rally, Inertial Drift, Super Woden GP |
| Övülen | Aynı ekranda birlikte oynamak | ~6 | Horizon Chase Turbo, Super Woden GP, Inertial Drift |
| Şikâyet | Kamera: gecikme, sıkı takip, mide bulantısı | ~4 | art of rally, Super Woden GP, Varooom 3D |
| Şikâyet | Kontrol: kayma, yavaş tepki, tuş ayarı yok | ~4 | aynı |
| Şikâyet | Yapay zekâ: öngörülebilir, çarpışmasız | ~2 | Super Woden GP, Inertial Drift |
| İstek | Hayalet, çok oyunculu, arkadan kamera, geri vites tuşu | 1-2'şer | Absolute Drift, Varooom 3D, Inertial Drift |
| Bırakma | İlk saatlerde kontrol hayal kırıklığı; tekrar ve kısa bitiş | 3-4 | art of rally, Inertial Drift, Super Woden GP |

## 4. Tasarım kararları (hangi dersi aldım, hangi şikâyetten kaçındım)

| Ders / şikâyet | Kızıl Viraj'daki karşılığı |
|---|---|
| Ses ve müzik en çok övülen şey | Kodla üretilen motor sesi: vitese göre devir, gaz filtresi. Lastik cıyaklaması, rüzgâr, çarpma gümbürtüsü. Gün batımı synth döngüsü (96 vuruş/dk), ayrı açılıp kapanır (M). |
| İlk dakikada kontrol hayal kırıklığı | Arcade tutuş: denge yardımı, hızla daralan direksiyon. Klavye direksiyonu yumuşatıldı (görünüm ve testler aynı `keySteer` işlevini kullanıyor). 3 sn saplanınca otomatik piste dönüş. |
| Kamera şikâyeti | Yumuşak takip: konumda üstel sönüm. Kayarken kamera hız yönüne yarı dönüp kayışı gösteriyor. FOV hızla 62°'den 78°'ye. C ile yakın/uzak. Sarsıntı yalnız çarpmada ve kısa. |
| Kayma ve doğru çizgi ödüllensin (görev tanımı) | El freniyle kayma puanı. Temiz biten kaymada süreye bağlı itiş (motor %35 güçlü). Çarpma ya da yol dışı kaymayı siler. |
| Hayalet tekrar oynatır | Zamana karşıda pistin en iyi turu hayalet olarak kaydedilip yarı saydam araçla gösteriliyor. Gösterge hayalete göre farkı ± işaretiyle veriyor; renk tek bilgi değil. |
| Aynı ekran güçlü satış noktası | İki kişi aynı klavyede (WASD + Boşluk / Oklar + Sağ Shift), üst/alt bölünmüş ekran, oyun kolu desteği. Ölçümde 60 kare/sn. |
| Yapay zekâ adil olsun | Yapay zekâ oyuncuyla aynı fizik ve girdi yolunu kullanıyor, hile yok. Lastik bandı en çok ±0,03 beceri. Üç zorluk. |
| Toz ve iz en çok övülen efekt | Yol dışında tema renginde toz, kayarken açık duman, kalıcı lastik izi (halka tampon, 2400 parça). |

## 5. Görsel yön (6b) ve okunurluk (4b)

**Sanat yönü:** "Akşam kıyı yolu". Low-poly ve toon gölgeli dünya, mor-turuncu gün batımı gradyanı ve gren, sıcak alçak güneş ile soğuk mor dolgu ışığı, sisle mora dönen dağ siluetleri.
- Ders alınan rakipler:
  - art of rally: sade şekil dili ve tek ışık ruh hali;
  - Horizon Chase Turbo: doygun gün batımı gökyüzü ve renk paleti;
  - Absolute Drift: lastik izinin görsel ödül olması.
- Görsel kopyalanmadı.
- Diğer oyunlardan ayrışma: Pırpır siluet ve sis, Minik Kıyamet gündüz şehir, Cep Ligi ise low-poly toon ama gündüz yeşil saha. Burada akşam moru/turuncusu ve koyu asfalt baskın.

**Palet** (tek yerde, görünüm kodundaki `PAL`; CSS değişkenleri aynı değerlerle):

| Rol | Renk |
|---|---|
| Gök üst | `#3a2a66` |
| Gök orta | `#7a4a8a` |
| Ufuk | `#f08a5d` |
| Güneş | `#ffd89a` |
| Sis | `#c9776e` |
| Asfalt | `#3b3552` |
| Çizgi ve kerb | `#f3e6d0` ve `#e0533f` |
| Arayüz zemini | `#1e1632` |
| Metin | `#fff4e6` |
| İkincil metin | `#cdbfe6` |
| Vurgu (yalnız önemli şey: seçili kart, BAŞLA, kayma puanı, rekor) | `#ffd166` |
| Araçlar (oyuncu 1, oyuncu 2, rakipler) | `#2ec4b6`, `#ff9f1c`, `#e85d75`, `#9b8cff`, `#f4f1de` |

**Kontrast** [ölçüm, WCAG formülüyle hesaplandı]:

| Çift | Oran |
|---|---|
| Metin `#fff4e6` / panel `#1e1632` | 15,9:1 |
| İkincil `#cdbfe6` / panel | 10,0:1 |
| Vurgu `#ffd166` / panel | 12,0:1 |
| BAŞLA yazısı `#2b1d12` / `#ffd166` | 11,3:1 |
| Metin / asfalt `#3b3552` (gösterge en kötü durum) | 10,6:1 |
| İkincil / asfalt | 6,7:1 |

- Oyun içi gösterge yazıları sahne üstünde gölgeli. Hız 44 px.
- 960x540'ta en küçük yazı 12 px (ipucu satırı).

**Akış** [yargı, model ölçümüne dayalı]:
- 0-3 sn: geri sayım.
- İlk tur 57-84 sn içinde biter (8 profil).
- Her turda tur süresi bildirimi; son turda "SON TUR".
- Bronz madalya zamana karşıda yaklaşık 3. dakikada; yeni pist 3-7. dakikalarda açılıyor.
- Sakin anlar düzlükler. Yoğun anlar viraj girişi, kayma ve rakiple temas.

## 6. Ölçümler [ölçüm]
- **Çekirdek testleri** (`node test/core.test.mjs`): tümü geçiyor.
  - Pistler 1579 / 1893 / 1876 m. En dar viraj yarıçapı 18-31 m.
  - Araçlar 0-100 km/s 3,1-4,1 sn; azami 197 / 225 / 253 km/s.
  - Yapay zekâ 9 pist-araç birleşiminde 0 çarpma, 0 yol dışı. 4 araçlı yarış belirlenimci.
  - Tur sayımı ters yöne kapalı.
- **Tarayıcı** (başsız Edge, Intel UHD, 960x540): tek kişi ve iki kişi bölünmüş ekran 60 kare/sn (en düşük 59). 19-91 çizim çağrısı, ~31-35 bin üçgen. Konsol hatası 0.
- **Gerçek klavye olaylarıyla** (`test/surucu-klavye.js`, CDP tuş basma/bırakma, 150 sn): 60 kare/sn, hata 0.
  - Model eski fizikte ilk virajda çimene saplandı. Yol dışı cezası (m·1,6·v) hafifletildi, saplanınca piste dönüş eklendi.
- **8 profil:** `test/sonuc/profil8.txt` (bkz. `DEGERLENDIRME.md`).

## 7. Önerilip yapılmayanlar
- Pist düzenleyici (PolyTrack'te var; büyük iş).
- Çevrimiçi hayalet tablosu (dış servis gerektirir; kural dışı).
- Tuş atama ekranı (yorumlarda istek var; orta iş).
- Yapay zekânın birbirinden ve oyuncudan kaçınması (çarpma sayıları yüksek; orta iş).

## 8. Test edilemeyenler
- Gerçek insan oyuncu; oyun kolu; dokunmatik düğmeler (yalnız kod yolu var).
- Ses (başsız tarayıcı sessiz çalışıyor).
- Rakiplerin hiçbiri oynanmadı.
