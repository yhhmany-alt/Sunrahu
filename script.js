
// sunrahu christmas

// scroll reveals

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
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
} else {
  revealItems.forEach((item) => {
    item.classList.add("visible");
  });
}


// images

function addImage(containerId, imageUrl, altText) {
  const container = document.getElementById(containerId);

  if (!container) return;

  const image = document.createElement("img");

  image.src = imageUrl;
  image.alt = altText;
  image.className = "random-gif";

  image.onerror = () => {
    image.remove();
  };

  container.appendChild(image);
}


// original images

addImage(
  "mommy-one",
  "https://files.catbox.moe/oj4xtc.gif",
  "makima"
);

addImage(
  "mommy-two",
  "https://files.catbox.moe/9asoun.jpg",
  "yor"
);


// rat photo

const ratPhoto =
  "https://upload.wikimedia.org/wikipedia/commons/9/9f/Grey_pet_rat.jpg";


function createRat(className) {
  const rat = document.createElement("img");

  rat.src = ratPhoto;
  rat.alt = "gray fancy rat";
  rat.className = className;
  rat.draggable = false;

  rat.onerror = () => {
    rat.remove();
  };

  return rat;
}


// first rats

const earlyRatArea = document.getElementById("early-rats");

if (earlyRatArea) {
  for (let i = 0; i < 4; i++) {
    earlyRatArea.appendChild(createRat("early-rat"));
  }
}


// more rats

const moreRatArea = document.getElementById("more-rats");

if (moreRatArea) {
  for (let i = 0; i < 12; i++) {
    const rat = createRat("middle-rat");

    rat.style.transform =
      `rotate(${Math.random() * 40 - 20}deg)`;

    moreRatArea.appendChild(rat);
  }
}


// the invasion

const invasion = document.getElementById("invasion");
const ratStorm = document.getElementById("rat-storm");

let invasionStarted = false;

function startRatInvasion() {
  if (!ratStorm || !invasion) return;

  const totalRats = 280;

  for (let i = 0; i < totalRats; i++) {
    const rat = createRat("invading-rat");

    const size = Math.random() * 150 + 65;

    rat.style.width = size + "px";
    rat.style.left = Math.random() * 98 + "%";
    rat.style.top = Math.random() * 96 + "%";

    rat.style.setProperty(
      "--rotation",
      Math.random() * 90 - 45 + "deg"
    );

    rat.style.animationDelay =
      Math.random() * 3 + "s";

    rat.style.zIndex =
      Math.floor(Math.random() * 4) + 1;

    ratStorm.appendChild(rat);
  }
}


if (invasion && "IntersectionObserver" in window) {
  const invasionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !invasionStarted) {
        invasionStarted = true;
        startRatInvasion();
        invasionObserver.disconnect();
      }
    });
  }, {
    threshold: 0.1
  });

  invasionObserver.observe(invasion);
} else if (invasion) {
  startRatInvasion();
}
