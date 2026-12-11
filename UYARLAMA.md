# Uyarlama kaydı

Kaynak: [ncase/remember](https://github.com/ncase/remember), commit `c42502c` (26.08.2022), CC0 1.0. Türkçe çeviri: Oğul Can Yurdakul (özgün depodaki `tr.html`).

## 23 Kasım 2026

### Yapı
- Türkçe sayfa (`tr.html`) ana sayfa (`index.html`) yapıldı. İngilizce özgün sayfa, diğer on iki dil sayfası, bu dillere özgü stil ve yazı tipi dosyaları ile `words/` taslak klasörü kaldırıldı. Diğer diller için özgün siteye bağlantı verildi.
- `translations.txt` yalnızca Türkçe kaydı içerecek biçimde kısaltıldı. `js/comic.js` sayfa dilini dosya adından değil `<html lang>` değerinden okuyor; "aslı İngilizce" bağlantısı özgün siteye gidiyor.
- `<html lang>` değeri `en` kalmıştı, `tr` yapıldı. Paylaşım kartı adresleri bu kopyaya çevrildi.

### Gizlilik
- Sayfadaki iki gömülü YouTube videosu (youtube-nocookie.com) düz bağlantıya çevrildi. Sayfa açılırken üçüncü taraf sunucuya istek gitmiyor.
- Google Fonts çağıran iki stil dosyası (`comic-ar.css`, `comic-fa.css`) Türkçe sayfada kullanılmıyordu, dil dosyalarıyla birlikte kaldırıldı.

### Sesler
- Özgün README'de "Beeps and Boops" (Owdeo) sesi CC BY-NC olarak geçiyor. Depoda hangi dosyanın bu kaynaktan geldiği yazılı değil. README'deki diğer kaynaklarla eşleşmeyen beş arayüz sesi (`button_down`, `button_up`, `slider_down`, `slider_up`, `reset`) bu kaynaktan sayıldı ve ffmpeg ile üretilen sinüs tonlarıyla değiştirildi. Yeni sesler CC0'dır. Eşleştirme çıkarıma dayanır, doğrulanmamıştır.
- Diğer sesler değişmedi. CC BY olanların (Un Chat, Ding!, Typing) atıfları README'de duruyor.

### Metin
- Yazım ve çeviri düzeltmeleri: derslerimde, yaratıcılığı, bilinçli, anıya bağlıdır, zamanlayıcını, ihtiyacım, camiası, çizgi, soruların, takvimde, başlarda, mitokondri, Ebbinghaus'tur, Patreon, Leitner, birkaç, hiçbiriyle, hâlâ, Tabii, İnternet. Çevrilmeden kalmış İngilizce satırlar silindi ya da çevrildi (Question, decay, french, iki tekrar eden cümle).
- "cramming" karşılığı "hızlı anlatım" yerine "son dakika ezberi" yapıldı; "lectures" için "düz anlatım dersler" kullanıldı (panel ve ilgili kart).
- "fun way to learn" karşılığı "eğlenceli bir eğlenme yolu" yerine "eğlenceli bir öğrenme yolu".
- Ebbinghaus cümlesi: özgün metin "most of what you learn" diyor; çeviri "neredeyse tamamını" diyordu, "çoğunu" yapıldı.
- "Aralıklı Tekrarlama" terimi çevirmenin tercihi olarak korundu.

### İçerik
- TinyCards: Duolingo bu uygulamayı 1 Eylül 2020'de kapattı. Karşılaştırma panelindeki TinyCards bölümü yerine uyarlayanın notu kondu; seçenek listesinden, metin içi anmalardan ve bağlantılardan çıkarıldı.
- "Saçma hayran kurguları" panelindeki üç cümle (gerçek bir siyasetçinin adının geçtiği parodi) yerine uyarlama için yazılmış zararsız bir parodi kondu. Bu üç cümle özgün metnin çevirisi değildir.
- Jenerik bölümüne "Uyarlama hakkında" kutusu eklendi (kaynak, çevirmen, uyarlayan, değişikliklerin özeti, eğitim amaçlı olduğu notu).
- Nicky Case'in Patreon ve teşekkür bölümleri yazarın sözü olarak korundu.

### Doğrulanmayanlar
- Çevirinin tamamı özgün metinle cümle cümle karşılaştırılmadı; yalnızca şüpheli görülen yerler karşılaştırıldı.
- README'de kamu malı olarak geçen görsellerin (Rossetti, Le Sueur, NASA, Ebbinghaus) lisans durumu tek tek denetlenmedi.
- Sayfadaki Anki, SuperMemo, NimbleNotes ve Mnemosyne bağlantılarının güncelliği denetlenmedi.

## 7 Aralık 2026 Güncellemesi

- **Çevrimdışı PWA & Erişilebilirlik:** `manifest.webmanifest`, `sw.js`, `role="main"`, 10 görsel için eksik `alt` metinleri ve `CITATION.cff` eklendi.
- **Ayrı Kanıt Notu (5 DOI):** Özgün çizgi anlatının sonuna aralıklı tekrar ve aktif geri getirme literatüründen 5 doğrulanmış kaynak (`10.1037/0033-2909.132.3.354`, `10.1111/j.1467-9280.2006.01693.x`, `10.1126/science.1199327`, `10.1097/ACM.0b013e3182087bef`, `10.1177/1529100612453266`) bağımsız bir kutu olarak eklendi.
- **Üst Gezinme ve Giriş Pusulası:** Çizgi panellere dokunulmadan sayfa üstüne bölüm kısayolları (`#1`, `#2`, `#3`, `#at-kanit-baslik`) ve *"Bu ne · Kimin için · Nasıl kullanılır · Sınır"* yönlendirme şeridi eklendi.

## 8 Aralık 2026 Görsel Güncellemesi

- Özgün çizgi panellere dokunulmadan uyarlayanın üst giriş pusulasına (`assets/img/kapak-levha.jpg`) ve Open Graph kartına (`og-image.png`) Leitner kart kutusu, kum saati ve Ebbinghaus aralıklı tekrar eğrisini gösteren editoryal kapak levhası eklendi.

### 11 Aralık 2026 — Ruhsal Gelişim Atlası Bilimsel Eki ve GitHub Pro Yönetişimi
- Özgün etkileşimli deneyime dokunmadan izole `atlas-bilim.css`, `atlas-veri.js` ve `atlas-bilim.js` modülü eklendi.
- Açık / Sepya / Koyu okuma temaları, `A− / Aa / A+` yazı ölçeği, `/` ve `Ctrl+K` anlık arama, 6 gelişimsel/nörobiyolojik derinlik kartı, 3 kurgusal ÇRS eğitim vakası ve **20 PubMed/Crossref doğrulamalı DOI** kütüphanesi bütünleştirildi.
- `.github/CODEOWNERS`, `.github/copilot-instructions.md` ve otomatik bütünlük doğrulama CI akışı (`.github/workflows/dogrulama.yml`) eklendi.
