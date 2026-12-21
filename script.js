const weddingData = {
  countdownDate: "2027-02-10T11:00:00",
  musicFile: "Seetha Kalyanam Female.mp3"
};


// =========================================================
// COUNTDOWN
// =========================================================

function tick() {

  const diff =
    new Date(weddingData.countdownDate) - new Date();

  const vals = [0, 0, 0, 0];

  if (diff > 0) {

    vals[0] =
      Math.floor(diff / 86400000);

    vals[1] =
      Math.floor(diff / 3600000) % 24;

    vals[2] =
      Math.floor(diff / 60000) % 60;

    vals[3] =
      Math.floor(diff / 1000) % 60;
  }


  ["days", "hours", "minutes", "seconds"].forEach(
    (id, i) => {

      const element =
        document.getElementById(id);

      if (element) {

        element.textContent =
          String(vals[i]).padStart(2, "0");

      }

    }
  );

}


tick();

setInterval(tick, 1000);


// =========================================================
// LANDING PAGE
// =========================================================

const landingPage =
  document.getElementById("landingPage");

const openInvitation =
  document.getElementById("openInvitation");

const intro =
  document.getElementById("intro");
//newly added starts here ========================================================
// Keep the invitation button inactive until its reveal finishes
if (landingPage) {
  landingPage.classList.add("landing-reveal-running");

  setTimeout(function () {
    landingPage.classList.remove("landing-reveal-running");
  }, 13000);
}
//newelly added ends here ============================================
const floatingConfetti =
  document.getElementById("floatingConfetti");

let confettiStarted = false;

function createWeddingPetal(){

  if (!floatingConfetti) return;

  const particle =
    document.createElement("div");

  const isLeaf =
    Math.random() > 0.55;

  particle.className =
    isLeaf
      ? "wedding-leaf"
      : "wedding-petal";

  /*
     Keep most particles near the sides
     so the invitation text stays easy to read.
  */

  const side =
    Math.random() > 0.5
      ? "left"
      : "right";

  if (side === "left"){

    particle.style.left =
      (Math.random() * 25) + "%";

  } else {

    particle.style.left =
      (75 + Math.random() * 25) + "%";

  }

  const duration =
    7 + Math.random() * 5;

  const delay =
    Math.random() * 0.4;

  particle.style.animationDuration =
    duration + "s";

  particle.style.animationDelay =
    delay + "s";

  /*
     Slight size variation
  */

  const scale =
    0.65 + Math.random() * 0.7;

  particle.style.transform =
    "scale(" + scale + ")";

  floatingConfetti.appendChild(particle);

  setTimeout(function(){

    particle.remove();

  }, (duration + delay) * 1000 + 500);

}


function startWeddingConfetti(){

  if (confettiStarted) return;

  confettiStarted = true;

  /*
     Start with only a few particles.
  */

  for(let i = 0; i < 4; i++){

    setTimeout(function(){

      createWeddingPetal();

    }, i * 450);

  }

  /*
     Keep gently adding particles
     while the invitation is open.
  */

  setInterval(function(){

    createWeddingPetal();

  }, 1800);

}

// =========================================================
// BACKGROUND MUSIC
// =========================================================

const music =
  document.getElementById("bgMusic");


// Prepare the audio.
// IMPORTANT:
// We do NOT call play() here.
// Android browsers generally block autoplay
// until the user interacts with the page.

if (music && weddingData.musicFile) {

  music.src = weddingData.musicFile;

  music.loop = true;

  music.volume = 0.5;

}


// =========================================================
// OPEN INVITATION CLICK
// =========================================================

