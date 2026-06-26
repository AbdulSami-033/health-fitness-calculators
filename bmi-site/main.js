

// Sidebar Toggle Logic
function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    sidebar.classList.toggle("active");
}

// Automatically highlight the active link in the sidebar
document.addEventListener("DOMContentLoaded", () => {
    const currentPath = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {
        const href = link.getAttribute("href");
        if (currentPath === href) {
            link.classList.add("active");
        } else if (currentPath === "" && href === "index.html") {
            link.classList.add("active");
        }
    });
});

function toggleFAQ(item) {
    const answer = item.querySelector(".faq-answer");
    const icon = item.querySelector(".faq-icon");

    const isOpen = item.classList.contains("active");

    // Close all FAQs (optional but recommended)
    document.querySelectorAll(".faq-item").forEach(faq => {
        faq.classList.remove("active");
        faq.querySelector(".faq-answer").style.maxHeight = null;
        faq.querySelector(".faq-icon").textContent = "+";
    });

    // Open clicked FAQ
    if (!isOpen) {
        item.classList.add("active");
        answer.style.maxHeight = answer.scrollHeight + "px";
        icon.textContent = "−";
    }
}