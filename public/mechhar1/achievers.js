/* =========================
   CURSOR GLOW
========================= */
 
const glow = document.querySelector(".cursor-glow");
 
document.addEventListener("mousemove", (e) => {
  if (!glow) return;
 
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});
 
/* =========================
   3D BOOK TILT EFFECT
========================= */
 
const cards = document.querySelectorAll(".book-card");
 
cards.forEach((card) => {
  const book = card.querySelector(".book");
 
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
 
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
 
    const rotateY = ((x / rect.width) - 0.5) * 20;
    const rotateX = ((y / rect.height) - 0.5) * -20;
 
    if (!card.matches(":hover")) return;
 
    book.style.transform =
      `rotateY(${rotateY}deg)
       rotateX(${rotateX}deg)
       translateY(-10px)`;
  });
 
  card.addEventListener("mouseleave", () => {
    book.style.transform = "";
  });
});
 
/* =========================
   SCROLL REVEAL
========================= */
 
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show-card");
      }
    });
  },
  {
    threshold: 0.15,
  }
);
 
cards.forEach((card) => {
  card.classList.add("hidden-card");
  observer.observe(card);
});
 
/* =========================
   HERO TITLE REVEAL
========================= */
 
const title = document.querySelector(".hero-title");
 
if (title) {
  title.animate(
    [
      {
        opacity: 0,
        transform: "translateY(50px)",
      },
      {
        opacity: 1,
        transform: "translateY(0)",
      },
    ],
    {
      duration: 1200,
      easing: "ease-out",
      fill: "forwards",
    }
  );
}
 
/* =========================
   TYPEWRITER SUBTITLE
========================= */
 
const subtitle =
document.getElementById("heroSubtitle");
 
const text =
"Celebrating the success stories of our talented achievers.";
 
let index = 0;
 
function typeWriter(){
 
    if(!subtitle) return;
 
    if(index < text.length){
 
        subtitle.textContent +=
        text.charAt(index);
 
        index++;
 
        setTimeout(typeWriter,35);
    }
 
}
 
typeWriter();
/* =========================
   FLOATING PARTICLES
========================= */
 
const hero = document.querySelector(".hero");
 
for (let i = 0; i < 25; i++) {
  const particle = document.createElement("span");
 
  particle.classList.add("particle");
 
  particle.style.left = Math.random() * 100 + "%";
 
  particle.style.animationDuration =
    8 + Math.random() * 10 + "s";
 
  particle.style.animationDelay =
    Math.random() * 5 + "s";
 
  hero.appendChild(particle);
}
 
/* =========================
   PARALLAX SHAPES
========================= */
 
const shapes = document.querySelectorAll(".shape");
 
window.addEventListener("mousemove", (e) => {
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;
 
  shapes.forEach((shape, index) => {
    const speed = (index + 1) * 15;
 
    shape.style.transform =
      `translate(
        ${x * speed}px,
        ${y * speed}px
      )`;
  });
});
 
/* =========================
   COUNTER EFFECT
========================= */
 
const counters = document.querySelectorAll(".counter");
 
counters.forEach((counter) => {
  const target = +counter.dataset.target;
 
  let count = 0;
 
  const update = () => {
    const increment = target / 100;
 
    if (count < target) {
      count += increment;
 
      counter.innerText = Math.ceil(count);
 
      requestAnimationFrame(update);
    } else {
      counter.innerText = target;
    }
  };
 
  update();
});
 
/* =========================
   VARIABLE TITLE EFFECT
========================= */

/* =========================
   VARIABLE TITLE EFFECT
========================= */

const variableTitle =
document.getElementById("variableTitle");

if (variableTitle) {

    const text =
    variableTitle.textContent.trim();

    variableTitle.innerHTML =
    text.split("").map(char =>
        `<span>${
            char === " "
            ? "&nbsp;"
            : char
        }</span>`
    ).join("");

    const letters =
    variableTitle.querySelectorAll("span");

    letters.forEach((letter, index) => {

        letter.addEventListener("mouseenter", () => {

            letter.style.transform =
            "translateY(-12px) scale(1.3)";

            if (letters[index - 1]) {
                letters[index - 1].style.transform =
                "translateY(-6px) scale(1.15)";
            }

            if (letters[index + 1]) {
                letters[index + 1].style.transform =
                "translateY(-6px) scale(1.15)";
            }

        });

        letter.addEventListener("mouseleave", () => {

            letters.forEach(l => {

                l.style.transform =
                "translateY(0) scale(1)";

            });

        });

    });

}
