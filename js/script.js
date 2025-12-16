
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
});

const testimonials = [
  {
    text: "Beautiful designs and premium quality. Packaging and delivery were perfect.",
    author: "— Ananya Sharma"
  },
  {
    text: "Minimal, elegant and exactly what I wanted. Highly recommended.",
    author: "— Rohan Verma"
  },
  {
    text: "The craftsmanship feels premium and timeless.",
    author: "— Neha Kapoor"
  }
];

let index = 0;
const textEl = document.getElementById("testimonialText");
const authorEl = document.getElementById("testimonialAuthor");

setInterval(() => {
  index = (index + 1) % testimonials.length;
  textEl.textContent = testimonials[index].text;
  authorEl.textContent = testimonials[index].author;
}, 3500);