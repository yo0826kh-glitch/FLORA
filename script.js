const heroSliderElement = document.querySelector(".hero__slider");

if (heroSliderElement && typeof Swiper !== "undefined") {
  const heroSlider = new Swiper(".hero__slider", {
    slidesPerView: 1,
    loop: true,
    speed: 800,
    effect: "fade",

    fadeEffect: {
      crossFade: true,
    },

    autoplay: {
      delay: 5000,
      pauseOnMouseEnter: true,
    },

    pagination: {
      el: ".hero__pagination",
      type: "fraction",

      formatFractionCurrent: (number) => String(number).padStart(2, "0"),
      formatFractionTotal: (number) => String(number).padStart(2, "0"),
    },

    navigation: {
      nextEl: ".hero__nav-button--next",
      prevEl: ".hero__nav-button--prev",
    },
  });
}

const bookingForm = document.querySelector("#bookingForm");
const eventSelect = document.querySelector("#eventSelect");
const ticketCount = document.querySelector("#ticketCount");

const customerName = document.querySelector("#customerName");
const customerEmail = document.querySelector("#customerEmail");

const bookingImage = document.querySelector("#bookingImage");
const bookingCategory = document.querySelector("#bookingCategory");
const bookingStatus = document.querySelector("#bookingStatus");
const bookingTitle = document.querySelector("#bookingTitle");
const bookingDescription = document.querySelector("#bookingDescription");
const bookingMeta = document.querySelector("#bookingMeta");
const bookingPrice = document.querySelector("#bookingPrice");
const bookingQuantity = document.querySelector("#bookingQuantity");
const bookingTotal = document.querySelector("#bookingTotal");

const eventButtons = document.querySelectorAll(".event__button");

const events = {
  1: {
    category: "CREATIVE WORKSHOP",
    title: "The Art of Flower Design",
    description:
      "Utforsk form, farge og komposisjon gjennom en kreativ blomsteropplevelse.",
    date: "15. mars 2027",
    price: 850,
  },

  2: {
    category: "FLORAL EXHIBITION",
    title: "Floral Art Exhibition",
    description:
      "En visuell opplevelse der blomster møter kunst og kreativ utfoldelse.",
    date: "22. mars 2027",
    price: 350,
  },

  3: {
    category: "SEASONAL EXPERIENCE",
    title: "A Spring Celebration",
    description: "Feir våren med blomster, farger og inspirerende opplevelser.",
    date: "5. april 2027",
    price: 590,
  },
};

let customer = {
  name: "",
  email: "",
};

function velgEvent(eventId) {
  if (!eventSelect) return;

  if (events[eventId]) {
    eventSelect.value = String(eventId);
  } else {
    eventSelect.value = "";
  }

  oppdaterBooking();
}

function beregnTotalpris(eventId, antall) {
  const cleanCount = Number(antall);

  if (events[eventId] && Number.isFinite(cleanCount) && cleanCount > 0) {
    return events[eventId].price * cleanCount;
  }

  return 0;
}

function oppdaterBooking() {
  if (!eventSelect || !ticketCount) return;

  const eventId = eventSelect.value;
  const rawCount = Number(ticketCount.value);
  const antall = Number.isFinite(rawCount) && rawCount > 0 ? rawCount : 1;

  if (!events[eventId]) {
    if (bookingImage) {
      bookingImage.src =
        bookingImage.dataset.defaultImage ||
        "images/maria-lupan-9xKGqniW6sI-unsplash.jpg";
      bookingImage.alt = "Valgt blomsterarrangement";
    }

    if (bookingCategory) bookingCategory.textContent = "BOOKING SUMMARY";
    if (bookingStatus) bookingStatus.textContent = "IKKE VALGT";
    if (bookingTitle) bookingTitle.textContent = "Ingen event valgt ennå";
    if (bookingDescription) {
      bookingDescription.textContent =
        "Velg en workshop eller utstilling i programmet over.";
    }
    if (bookingMeta) bookingMeta.textContent = "Arrangementdetaljer vises her.";
    if (bookingPrice) bookingPrice.textContent = "0 NOK";
    if (bookingQuantity) bookingQuantity.textContent = `${antall} stk`;
    if (bookingTotal) bookingTotal.textContent = "0 NOK";

    return;
  }

  const valgtEvent = events[eventId];
  const total = beregnTotalpris(eventId, antall);

  const eventButton = document.querySelector(
    `.event__button[data-event-id="${eventId}"]`,
  );
  const eventCard = eventButton ? eventButton.closest(".event") : null;
  const eventImage = eventCard
    ? eventCard.querySelector(".event__image")
    : null;

  if (eventImage && bookingImage) {
    bookingImage.src = eventImage.src;
    bookingImage.alt = eventImage.alt;
  }

  if (bookingCategory) bookingCategory.textContent = valgtEvent.category;
  if (bookingStatus) bookingStatus.textContent = "VALGT";
  if (bookingTitle) bookingTitle.textContent = valgtEvent.title;
  if (bookingDescription)
    bookingDescription.textContent = valgtEvent.description;
  if (bookingMeta) bookingMeta.textContent = valgtEvent.date;

  if (bookingPrice) bookingPrice.textContent = `${valgtEvent.price} NOK`;
  if (bookingQuantity) bookingQuantity.textContent = `${antall} stk`;
  if (bookingTotal) bookingTotal.textContent = `${total} NOK`;
}

