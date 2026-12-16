// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];

const ANAHTAR = "basvuracaklarim";

// localStorage'dan listeyi okur. Hiç yoksa ya da bozuksa boş liste döner.
function listeyiOku() {
  try {
    const veri = JSON.parse(localStorage.getItem(ANAHTAR));
    return Array.isArray(veri) ? veri : [];
  } catch {
    return [];
  }
}

function listeyiYaz(liste) {
  localStorage.setItem(ANAHTAR, JSON.stringify(liste));
}

let basvuracaklarim = listeyiOku();

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}
// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.textContent = basvuracaklarim.includes(ilan.id) ? "Listemden çıkar" : "Listeme ekle";

  li.append(baslik, firma, bilgi, aciklama, dugme);
  
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    // Sunucu 404, 500 gibi bir hata kodu döndürdüyse fetch yine de "başarılı" sayılır;
    // yanit.ok bunu bizim için kontrol eder.
    if (!yanit.ok) throw new Error("Sunucu hatası: " + yanit.status);

    ilanlar = await yanit.json(); // gövde de asenkron okunur, await şart

    suz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}
// Seçili alana ve aranan metne uyan ilanları bulur, çizer.
function suz() {
  const alan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const sonuc = ilanlar.filter((ilan) => {
    const alanUyar = alan === "" || ilan.alan === alan;
    const metinUyar =
      ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr").includes(aranan);
    return alanUyar && metinUyar;
  });

  ciz(sonuc);
}
$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);
// Olay delegasyonu: kartlara tek tek değil, listenin kendisine tek dinleyici.
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;

  const id = Number(dugme.closest(".kart").dataset.id);

  if (basvuracaklarim.includes(id)) {
    basvuracaklarim = basvuracaklarim.filter((x) => x !== id);
  } else {
    basvuracaklarim = [...basvuracaklarim, id];
  }

  listeyiYaz(basvuracaklarim);
  dugme.textContent = basvuracaklarim.includes(id) ? "Listemden çıkar" : "Listeme ekle";
  sayaciGuncelle();
});

sayaciGuncelle();
baslat();