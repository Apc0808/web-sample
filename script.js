const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");
const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");
const packageSelect = document.getElementById("packageSelect");

document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

// Prevent past dates and require checkout after check-in.
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
checkin.min = localToday;
checkout.min = localToday;

checkin.addEventListener("change", () => {
  checkout.min = checkin.value || localToday;
  if (checkout.value && checkout.value <= checkin.value) {
    checkout.value = "";
  }
});

// Card links can preselect a stay category.
document.querySelectorAll("[data-package]").forEach(link => {
  link.addEventListener("click", () => {
    packageSelect.value = link.dataset.package;
  });
});

// This starter site prepares an email draft link; it does not submit to a booking server.
bookingForm.addEventListener("submit", event => {
  event.preventDefault();
  formMessage.classList.remove("visible");

  if (!bookingForm.reportValidity()) return;
  if (checkout.value <= checkin.value) {
    checkout.setCustomValidity("Check-out must be after check-in.");
    checkout.reportValidity();
    checkout.setCustomValidity("");
    return;
  }

  const data = new FormData(bookingForm);
  const name = data.get("name").trim();
  const email = data.get("email").trim();
  const subject = `Staycation inquiry from ${name}`;
  const body = [
    "Hello Halina Yalla Staycation,",
    "",
    "I'd like to ask about booking availability.",
    `Name: ${name}`,
    `Email: ${email}`,
    `Check-in: ${data.get("checkin")}`,
    `Check-out: ${data.get("checkout")}`,
    `Guests: ${data.get("guests")}`,
    `Stay type: ${data.get("package")}`,
    `Additional notes: ${data.get("message").trim() || "None"}`,
    "",
    "Please let me know availability, rates, and booking instructions.",
    "Thank you!"
  ].join("\n");

  // Replace this placeholder with the property's real booking email before launch.
  const bookingEmail = "REPLACE_WITH_HOST_EMAIL@example.com";
  const mailto = `mailto:${bookingEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  formMessage.innerHTML = "";
  const messageText = document.createElement("p");
  messageText.textContent = "Your inquiry details are ready. Before using this live, replace the placeholder host email in script.js with the real booking email.";
  const emailLink = document.createElement("a");
  emailLink.href = mailto;
  emailLink.textContent = " Open email draft";
  emailLink.style.marginLeft = "4px";
  formMessage.append(messageText, emailLink);
  formMessage.classList.add("visible");
});
