const ilanListesi = document.querySelector("#ilanlar");
const durumMetni = document.querySelector("#durum");
const alanFiltre = document.querySelector("#alan-filtre");
const aramaKutusu = document.querySelector("#arama");
const formAlanSecimi = document.querySelector("#ilgi-alani");

let tumIlanlar = [];

function ilanlariGoster(liste) {
  ilanListesi.innerHTML = "";

  if (liste.length === 0) {
    durumMetni.textContent = "Aramanıza uygun açık ilan bulunamadı.";
    return;
  }

  durumMetni.textContent = `Toplam ${liste.length} açık ilan gösteriliyor.`;

  liste.forEach((ilan) => {
    const li = document.createElement("li");
    li.className = "ilan-karti";

    li.innerHTML = `
      <div>
        <h3>${ilan.baslik}</h3>
        <p class="ilan-kurum">${ilan.kurum}</p>
      </div>
      <div class="ilan-etiketler">
        <span class="etiket">${ilan.alanAdi}</span>
        <span class="etiket">${ilan.tur}</span>
        <span class="etiket">${ilan.konum}</span>
      </div>
      <small>Son Başvuru: ${ilan.sonTarih}</small>
      <button type="button" class="ilan-sec-btn" data-alan="${ilan.alan}">Bu İlana Başvur</button>
    `;

    ilanListesi.appendChild(li);
  });
}

function filtrele() {
  const secilenAlan = alanFiltre.value;
  const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");

  const suzulen = tumIlanlar.filter((ilan) => {
    const alanUygun = secilenAlan === "hepsi" || ilan.alan === secilenAlan;
    const metinUygun =
      ilan.baslik.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.kurum.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.konum.toLocaleLowerCase("tr").includes(aranan);

    return alanUygun && metinUygun;
  });

  ilanlariGoster(suzulen);
}

async function ilanlariYukle() {
  durumMetni.textContent = "İlanlar yükleniyor...";
  try {
    const yanit = await fetch("ilanlar.json");
    if (!yanit.ok) {
      throw new Error("Veri dosyası alınamadı.");
    }
    tumIlanlar = await yanit.json();
    ilanlariGoster(tumIlanlar);
  } catch (hata) {
    durumMetni.textContent = "İlanlar yüklenirken bir sorun oluştu.";
  }
}

alanFiltre.addEventListener("change", filtrele);
aramaKutusu.addEventListener("input", filtrele);

ilanListesi.addEventListener("click", (e) => {
  if (e.target.classList.contains("ilan-sec-btn")) {
    formAlanSecimi.value = e.target.dataset.alan;
    document.querySelector("#basvuru-bolumu").scrollIntoView({ behavior: "smooth" });
  }
});

ilanlariYukle();