gsap.registerPlugin(CustomEase, CustomBounce);
CustomBounce.create("valentineBounce", {
  strength: 0.6,
  squash: 2,
  squashID: "valentineBounce-squash",
});
gsap.from(".valentine-container", {
  duration: 2,
  y: -200,
  ease: "valentineBounce",
});
gsap.to(".valentine-container", {
  duration: 2,
  scaleX: 1,
  scaleY: 1,
  ease: "valentineBounce-squash",
  transformOrigin: "center bottom",
});
gsap.to(".valentine-container", {
  scale: 1.08,
  duration: 1.2,
  delay: 2.1,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
});

gsap.from(".buttons button", {
  y: 20,
  opacity: 0,
  duration: 0.6,
  ease: "power2.out",
  stagger: 0.15,
  delay: 2.3,
});

const yesBtn = document.querySelector(".yes-button button");
const noBtn = document.querySelector(".no-button button");
const loveButton = document.querySelector(".love-letter-button");
const firstPage = document.querySelector(".first-page-container");
const secondPage = document.querySelector(".second-page-container");
const popup = document.querySelector(".popup");
const mainContainer = document.querySelector(".main-container");
const letterContainer = document.querySelector(".letter-page-container");
let dodgeDistance = 80;

yesBtn.addEventListener("pointerenter", () => {
  gsap.to(yesBtn, { scale: 1.1, duration: 0.2, ease: "power2.out" });
});
yesBtn.addEventListener("pointerleave", () => {
  gsap.to(yesBtn, { scale: 1, duration: 0.2 });
});

function noMoveButton() {
  dodgeDistance += 10;
  gsap.to(noBtn, {
    x: gsap.utils.random(-dodgeDistance, dodgeDistance),
    y: gsap.utils.random(-dodgeDistance, dodgeDistance),
    duration: 0.2,
    ease: "power.out",
  });
}

noBtn.addEventListener("pointerenter", noMoveButton);
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  noMoveButton();
});

function startMagicSparkles() {
  const container = document.createElement("div");
  container.id = "sparkle-container";
  document.body.appendChild(container);

  const duration = 5000;
  const end = Date.now() + duration;

  (function frame() {
    for (let i = 0; i < 3; i++) {
      const sparkle = document.createElement("div");
      sparkle.className = "magic-sparkle";

      const size = Math.random() * 10 + 5 + "px";
      sparkle.style.width = size;
      sparkle.style.height = size;
      sparkle.style.left = Math.random() * 100 + "vw";

      const fallDuration = Math.random() * 0.7 + 0.7 + "s";
      sparkle.style.animationDuration = fallDuration;

      if (Math.random() > 0.5) {
        sparkle.style.backgroundColor = "#ffd700";
        sparkle.style.boxShadow = "0 0 10px #ffd700";
      }

      container.appendChild(sparkle);

      setTimeout(() => sparkle.remove(), 4000);
    }

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    } else {
      setTimeout(() => container.remove(), 5000);
    }
  })();
}
function animateLetterContainer() {
  mainContainer.style.display = "none";

  letterContainer.style.display = "flex";
  gsap.from(letterContainer, {
    y: 60,
    opacity: 0,
    duration: 2,
    ease: "power3.out",
  });
}
function animateMemoryContainer() {
  popup.classList.add("hidden");

  mainContainer.style.display = "flex";
  mainContainer.style.flexDirection = "column";
  mainContainer.style.justifyContent = "center";
  mainContainer.style.alignItems = "center";

  gsap.from(".memory-header h1", {
    y: -50,
    opacity: 0,
    duration: 1,
    ease: "back.out(1.7)",
  });

  gsap.fromTo(
    ".memory-item",
    {
      opacity: 0,
      y: 50,
      scale: 0.9,
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      stagger: 0.1,
      ease: "power2.out",
      onComplete: function () {
        gsap.set(".memory-item", { clearProps: "transform" });
      },
    },
  );
  loveButton.addEventListener("click", () => {
    gsap.to(mainContainer, {
      opacity: 0,
      scale: 0.9,
      duration: 0.6,
      ease: "power2.in",
      onComplete: animateLetterContainer,
    });
  });
}
yesBtn.addEventListener("click", () => {
  firstPage.classList.add("hidden");
  secondPage.classList.add("show");
  gsap.from(".popup", {
    scale: 0,
    opacity: 0,
    duration: 0.8,
    ease: "elastic.out(1, 0.5)",
  });
  startMagicSparkles();
  setTimeout(() => {
    gsap.to(".popup", {
      opacity: 0,
      scale: 0.9,
      duration: 0.6,
      ease: "power2.in",
      onComplete: animateMemoryContainer,
    });
  }, 7000);
});