if (eventSelect) {
  eventSelect.addEventListener("change", oppdaterBooking);
}

if (ticketCount) {
  ticketCount.addEventListener("change", oppdaterBooking);
}

if (customerName) {
  customerName.addEventListener("input", () => {
    customer.name = customerName.value.trim();
  });
}

if (customerEmail) {
  customerEmail.addEventListener("input", () => {
    customer.email = customerEmail.value.trim();
  });
}

eventButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const eventId = button.dataset.eventId;
    velgEvent(eventId);

    const bookingSection = document.querySelector("#booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

if (bookingForm) {
  oppdaterBooking();
}

const bookingModal = document.querySelector("#bookingModal");

const modalName = document.querySelector("#modalName");
const modalEvent = document.querySelector("#modalEvent");
const modalDate = document.querySelector("#modalDate");
const modalQuantity = document.querySelector("#modalQuantity");
const modalTotal = document.querySelector("#modalTotal");
const modalEmail = document.querySelector("#modalEmail");

const newBookingButton = document.querySelector("#newBookingButton");

function visBekreftelse(valgtEvent, antall, total) {
  if (!bookingModal) return;

  if (modalName) modalName.textContent = customer.name;
  if (modalEvent) modalEvent.textContent = valgtEvent.title;
  if (modalDate) modalDate.textContent = valgtEvent.date;
  if (modalQuantity) modalQuantity.textContent = `${antall} stk`;
  if (modalTotal) modalTotal.textContent = `${total} NOK`;
  if (modalEmail) {
    modalEmail.textContent = `En bekreftelse er registrert for ${customer.email}.`;
  }

  bookingModal.hidden = false;
  bookingModal.classList.add("booking-modal--active");
  document.body.classList.add("modal-open");

  if (newBookingButton) {
    newBookingButton.focus();
  }
}

function lukkBekreftelse() {
  if (!bookingModal) return;

  bookingModal.classList.remove("booking-modal--active");
  bookingModal.hidden = true;
  document.body.classList.remove("modal-open");
}

const modalCloseButtons = document.querySelectorAll("[data-modal-close]");

modalCloseButtons.forEach((button) => {
  button.addEventListener("click", lukkBekreftelse);
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    bookingModal &&
    !bookingModal.hidden &&
    bookingModal.classList.contains("booking-modal--active")
  ) {
    lukkBekreftelse();
  }
});

if (newBookingButton) {
  newBookingButton.addEventListener("click", () => {
    if (bookingForm) {
      bookingForm.reset();
    }

    customer = {
      name: "",
      email: "",
    };

    oppdaterBooking();
    lukkBekreftelse();

    const bookingSection = document.querySelector("#booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({
        behavior: "smooth",
      });
    }

    if (eventSelect) {
      eventSelect.focus();
    }
  });
}

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const eventId = eventSelect ? eventSelect.value : "";
    const antall = ticketCount ? Number(ticketCount.value) : 0;

    if (!bookingForm.checkValidity()) {
      bookingForm.reportValidity();
      return;
    }

    if (!customerName || customerName.value.trim() === "") {
      if (customerName) {
        customerName.setCustomValidity("Vennligst skriv inn navnet ditt.");
        customerName.reportValidity();
        customerName.setCustomValidity("");
      }
      return;
    }

    if (!events[eventId]) {
      if (eventSelect) {
        eventSelect.setCustomValidity("Vennligst velg et arrangement.");
        eventSelect.reportValidity();
        eventSelect.setCustomValidity("");
      }
      return;
    }

    if (!Number.isFinite(antall) || antall < 1) {
      if (ticketCount) {
        ticketCount.setCustomValidity("Velg minst 1 billett.");
        ticketCount.reportValidity();
        ticketCount.setCustomValidity("");
      }
      return;
    }

    customer = {
      name: customerName.value.trim(),
      email: customerEmail ? customerEmail.value.trim() : "",
    };

    const valgtEvent = events[eventId];
    const total = beregnTotalpris(eventId, antall);

    oppdaterBooking();
    visBekreftelse(valgtEvent, antall, total);
  });
}
