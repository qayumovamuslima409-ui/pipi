
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const counter = document.getElementById("counter");

let current = 0;

function showSlide(index) {
  slides[current].classList.remove("active");
  dots[current].classList.remove("active");

  current = (index + slides.length) % slides.length;

  slides[current].classList.add("active");
  dots[current].classList.add("active");

  counter.textContent = `${current + 1} / ${slides.length}`;
}

function nextSlide() {
  showSlide(current + 1);
}

function prevSlide() {
  showSlide(current - 1);
}

function goToSlide(index) {
  showSlide(index);
}

document.addEventListener("keydown", function(event) {
  if (event.key === "ArrowRight") nextSlide();
  if (event.key === "ArrowLeft") prevSlide();
  if (event.key === "Escape") closeWifiPanel();
});

function openWifiPanel() {
  const modal = document.getElementById("wifiModal");
  const link = document.getElementById("wifiLink");
  const qr = document.getElementById("wifiQr");
  const url = window.location.href;

  link.value = url;
  qr.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(url)}`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeWifiPanel() {
  const modal = document.getElementById("wifiModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

async function copyWifiLink() {
  const link = document.getElementById("wifiLink");

  try {
    await navigator.clipboard.writeText(link.value);
  } catch (error) {
    link.select();
    document.execCommand("copy");
  }

  const button = document.querySelector(".wifi-copy");
  button.textContent = "Nusxalandi ✓";
  setTimeout(() => {
    button.textContent = "Havolani nusxalash";
  }, 2000);
}
