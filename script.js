
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
  });
});

// Footer year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Set minimum booking date
const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");

checkin.min = localToday;
checkout.min = localToday;

checkin.addEventListener("change", () => {
  checkout.min = checkin.value;

  if (checkout.value && checkout.value <= checkin.value) {
    checkout.value = "";
  }
});

// WhatsApp booking enquiry
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const guests = document.getElementById("guests").value;
  const message = document.getElementById("message").value.trim();

  const inDate = checkin.value;
  const outDate = checkout.value;

  if (phone.length !== 10 || !/^\d{10}$/.test(phone)) {
    alert("Please enter a valid 10-digit phone number.");
    return;
  }

  if (!inDate || !outDate || outDate <= inDate) {
    alert("Please select a valid check-in and check-out date.");
    return;
  }

  const whatsappNumber = "919109999392";

  const bookingMessage =
`Hello Hide Away Villa!

I want to enquire about a booking.

Name: ${name}
Phone: ${phone}
Check-in: ${inDate}
Check-out: ${outDate}
Guests: ${guests}

Additional Requirements: ${message}

Please share availability and pricing.

Thank you!`;

  const whatsappURL =
    "https://wa.me/" + whatsappNumber +
    "?text=" + encodeURIComponent(bookingMessage);

  window.open(whatsappURL, "_blank");
});
