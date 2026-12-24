// Ganti URL ini dengan URL Web App Google Apps Script setelah deployment.
const SCRIPT_URL = "PASTE_URL_WEB_APP_GOOGLE_APPS_SCRIPT_DI_SINI";

const opening = document.getElementById("opening");
const mainContent = document.getElementById("mainContent");
const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

function getGuestName() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get("to");
  if (name) document.getElementById("guestName").textContent = name.replace(/[<>]/g, "").slice(0, 80);
}

document.getElementById("openInvitation").addEventListener("click", async () => {
  opening.classList.add("fade-out");
  setTimeout(() => {
    opening.classList.add("hidden");
    mainContent.classList.remove("hidden");
    window.scrollTo(0, 0);
  }, 650);
  // Browser biasanya mengizinkan audio setelah interaksi pengguna.
  try {
    music.currentTime = 28;
    await music.play();
    musicToggle.textContent = "♫";
  } catch (error) {
    musicToggle.textContent = "▶";
  }
});

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try { await music.play(); musicToggle.textContent = "♫"; }
    catch (e) { musicToggle.textContent = "▶"; }
  } else {
    music.pause();
    musicToggle.textContent = "▶";
  }
});


// Reveal animation saat bagian halaman mulai terlihat.
const revealTargets = document.querySelectorAll(
  ".section, .event-card, .person, .gift-card, .timeline article, .footer"
);
revealTargets.forEach((element) => element.classList.add("reveal"));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

revealTargets.forEach((element) => revealObserver.observe(element));

// Countdown menuju waktu akad, 19 Maret 2027 pukul 10.00 WIB (UTC+7).
const weddingDate = new Date("2027-03-19T10:00:00+07:00").getTime();
function updateCountdown() {
  let distance = weddingDate - Date.now();
  if (distance < 0) distance = 0;
  const values = {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance % 86400000) / 3600000),
    minutes: Math.floor((distance % 3600000) / 60000),
    seconds: Math.floor((distance % 60000) / 1000)
  };
  Object.entries(values).forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

function showStatus(message, isError = false) {
  const status = document.getElementById("formStatus");
  status.textContent = message;
  status.style.color = isError ? "#ffb6a8" : "#d8c18f";
}

document.getElementById("rsvpForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const submit = form.querySelector('button[type="submit"]');
  const data = Object.fromEntries(new FormData(form).entries());
  data.action = "submit";
  submit.disabled = true;
  showStatus("Mengirim ucapan...");
  try {
    if (SCRIPT_URL.startsWith("PASTE_")) throw new Error("URL Google Apps Script belum dipasang.");
    const response = await fetch(SCRIPT_URL, {
      method: "POST",
      body: new URLSearchParams(data)
    });
    const result = await response.json();
    if (!result.success) throw new Error(result.message || "Pengiriman gagal.");
    showStatus("Terima kasih! Konfirmasi dan ucapan berhasil dikirim.");
    form.reset();
    loadMessages();
  } catch (error) {
    showStatus(error.message || "Terjadi kesalahan. Coba lagi.", true);
  } finally {
    submit.disabled = false;
  }
});

async function loadMessages() {
  const container = document.getElementById("guestMessages");
  if (SCRIPT_URL.startsWith("PASTE_")) return;
  try {
    const response = await fetch(`${SCRIPT_URL}?action=list`);
    const result = await response.json();
    if (!result.success || !Array.isArray(result.messages)) return;
    container.replaceChildren();
    if (result.messages.length === 0) {
      container.innerHTML = '<p class="muted">Belum ada ucapan. Jadilah yang pertama mengirim doa.</p>';
      return;
    }
    result.messages.slice(0, 30).reverse().forEach(item => {
      const article = document.createElement("article");
      article.className = "guest-message";
      const name = document.createElement("strong");
      name.textContent = item.name || "Tamu";
      const attendance = document.createElement("small");
      attendance.textContent = ` · ${item.attendance || ""}`;
      const message = document.createElement("p");
      message.textContent = item.message || "";
      article.append(name, attendance, message);
      container.append(article);
    });
  } catch (error) {
    console.warn("Ucapan belum dapat dimuat:", error);
  }
}

document.getElementById("copyAccount").addEventListener("click", async () => {
  const account = document.getElementById("accountNumber").textContent.trim();
  if (!account || account.includes("akan ditambahkan")) return;
  try {
    await navigator.clipboard.writeText(account);
    document.getElementById("copyAccount").textContent = "Berhasil disalin";
  } catch (e) {
    document.getElementById("copyAccount").textContent = "Gagal menyalin";
  }
});

getGuestName();
