// NAVBAR ACTIVE
const navLinks = document.querySelectorAll(".navbar a");
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    });
});

// SCROLL ANIMATION
const sections = document.querySelectorAll("section");
const showOnScroll = () => {
    sections.forEach(section => {
        if (section.getBoundingClientRect().top < window.innerHeight * 0.85) {
            section.classList.add("show");
        }
    });
};
window.addEventListener("scroll", showOnScroll);
showOnScroll();

// LIGHTBOX GALERI
document.querySelectorAll(".gallery-grid img").forEach(img => {
    img.addEventListener("click", () => {
        const lightbox = document.createElement("div");
        lightbox.className = "lightbox";
        lightbox.innerHTML = `<img src="${img.src}">`;
        document.body.appendChild(lightbox);
        lightbox.onclick = () => lightbox.remove();
    });
});

document.querySelectorAll("video").forEach(video => {
  video.addEventListener("click", () => {
    video.requestFullscreen();
  });
});


// FORM ALERT
document.querySelector("form").addEventListener("submit", e => {
    e.preventDefault();
    alert("Pesan berhasil dikirim!");
});

