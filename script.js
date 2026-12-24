
// sunrahu christmas ♡

// reveal things as they enter the screen
const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

revealItems.forEach((item) => {
  revealObserver.observe(item);
});


// early rat appearances
const earlyRatArea = document.getElementById("early-rats");

const ratImages = [
  "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=300",
  "https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=300"
];

function addEarlyRat() {
  const rat = document.createElement("img");
  rat.src = ratImages[Math.floor(Math.random() * ratImages.length)];
  rat.alt = "a little gray rat";
  rat.className = "early-rat";
  earlyRatArea.appendChild(rat);
}

addEarlyRat();


// the great rat invasion
const invasion = document.getElementById("invasion");
const ratStorm = document.getElementById("rat-storm");

let invasionStarted = false;

const invasionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !invasionStarted) {
      invasionStarted = true;
      startRatInvasion();
    }
  });
}, {
  threshold: 0.1
});

invasionObserver.observe(invasion);

function startRatInvasion() {
  const totalRats = 90;

  for (let i = 0; i < totalRats; i++) {
    const rat = document.createElement("img");

    rat.src = ratImages[i % ratImages.length];
    rat.alt = "gray rat";
    rat.className = "invading-rat";

    rat.style.left = Math.random() * 100 + "%";
    rat.style.top = Math.random() * 100 + "%";
    rat.style.animationDelay = Math.random() * 3 + "s";
    rat.style.setProperty("--rotation", Math.random() * 50 - 25 + "deg");

    ratStorm.appendChild(rat);
  }

  invasion.classList.add("rat-takeover");
}
