
const visitorCount = document.getElementById("visitor-count");

// Temporary placeholder until AWS backend is connected
visitorCount.textContent = "AWS integration coming soon";
function toggleEmail() {
    const email = document.getElementById("contact-email");

    if (email.style.display === "none") {
        email.style.display = "block";
    } else {
        email.style.display = "none";
    }
}