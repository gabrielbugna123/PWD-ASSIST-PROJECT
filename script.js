// PWD Assist - navigation at directory search
// Walang form, database, o API.
// Static lang, kaya gumagana kahit walang server.

// page navigation
var navButtons = document.querySelectorAll(".nav-link");
var pages = document.querySelectorAll(".page");
var goButtons = document.querySelectorAll("[data-go]");

// wag mag animate kung naka reduced motion
var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ipakita ang page na pinili
function showPage(pageId) {
  for (var i = 0; i < pages.length; i++) {
    if (pages[i].id === pageId) {
      pages[i].classList.add("active");
    } else {
      pages[i].classList.remove("active");
    }
  }

  // i-highlight ang active na sidebar button
  for (var i = 0; i < navButtons.length; i++) {
    if (navButtons[i].getAttribute("data-page") === pageId) {
      navButtons[i].classList.add("active");
      navButtons[i].setAttribute("aria-current", "page");
    } else {
      navButtons[i].classList.remove("active");
      navButtons[i].removeAttribute("aria-current");
    }
  }

  // ilipat ang focus sa title ng page
  var page = document.getElementById(pageId);
  var heading = page ? page.querySelector("h2") : null;

  if (heading) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }

  window.scrollTo({
    top: 0,
    behavior: reduceMotion ? "auto" : "smooth"
  });
}

// click events ng sidebar
for (var i = 0; i < navButtons.length; i++) {
  navButtons[i].addEventListener("click", function () {
    var pageId = this.getAttribute("data-page");
    showPage(pageId);
  });
}

// click events ng feature cards
for (var i = 0; i < goButtons.length; i++) {
  goButtons[i].addEventListener("click", function () {
    var pageId = this.getAttribute("data-go");
    showPage(pageId);
  });
}


// directory search at filter
var searchInput = document.getElementById("directorySearch");
var filterButtons = document.querySelectorAll(".filter-button");
var directoryList = document.getElementById("directoryList");
var directoryCards = document.querySelectorAll(".directory-card");
var directoryGroups = document.querySelectorAll(".directory-group");
var directoryStatus = document.getElementById("directoryStatus");

// kasalukuyang napiling category
var selectedCategory = "All";

// filter ng cards base sa category at search
function filterDirectory() {
  var searchText = searchInput.value.toLowerCase().trim();
  var visibleCount = 0;

  for (var i = 0; i < directoryCards.length; i++) {
    var card = directoryCards[i];
    var category = card.getAttribute("data-category");
    var cardText = card.textContent.toLowerCase();

    var matchesCategory = (selectedCategory === "All") || (category === selectedCategory);
    var matchesSearch = cardText.indexOf(searchText) !== -1;

    if (matchesCategory && matchesSearch) {
      card.style.display = "flex";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  }

  // itago ang city group kung walang lumabas na card
  for (var g = 0; g < directoryGroups.length; g++) {
    var groupCards = directoryGroups[g].querySelectorAll(".directory-card");
    var hasVisibleCard = false;

    for (var c = 0; c < groupCards.length; c++) {
      if (groupCards[c].style.display !== "none") {
        hasVisibleCard = true;
        break;
      }
    }

    directoryGroups[g].style.display = hasVisibleCard ? "grid" : "none";
  }

  // tanggalin muna ang lumang no results message
  var oldMessage = directoryList.querySelector(".empty-state");
  if (oldMessage) {
    directoryList.removeChild(oldMessage);
  }

  if (visibleCount === 0) {
    var message = document.createElement("p");
    message.className = "empty-state";
    message.textContent = "No directory results found. Try another search.";
    directoryList.appendChild(message);
  }

  // para malaman ng screen reader kung ilan ang result
  var word = visibleCount === 1 ? "result" : "results";
  directoryStatus.textContent = visibleCount + " " + word + " found.";
}

// search habang nagta-type
searchInput.addEventListener("input", filterDirectory);

// click events ng filter buttons
for (var i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    selectedCategory = this.getAttribute("data-filter");

    for (var j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("selected");
      filterButtons[j].setAttribute("aria-pressed", "false");
    }

    this.classList.add("selected");
    this.setAttribute("aria-pressed", "true");

    filterDirectory();
  });
}
