
// sunrahu christmas

// scroll reveals
const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealItems.forEach((item) => {
  revealObserver.observe(item);
});


// makima and yor
// add your original gifs to the images folder

function addGif(containerId, imagePath, altText) {
  const container = document.getElementById(containerId);

  if (!container) return;

  const image = document.createElement("img");

  image.src = imagePath;
  image.alt = altText;
  image.className = "random-gif";

  image.onerror = () => {
    image.remove();
  };

  container.appendChild(image);
}

addGif("mommy-one", "images/makima.gif", "makima");
addGif("mommy-two", "images/yor.gif", "yor");


// RAT PHOTOS
// these must be real gray rat photos in your images folder

const ratImages = [
  "images/rat-1.jpg",
  "images/rat-2.jpg",
  "images/rat-3.jpg"
];

function createRat(className) {
  const rat = document.createElement("img");

  rat.src = ratImages[
    Math.floor(Math.random() * ratImages.length)
  ];

  rat.alt = "gray fancy rat";
  rat.className = className;

  // never show a broken or missing image
  rat.onerror = () => {
    rat.remove();
  };

  return rat;
}


// first little rat appearance

const earlyRatArea = document.getElementById("early-rats");

if (earlyRatArea) {
  const firstRat = createRat("early-rat");
  earlyRatArea.appendChild(firstRat);
}


// THE RAT INVASION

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

if (invasion) {
  invasionObserver.observe(invasion);
}


function startRatInvasion() {
  const totalRats = 110;

  for (let i = 0; i < totalRats; i++) {
    const rat = createRat("invading-rat");

    rat.style.left = Math.random() * 100 + "%";
    rat.style.top = Math.random() * 100 + "%";

    rat.style.animationDelay =
      Math.random() * 4 + "s";

    rat.style.setProperty(
      "--rotation",
      Math.random() * 70 - 35 + "deg"
    );

    ratStorm.appendChild(rat);
  }

  invasion.classList.add("rat-takeover");
}
