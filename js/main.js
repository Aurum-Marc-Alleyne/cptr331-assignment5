// main.js: loaded on every page. Closes the mobile menu after a link is chosen.
var menu = document.getElementById("mainMenu");

function closeMenu(event) {
  var isLink = event.target.classList.contains("nav-link");
  if (isLink && menu.classList.contains("show") && window.bootstrap) {
    window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }
}

if (menu) {
  menu.addEventListener("click", closeMenu);
}
