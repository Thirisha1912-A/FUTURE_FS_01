const roles = ["Web Developer", "IoT Enthusiast", "Engineering student"];
let index = 0;
let charIndex = 0;
let currentText = '';
let isDeleting = false;
const typingSpan = document.getElementById("typing");

function typeEffect() {
  if (index >= roles.length) index = 0;

  currentText = roles[index];

  if (isDeleting) {
    typingSpan.textContent = currentText.substring(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      index++;
    }
  } else {
    typingSpan.textContent = currentText.substring(0, charIndex++);
    if (charIndex > currentText.length) {
      isDeleting = true;
    }
  }

  setTimeout(typeEffect, isDeleting ? 60 : 120);
}

document.addEventListener("DOMContentLoaded", typeEffect);
