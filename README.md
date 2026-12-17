# Staj ve İş İlanı Panosu

**Hazırlayan:** İrem Gümüşsoy
**Canlı site:** https://iremgumussoy.github.io/webtek-ilan-panosu/

ISE-201 Web Teknolojileri dönem ödevi. İlanları listeleyen, alana ve arama metnine göre süzen, ilgilendiğim ilanları kendi listeme ekleyebildiğim ve başvuru formu içeren bir sayfa.

## Adım adım ne yaptım

**Adım 0 – Depo ve yayın.** GitHub'da herkese açık `webtek-ilan-panosu` deposunu açtım ve Pages'i `main` dalından yayına aldım.

**Adım 1 – Sayfa iskeleti.** `index.html`'i anlamsal etiketlerle (`header`, `nav`, `main`, iki `section`, `footer`) yazdım. İlanlar ve başvuru bölümleri için ayrı başlıklar ve menü bağlantıları koydum.

**Adım 2 – Başvuru formu.** Ad soyad, e-posta, telefon, bağlantı, ilgi alanı ve onay kutusundan oluşan formu yazdım. Telefon `05` ile başlayan 11 rakam olmalı. `form.js` ile gönderince sayfa yenilenmiyor, "Başvurunuz alındı." yazıyor ve form temizleniyor.

**Adım 3 – Renk teması.** Renkleri `stil.css`'te CSS değişkenleriyle tanımladım. Ana renk, `--ton` değişkeninden `hsl` ile üretiliyor.

**Adım 4 – Duyarlı yerleşim.** İlan kartlarını `auto-fit` ve `minmax` ile ızgaraya koydum. Telefonda tek sütun, geniş ekranda birden fazla sütun oluyor.

**Adım 5 – İlanları dosyadan getirmek.** İlanları `ilanlar.json` dosyasına koydum ve `app.js`'te `fetch` ile okuyup kart olarak çizdim. Sunucu hata verirse `yanit.ok` kontrolüyle hatayı yakalayıp `#durum` alanında gösteriyorum. Hocanın verdiği listeye iki ilan ekledim.

**Adım 6 – Süzgeç ve arama.** Alan seçim kutusu ve arama kutusu ekledim. İkisi birlikte çalışıyor: seçilen alana uyan ve pozisyon ya da firma adında aranan metin geçen ilanlar kalıyor. Hiç ilan kalmazsa "Gösterilecek ilan yok." yazıyor.

**Adım 7 – Başvuracaklarım listesi.** Her kartta "Listeme ekle / Listemden çıkar" düğmesi var. Seçtiğim ilanların numaraları tarayıcının `localStorage`'ında saklanıyor, bu yüzden sayfayı yenileyince liste kaybolmuyor. Başlığın yanında listedeki ilan sayısı görünüyor.

**Adım 8 – Modüllere bölmek.** Veriyi getiren kodu `veri.js` dosyasına taşıdım ve `app.js`'ten `import` ile kullanıyorum. `index.html`'de betiği `type="module"` olarak yükledim.

## Yapay zekâ kullanımı

Yapay zekâ olarak Claude'u kullandım.

- Adım 5–8'de kodun ne yaptığını satır satır açıklattım. `app.js`'teki boşlukları doldurma, süzgeç fonksiyonu, `localStorage` ve olay delegasyonu ile modüllere bölme kodlarını onun önerdiği şekilde yazdım ve çalıştırarak denedim.
- Git komutlarını (add, commit, push) ve VS Code'da dosya oluşturmayı onunla birlikte adım adım yaptım.
