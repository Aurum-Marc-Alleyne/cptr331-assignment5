// projects.js: loaded on the Projects page only.
// Interactive feature: filter the project cards by type and open a detail modal.
var buttons = document.querySelectorAll("[data-filter]");
var cards = document.querySelectorAll("[data-type]");
var statusBox = document.getElementById("filterStatus");

function applyFilter(type) {
  var shown = 0;
  for (var i = 0; i < cards.length; i++) {
    var show = (type === "all" || cards[i].getAttribute("data-type") === type);
    if (show) {
      cards[i].classList.remove("is-hidden");
      shown++;
    } else {
      cards[i].classList.add("is-hidden");
    }
  }
  for (var j = 0; j < buttons.length; j++) {
    var active = (buttons[j].getAttribute("data-filter") === type);
    if (active) {
      buttons[j].classList.add("is-active");
      buttons[j].setAttribute("aria-pressed", "true");
    } else {
      buttons[j].classList.remove("is-active");
      buttons[j].setAttribute("aria-pressed", "false");
    }
  }
  var word = "projects";
  if (shown === 1) {
    word = "project";
  }
  statusBox.innerHTML = "Showing " + shown + " " + word + ".";
}

function chooseFilter(event) {
  applyFilter(event.currentTarget.getAttribute("data-filter"));
}

for (var k = 0; k < buttons.length; k++) {
  buttons[k].addEventListener("click", chooseFilter);
}

// Fill the modal from the card that opened it.
var modal = document.getElementById("projectModal");

function fillModal(event) {
  var card = event.relatedTarget.closest("[data-type]");
  var picture = card.querySelector("img");
  modal.querySelector(".modal-title").innerHTML = card.querySelector("h3").innerHTML;
  modal.querySelector(".modal-body p").innerHTML = card.getAttribute("data-detail");
  modal.querySelector(".modal-body img").setAttribute("src", picture.getAttribute("src"));
  modal.querySelector(".modal-body img").setAttribute("alt", picture.getAttribute("alt"));
}

if (modal) {
  modal.addEventListener("show.bs.modal", fillModal);
}

applyFilter("all");
