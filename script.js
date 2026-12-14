
// Get registration form elements

const registrationForm = document.getElementById("registrationForm");

const eventSelect = document.getElementById("event");

const successMessage = document.getElementById("successMessage");


// Automatically select event when Register Now is clicked

const registerButtons = document.querySelectorAll(".event-btn");

registerButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const eventName = button.closest(".event-card")
                                .querySelector("h3").textContent;

        eventSelect.value = eventName;

    });

});


// Handle form submission

registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const selectedEvent = eventSelect.value;

    successMessage.textContent =
        "Thank you, " + name +
        "! Your registration for " +
        selectedEvent + " is successful.";

    registrationForm.reset();

});


const contactForm = document.getElementById("contactForm");
const contactSuccess = document.getElementById("contactSuccess");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();

    contactSuccess.textContent =
        "Thank you, " + name + "! Your message has been received.";

    contactForm.reset();
});