if (openInvitation) {

  openInvitation.addEventListener(
    "click",
    async function () {
//newely added code starts here ==========================
            if (landingPage && landingPage.classList.contains("landing-reveal-running")) {
        return;
      }
//newely added code ends here =================================================

      // -----------------------------------------------------
      // 1. START MUSIC FROM THE USER'S BUTTON CLICK
      // -----------------------------------------------------

      if (music) {

        try {

          await music.play();

          console.log("Wedding music started.");

        } catch (error) {

          console.log(
            "Music could not start:",
            error
          );

        }

      }


      // -----------------------------------------------------
      // 2. START FLOATING WEDDING PETALS
      // -----------------------------------------------------

      startWeddingConfetti();


      // -----------------------------------------------------
      // 3. FADE OUT THE LANDING PAGE
      // -----------------------------------------------------

      if (landingPage) {

        landingPage.classList.add(
          "landing-hidden"
        );

      }


      // -----------------------------------------------------
      // 4. UNLOCK PAGE SCROLLING
      // -----------------------------------------------------

      document.body.classList.remove(
        "landing-open"
      );


      // -----------------------------------------------------
      // 5. MOVE TO INTRO SECTION
      // -----------------------------------------------------

          // -----------------------------------------------------
// 5. MOVE TO INTRO SECTION
// -----------------------------------------------------

    if (intro) {
    
      setTimeout(function () {
    
        intro.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
    
        // Start individual name reveals after the intro opens
        setTimeout(function () {
    
          intro.classList.add("intro-names-reveal");
    
        }, 700);
    
      }, 350);
    
    }

    }
  );

}


/* =====================================================
   CELEBRATION CAROUSEL — INFINITE LOOP
   ===================================================== */

(function () {

  const carousel = document.getElementById("eventCarousel");

  if (!carousel) return;

  const originalSlides = Array.from(
    carousel.querySelectorAll(".event-slide")
  );

  if (originalSlides.length !== 5) return;

  // Create copies before and after the original cards
  const beforeClones = originalSlides.map(slide => {
    const clone = slide.cloneNode(true);
    clone.classList.add("carousel-clone");
    return clone;
  });

  const afterClones = originalSlides.map(slide => {
    const clone = slide.cloneNode(true);
    clone.classList.add("carousel-clone");
    return clone;
  });

  beforeClones.reverse().forEach(clone => {
    carousel.prepend(clone);
  });

  afterClones.forEach(clone => {
    carousel.append(clone);
  });

  let middleStart = 0;
  let groupWidth = 0;
  let scrollTimer;
  let isAdjusting = false;

  function getCenteredPosition(slide) {
    const carouselRect = carousel.getBoundingClientRect();
    const slideRect = slide.getBoundingClientRect();

    return carousel.scrollLeft +
      slideRect.left -
      carouselRect.left -
      (carousel.clientWidth - slideRect.width) / 2;
  }

  function setupCarousel() {

    const allSlides = Array.from(
      carousel.querySelectorAll(".event-slide")
    );

    const middleFirst = allSlides[5];
    const beforeFirst = allSlides[0];

    middleStart = getCenteredPosition(middleFirst);

    groupWidth =
      middleStart - getCenteredPosition(beforeFirst);

    // Start with Haldi
    carousel.scrollLeft = middleStart;
  }

  function handleInfiniteScroll() {

    if (isAdjusting) return;

    clearTimeout(scrollTimer);

    scrollTimer = setTimeout(function () {

      if (carousel.scrollLeft < middleStart - groupWidth / 2) {

        isAdjusting = true;
        carousel.scrollLeft += groupWidth;

      } else if (
        carousel.scrollLeft > middleStart + groupWidth / 2
      ) {

        isAdjusting = true;
        carousel.scrollLeft -= groupWidth;

      }

      requestAnimationFrame(function () {
        isAdjusting = false;
      });

    }, 100);
  }

  // Wait until all five images have loaded
  const images = Array.from(carousel.querySelectorAll("img"));

  Promise.all(
    images.map(img => {
      if (img.complete) return Promise.resolve();

      return new Promise(resolve => {
        img.addEventListener("load", resolve, { once: true });
        img.addEventListener("error", resolve, { once: true });
      });
    })
  ).then(function () {

    setupCarousel();

    carousel.addEventListener("scroll", handleInfiniteScroll);

  });

  // Recalculate when screen orientation or size changes
  window.addEventListener("resize", function () {
    setupCarousel();
  });

})();

