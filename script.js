
const visitorCount = document.getElementById("visitor-count");

async function updateVisitorCount() {
    try {
        const response = await fetch(
            "https://2i35bsaxy4.execute-api.ap-south-1.amazonaws.com/prod/visitors"
        );

        const data = await response.json();

        visitorCount.textContent = data.visitorCount;
    } catch (error) {
        visitorCount.textContent = "Unavailable";
        console.error("Visitor counter error:", error);
    }
}

updateVisitorCount();

function toggleEmail() {
    const email = document.getElementById("contact-email");

    if (email.style.display === "none") {
        email.style.display = "block";
    } else {
        email.style.display = "none";
    }
}
