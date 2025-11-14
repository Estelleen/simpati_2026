function showPage(pageId) {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active");
  });
  document.getElementById(pageId).classList.add("active");

  // navbar
  const navbar = document.getElementById("navbar");
  if (pageId === "home") {
    navbar.style.display = "none";
  } else {
    navbar.style.display = "block";
  }

  // scroll ke atas tiap ganti halaman
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// cek nama
document.getElementById("checkForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const inputNama = document.getElementById("namaInput").value.trim();
  const errorMsg = document.getElementById("errorMsg");
  const user = panitiaData.find(
    (p) => p.nama.toLowerCase() === inputNama.toLowerCase()
  );

  if (user) {
    errorMsg.textContent = "";
    displayDivisiDetail(user);
  } else {
    errorMsg.textContent =
      "Nama tidak ditemukan. Pastikan nama sudah benar dan lengkap.";
  }
});

function displayDivisiDetail(user) {
  document.getElementById(
    "welcomeMsg"
  ).innerHTML = `🎉 Yeay!!, <strong>${user.nama}</strong>!`;
  document.getElementById("userInfo").innerHTML = `
    <div class="user-card">
      <p><strong>Posisi Kamu:</strong> ${user.posisi}</p>
      <p><strong>Divisi Kamu:</strong> ${user.divisi}</p>
    </div>
  `;

  const divisiMembers = panitiaData
    .filter((p) => p.divisi === user.divisi && p.nama !== user.nama)
    .sort(
      (a, b) => urutanPosisi.indexOf(a.posisi) - urutanPosisi.indexOf(b.posisi)
    );

  const listContainer = document.getElementById("divisiList");
  listContainer.innerHTML = "";
  document.getElementById("divisiName").textContent = user.divisi;

  divisiMembers.forEach((m) => {
    listContainer.innerHTML += `
      <div class="panitia-item">
        <p><strong>${m.nama}</strong></p>
        <p>Posisi: <em>${m.posisi}</em></p>
      </div>`;
  });

  showPage("detail");
}

// === LINK WA ===
const waLink = "https://chat.whatsapp.com/XXXXX"; // ganti link WA kamu di sini

// === SELURUH PANITIA DALAM CARD PER DIVISI ===
function showAllPanitia() {
  const container = document.getElementById("divisi-container");
  container.innerHTML = "";

  const divisiMap = {};
  panitiaData.forEach((orang) => {
    if (!divisiMap[orang.divisi]) divisiMap[orang.divisi] = [];
    divisiMap[orang.divisi].push(orang);
  });

  for (const [divisi, anggota] of Object.entries(divisiMap)) {
    const section = document.createElement("div");
    section.classList.add("divisi-section");

    const title = document.createElement("h3");
    title.classList.add("divisi-title");
    title.textContent = divisi;
    section.appendChild(title);

    anggota.sort(
      (a, b) => urutanPosisi.indexOf(a.posisi) - urutanPosisi.indexOf(b.posisi)
    );

    const cardsContainer = document.createElement("div");
    cardsContainer.classList.add("cards-container");

    anggota.forEach((orang) => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
        <h3>${orang.nama}</h3>
        <p>${orang.univ || "-"}</p>
        <p class="posisi">${orang.posisi}</p>
      `;
      cardsContainer.appendChild(card);
    });

    section.appendChild(cardsContainer);
    container.appendChild(section);
  }

  showPage("all");
}

// home
document.addEventListener("DOMContentLoaded", () => {
  showPage("home"); // mulai dari halaman cek nama (tanpa navbar)
});
