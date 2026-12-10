document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.getElementById("contactForm");
  if (!contactForm) return;

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const value = function (id) {
      const field = document.getElementById(id);
      return field ? field.value.trim() : "";
    };

    const fullName = value("fullName");
    const phone = value("phone");
    const email = value("email");
    const location = value("location");
    const service = value("service");
    const requirements = value("requirements");
    const preferredField = document.getElementById("preferredContact");
    const preferredContact = preferredField ? preferredField.value : "WhatsApp";

    const message = [
      "MAGICTOUCH GLOBAL LIMITED - NEW WEBSITE ENQUIRY",
      "",
      "Full Name: " + fullName,
      "Phone Number: " + phone,
      "Email Address: " + (email || "Not provided"),
      "Location: " + (location || "Not provided"),
      "Service Required: " + (service || "Not selected"),
      "Preferred Contact: " + preferredContact,
      "",
      "Requirements:",
      requirements,
      "",
      "Sent through the MagicTouch Global Limited website."
    ].join("\n");

    const whatsappURL = "https://wa.me/2349018751587?text=" + encodeURIComponent(message);
    window.location.href = whatsappURL;
  });
});
