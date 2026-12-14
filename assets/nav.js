const menu = document.querySelector(".menu");
const navigation = document.getElementById("navigation");

function setOpen(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.firstChild.textContent = open ? "Close" : "Menu";
}

menu.hidden = false;
menu.addEventListener("click", () => setOpen(menu.getAttribute("aria-expanded") !== "true"));
navigation.addEventListener("click", () => setOpen(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setOpen(false);
    menu.focus();
  }
});
document.addEventListener("focusin", (event) => {
  if (!event.target.closest(".site-header")) setOpen(false);
});
