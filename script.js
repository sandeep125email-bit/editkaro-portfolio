// SELECTING ELEMENTS
const filterButtons = document.querySelectorAll(".filter-btn");
const videoCards = document.querySelectorAll(".video-card");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("modal");
const modalVideo = document.getElementById("modalVideo");

// ==============================
// FILTER VIDEOS BY CATEGORY
// ==============================

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {

        // Remove active class from all
        filterButtons.forEach(b => b.classList.remove("active"));

        // Add active class to clicked button
        btn.classList.add("active");

        const category = btn.getAttribute("data-category");

        // Show or hide video cards
        videoCards.forEach(card => {
            const cardCategory = card.getAttribute("data-category");

            if (category === "all" || category === cardCategory) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});


// ==============================
// SEARCH VIDEOS BY TITLE
// ==============================

searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.toLowerCase();

    videoCards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();

        if (title.includes(searchTerm)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});


// ==============================
// OPEN MODAL AND PLAY VIDEO
// ==============================

function openModal(videoSrc) {
    modal.style.display = "flex";        // Show modal
    modalVideo.src = videoSrc;           // Set video source
    modalVideo.play();                   // Play video
}


// ==============================
// CLOSE MODAL AND STOP VIDEO
// ==============================

function closeModal() {
    modal.style.display = "none";    // Hide modal
    modalVideo.pause();              // Stop video
    modalVideo.src = "";             // Clear video to reset
}


// Close modal when clicking outside video
window.addEventListener("click", (e) => {
    if (e.target === modal) {
        closeModal();
    }
});
