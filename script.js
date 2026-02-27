const sections = ["films", "music", "sports"];

const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const pills = Array.from(document.querySelectorAll(".pill"));
const cards = Array.from(document.querySelectorAll("[data-section-content]"));

function setSection(section) {
  if (!sections.includes(section)) return;

  navLinks.forEach((btn) =>
    btn.classList.toggle("is-active", btn.dataset.section === section)
  );
  pills.forEach((btn) =>
    btn.classList.toggle("is-active", btn.dataset.section === section)
  );
  cards.forEach((card) =>
    card.classList.toggle(
      "is-visible",
      card.getAttribute("data-section-content") === section
    )
  );
}

navLinks.forEach((btn) => {
  btn.addEventListener("click", () => setSection(btn.dataset.section));
});

pills.forEach((btn) => {
  btn.addEventListener("click", () => setSection(btn.dataset.section));
});

window.addEventListener("keydown", (event) => {
  const key = event.key;
  if (key === "1") setSection("films");
  if (key === "2") setSection("music");
  if (key === "3") setSection("sports");
});

// default visible
setSection("films");

