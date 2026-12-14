const editions = document.querySelector(".editions");
const track = editions.querySelector(".edition-track");
const slides = Array.from(track.children);
const years = Array.from(editions.querySelectorAll(".edition-years a"));
const controls = editions.querySelector(".edition-controls");
const announcement = editions.querySelector(".edition-status");
let current = 0;

function select(index) {
  if (index !== current) {
    announcement.textContent = years[index].textContent + " — " + slides[index].querySelector("h3").textContent;
  }
  current = index;
  years.forEach((year, i) => {
    if (i === index) year.setAttribute("aria-current", "true");
    else year.removeAttribute("aria-current");
    slides[i].inert = i !== index;
  });
}

function goTo(index) {
  const next = (index + slides.length) % slides.length;
  select(next);
  track.scrollTo({ left: slides[next].offsetLeft });
  history.replaceState(history.state, "", years[next].hash);
}

years.forEach((year, index) => {
  year.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    goTo(index);
  });
});

controls.firstElementChild.addEventListener("click", () => goTo(current - 1));
controls.lastElementChild.addEventListener("click", () => goTo(current + 1));

editions.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  goTo(current + (event.key === "ArrowRight" ? 1 : -1));
  years[current].focus({ preventScroll: true });
});

// Touch and trackpad scrolling use the browser's native snap points.
function syncYear() {
  const index = slides.findIndex(slide => Math.abs(slide.offsetLeft - track.scrollLeft) < 2);
  if (index === -1 || index === current) return;
  select(index);
  history.replaceState(history.state, "", years[index].hash);
}

if ("onscrollend" in track) {
  track.addEventListener("scrollend", syncYear);
} else {
  let timer;
  track.addEventListener("scroll", () => {
    clearTimeout(timer);
    timer = setTimeout(syncYear, 120);
  });
}

function followHash() {
  const index = years.findIndex(year => year.hash === location.hash);
  if (index < 0) return;
  select(index);
  track.scrollTo({ left: slides[index].offsetLeft, behavior: "instant" });
}

controls.hidden = false;
editions.setAttribute("aria-roledescription", "carousel");
editions.setAttribute("data-ready", "");
select(0);
followHash();
window.addEventListener("hashchange", followHash);
