// Bölümleri sırayla sayfaya ekler ve dil düğmesini çalıştırır.
const dosyalar = ["anasayfa.html", "hakkimda.html", "ilgi-alanlari.html", "projeler.html", "iletisim.html"];
let dil = "tr";

async function sayfayiHazirla() {
  const alan = document.querySelector("#icerik");
  try {
    const yanitlar = await Promise.all(dosyalar.map(dosya => fetch(dosya)));
    if (yanitlar.some(yanit => !yanit.ok)) throw new Error("Bölüm yüklenemedi");
    const bolumler = await Promise.all(yanitlar.map(yanit => yanit.text()));
    alan.innerHTML = bolumler.join("\n");
    if (dil === "en") {
      alan.querySelectorAll("[data-tr][data-en]").forEach(oge => {
        if (oge.tagName === "H1") oge.innerHTML = oge.dataset.en;
        else oge.textContent = oge.dataset.en;
      });
    }
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  } catch (hata) {
    alan.textContent = "Sayfa yüklenemedi. Lütfen tekrar deneyin.";
    console.error(hata);
  }
}

document.querySelector(".lang").addEventListener("click", () => {
  dil = dil === "tr" ? "en" : "tr";
  document.documentElement.lang = dil;
  document.querySelectorAll("[data-tr][data-en]").forEach(oge => {
    if (oge.tagName === "H1") oge.innerHTML = oge.dataset[dil];
    else oge.textContent = oge.dataset[dil];
  });
  const dugme = document.querySelector(".lang");
  dugme.textContent = dil === "tr" ? "EN" : "TR";
  dugme.setAttribute("aria-label", dil === "tr" ? "Switch to English" : "Türkçeye geç");
  document.title = dil === "tr" ? "Furkan Mete | Portföy" : "Furkan Mete | Portfolio";
});
document.querySelector("#year").textContent = new Date().getFullYear();
sayfayiHazirla();
