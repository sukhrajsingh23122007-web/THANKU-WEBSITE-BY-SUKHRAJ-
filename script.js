
"use strict";

// =====================================
// ELEMENTS
// =====================================

const welcomeScreen = document.getElementById("welcomeScreen");
const nameStep = document.getElementById("nameStep");
const wishStep = document.getElementById("wishStep");

const nameForm = document.getElementById("nameForm");
const wishForm = document.getElementById("wishForm");

const visitorName = document.getElementById("visitorName");
const backButton = document.getElementById("backButton");
const selectionError = document.getElementById("selectionError");

const mainWebsite = document.getElementById("mainWebsite");
const personalGreeting = document.getElementById("personalGreeting");
const personalMessage = document.getElementById("personalMessage");

const giftButton = document.getElementById("giftButton");
const giftReveal = document.getElementById("giftReveal");
const confettiLayer = document.getElementById("confettiLayer");


// =====================================
// VISITOR INFORMATION
// =====================================

let visitor = {
  name: "",
  wishTypes: []
};


// =====================================
// STEP 1: ASK NAME
// =====================================

nameForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const name = visitorName.value.trim();

  if (!name) {
    visitorName.focus();
    return;
  }

  // Normalize extra spaces
  visitor.name = name.replace(/\s+/g, " ");

  nameStep.hidden = true;
  wishStep.hidden = false;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


// =====================================
// GO BACK TO NAME STEP
// =====================================

backButton.addEventListener("click", function() {

  wishStep.hidden = true;
  nameStep.hidden = false;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  visitorName.focus();

});


// =====================================
// PERSONALIZED MESSAGES
// =====================================

const wishMessages = {

  "WhatsApp Message":
    "Your WhatsApp message brought a big smile to my face. Thank you for remembering my special day and taking the time to send such a lovely wish. 🤎",

  "Phone Call":
    "It was so lovely hearing your voice on my special day! Thank you for taking the time to call and make my birthday even more memorable. 🤎",

  "Instagram / Social Media":
    "Your lovely post, story or message made my birthday feel extra special. Thank you for sharing your wishes with me! 🤎",

  "In Person":
    "Thank you for taking the time to wish me personally. Seeing you and receiving your wishes made my birthday even more memorable. 🤎",

  "Gift + Wish":
    "Your thoughtful gift and beautiful wishes made my birthday extra special. Thank you for putting so much thought into making me smile! 🤎",

  "Other":
    "However you chose to send your wishes, I'm genuinely grateful. Thank you for remembering my special day and making it brighter! 🤎"

};


// =====================================
// STEP 2: ASK WISH TYPE
// =====================================

wishForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const selectedOptions = Array.from(
    wishForm.querySelectorAll('input[name="wishType"]:checked')
  );

  if (selectedOptions.length === 0) {
    selectionError.hidden = false;
    return;
  }

  selectionError.hidden = true;

  visitor.wishTypes = selectedOptions.map(
    option => option.value
  );

  showPersonalizedWebsite();

});


// =====================================
// BUILD PERSONALIZED MESSAGE
// =====================================

function createThankYouMessage(types) {

  const messages = types.map(type => wishMessages[type]);

  if (messages.length === 1) {
    return messages[0];
  }

  if (messages.length === 2) {
    return messages.join("\n\n");
  }

  return messages.join("\n\n");

}


// =====================================
// SHOW PERSONALIZED WEBSITE
// =====================================

function showPersonalizedWebsite() {

  // Personalized greeting
  personalGreeting.textContent =
    `Dear ${visitor.name}! 🤎`;

  // Personalized thank-you message
  personalMessage.textContent =
    createThankYouMessage(visitor.wishTypes);

  // Hide welcome screen
  welcomeScreen.hidden = true;

  // Show full website
  mainWebsite.hidden = false;

  // Start scroll animations
  observeSections();

  // Start from top
  window.scrollTo({
    top: 0,
    behavior: "instant"
  });

}


// =====================================
// GIFT BOX ANIMATION
// =====================================

let giftOpened = false;

giftButton.addEventListener("click", function() {

  if (giftOpened) return;

  giftOpened = true;

  // Open gift lid
  giftButton.classList.add("opened");

  giftButton.setAttribute("aria-expanded", "true");

  giftButton.querySelector(".gift-label").textContent =
    "Your Surprise Is Here! 🤎";

  giftButton.querySelector(".gift-hint").textContent =
    "A little something just for you.";

  // Reveal teddy image
  setTimeout(function() {

    giftReveal.hidden = false;

    giftReveal.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    createConfetti();

  }, 850);

});


// =====================================
// CONFETTI CELEBRATION
// =====================================

function createConfetti() {

  const colors = [
    "#D8B58A",
    "#F3E5D5",
    "#A87950",
    "#E8C9A8"
  ];

  for (let i = 0; i < 65; i++) {

    const piece = document.createElement("span");

    piece.className = "confetti";

    piece.style.left =
      Math.random() * 100 + "vw";

    piece.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    piece.style.animationDelay =
      Math.random() * 1.5 + "s";

    piece.style.animationDuration =
      (2 + Math.random() * 2) + "s";

    piece.style.transform =
      `rotate(${Math.random() * 360}deg)`;

    confettiLayer.appendChild(piece);

    setTimeout(function() {
      piece.remove();
    }, 5000);

  }

}


// =====================================
// SCROLL REVEAL ANIMATIONS
// =====================================

let sectionObserver;

function observeSections() {

  const sections = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {

    sections.forEach(section => {
      section.classList.add("visible");
    });

    return;
  }

  sectionObserver = new IntersectionObserver(
    function(entries) {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          sectionObserver.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

}


// =====================================
// INITIAL PAGE SETUP
// =====================================

window.addEventListener("load", function() {

  mainWebsite.hidden = true;

  wishStep.hidden = true;

  nameStep.hidden = false;

  visitorName.focus();

});
