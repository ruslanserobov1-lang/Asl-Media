const cards = document.getElementById("cards");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const darkBtn = document.querySelector(".dark");
const offlineModal = document.getElementById("offlineModal");
const closeModalBtn = document.querySelector(".modal-close");
const movieElements = document.querySelectorAll(
  ".card, .news_galery img, .news_films img, .section_mult img, .treyler_films img"
);

if (cards && nextBtn) {
  nextBtn.addEventListener("click", () => {
    cards.scrollLeft += 300;
  });
}

if (cards && prevBtn) {
  prevBtn.addEventListener("click", () => {
    cards.scrollLeft -= 300;
  });
}

let isDark = true; // sahifa default dark
if (darkBtn) {
  darkBtn.addEventListener("click", () => {
    isDark = !isDark;
    document.body.style.background = isDark ? "black" : "white";
    document.body.style.color = isDark ? "white" : "black";
    darkBtn.textContent = isDark ? "Light mood" : "Dark mood";
  });
}

function showOfflineModal() {
  if (offlineModal) {
    offlineModal.classList.remove("hidden");
  }
}

function hideOfflineModal() {
  if (offlineModal) {
    offlineModal.classList.add("hidden");
  }
}

movieElements.forEach((element) => {
  element.addEventListener("click", (event) => {
    event.preventDefault();
    showOfflineModal();
  });
});

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", hideOfflineModal);
}

if (offlineModal) {
  offlineModal.addEventListener("click", (event) => {
    if (event.target === offlineModal) {
      hideOfflineModal();
    }
  });
}
