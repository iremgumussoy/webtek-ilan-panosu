const ILANLAR = [
  {
    id: 1,
    baslik: "Ön Yüz Geliştirme Stajyeri",
    kurum: "Anadolu Yazılım A.Ş.",
    tur: "Staj",
    alan: "on-yuz",
    alanAdi: "Ön yüz",
    konum: "İstanbul / Hibrit",
    sonTarih: "2026-12-28"
  },
  {
    id: 2,
    baslik: "Junior Arka Uç Geliştirici",
    kurum: "Marmara Bulut Teknolojileri",
    tur: "Tam Zamanlı",
    alan: "arka-uc",
    alanAdi: "Arka uç",
    konum: "Ankara / Uzaktan",
    sonTarih: "2027-01-10"
  },
  {
    id: 3,
    baslik: "Veri Analitiği Stajyeri",
    kurum: "Ege Veri Sistemleri",
    tur: "Staj",
    alan: "veri",
    alanAdi: "Veri",
    konum: "İzmir / Ofis",
    sonTarih: "2026-12-30"
  },
  {
    id: 4,
    baslik: "Sistem ve Ağ Destek Uzmanı",
    kurum: "Kuzey Altyapı Bilişim",
    tur: "Yarı Zamanlı",
    alan: "sistem",
    alanAdi: "Sistem",
    konum: "Bursa / Hibrit",
    sonTarih: "2027-01-15"
  },
  {
    id: 5,
    baslik: "Web Arayüz Tasarım ve Kodlama",
    kurum: "Poyraz Dijital",
    tur: "Staj",
    alan: "on-yuz",
    alanAdi: "Ön yüz",
    konum: "Uzaktan",
    sonTarih: "2027-01-05"
  },
  {
    id: 6,
    baslik: "API ve Mikroservis Stajyeri",
    kurum: "Doruk Finans Teknolojileri",
    tur: "Staj",
    alan: "arka-uc",
    alanAdi: "Arka uç",
    konum: "İstanbul / Ofis",
    sonTarih: "2027-01-12"
  }
];

const ilanListesi = document.querySelector("#ilanlar");
const durumMetni = document.querySelector("#durum");
const alanFiltre = document.querySelector("#alan-filtre");
const aramaKutusu = document.querySelector("#arama");
const formAlanSecimi = document.querySelector("#ilgi-alani");

// Veriden güvenli DOM öğesi üretme (XSS koruması: innerHTML yerine createElement + textContent)
function ciz(kayitlar) {
  ilanListesi.replaceChildren();

  if (kayitlar.length === 0) {
    durumMetni.textContent = "Aramanıza uygun açık ilan bulunamadı.";
    return;
  }

  durumMetni.textContent = `Toplam ${kayitlar.length} açık ilan gösteriliyor.`;

  const torba = document.createDocumentFragment();

  for (const ilan of kayitlar) {
    const li = document.createElement("li");
    li.className = "ilan-karti";
    li.dataset.id = ilan.id;
    li.dataset.alan = ilan.alan;

    const ustDiv = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.textContent = ilan.baslik;

    const kurumP = document.createElement("p");
    kurumP.className = "ilan-kurum";
    kurumP.textContent = ilan.kurum;
    ustDiv.append(h3, kurumP);

    const etiketDiv = document.createElement("div");
    etiketDiv.className = "ilan-etiketler";

    for (const metin of [ilan.alanAdi, ilan.tur, ilan.konum]) {
      const span = document.createElement("span");
      span.className = "etiket";
      span.textContent = metin;
      etiketDiv.append(span);
    }

    const tarihSmall = document.createElement("small");
    tarihSmall.textContent = `Son Başvuru: ${ilan.sonTarih}`;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ilan-sec-btn";
    btn.textContent = "Bu İlana Başvur";

    li.append(ustDiv, etiketDiv, tarihSmall, btn);
    torba.append(li);
  }

  ilanListesi.append(torba);
}

function filtrele() {
  const secilenAlan = alanFiltre.value;
  const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");

  const suzulen = ILANLAR.filter((ilan) => {
    const alanUygun = secilenAlan === "hepsi" || ilan.alan === secilenAlan;
    const metinUygun =
      ilan.baslik.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.kurum.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.konum.toLocaleLowerCase("tr").includes(aranan);

    return alanUygun && metinUygun;
  });

  ciz(suzulen);
}

// Alan seçimi değiştiğinde anında filtrele
alanFiltre.addEventListener("change", filtrele);

// Arama kutusunda geciktirmeli (debounce - 250 ms) filtreleme
let aramaZamani;
aramaKutusu.addEventListener("input", () => {
  clearTimeout(aramaZamani);
  aramaZamani = setTimeout(filtrele, 250);
});

// Olay delegasyonu: kapsayıcı ul dinlenir, closest("li") ile ilgili kart bulunur
ilanListesi.addEventListener("click", (e) => {
  const secBtn = e.target.closest(".ilan-sec-btn");
  if (!secBtn) return;

  const satir = secBtn.closest("li");
  if (!satir) return;

  formAlanSecimi.value = satir.dataset.alan;
  document.querySelector("#basvuru-bolumu").scrollIntoView({ behavior: "smooth" });
});

// Sayfa ilk açıldığında tüm ilanları bas
ciz(ILANLAR);