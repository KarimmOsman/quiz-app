import Quiz from "./quiz.js";
particlesJS("particles-js", {
  particles: {
    number: {
      value: 80,
      density: {
        enable: true,
        value_area: 800,
      },
    },
    color: {
      value: "#4CAF50",
    },
    shape: {
      type: "circle",
      stroke: {
        width: 0,
        color: "#000000",
      },
      polygon: {
        nb_sides: 5,
      },
    },
    opacity: {
      value: 0.5,
      random: false,
      anim: {
        enable: false,
        speed: 1,
        opacity_min: 0.1,
        sync: false,
      },
    },
    size: {
      value: 3,
      random: true,
      anim: {
        enable: false,
        speed: 40,
        size_min: 0.1,
        sync: false,
      },
    },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#2196F3",
      opacity: 0.4,
      width: 1,
    },
    move: {
      enable: true,
      speed: 3,
      direction: "none",
      random: false,
      straight: false,
      out_mode: "out",
      bounce: false,
      attract: {
        enable: false,
        rotateX: 600,
        rotateY: 1200,
      },
    },
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: {
        enable: true,
        mode: "grab",
      },
      onclick: {
        enable: true,
        mode: "push",
      },
      resize: true,
    },
    modes: {
      grab: {
        distance: 140,
        line_linked: {
          opacity: 1,
        },
      },
      push: {
        particles_nb: 4,
      },
    },
  },
  retina_detect: true,
});

const settingsForm = document.getElementById("settings-form");
const restartBtn = document.getElementById("restart-btn");
let currentQuiz = null;

settingsForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const amount = parseInt(document.getElementById("amount").value);
  const category = document.getElementById("category").value;
  const difficulty = document.getElementById("difficulty").value;

  if (amount < 1 || amount > 50 || isNaN(amount)) {
    console.error("Number of questions must be between 1 and 50.");
    return;
  }

  const settings = { amount, category, difficulty };
  currentQuiz = new Quiz(settings);
  currentQuiz.getQuestions();
});

restartBtn.addEventListener("click", function () {
  document.getElementById("results").classList.remove("animate__fadeIn");
  document.getElementById("results").classList.add("animate__fadeOut");

  document.getElementById("results").addEventListener(
    "animationend",
    () => {
      document.getElementById("results").style.display = "none";
      document.getElementById("results").classList.remove("animate__fadeOut");
      document.getElementById("results").classList.add("d-none");

      document.getElementById("settings").style.display = "block";
      document.getElementById("settings").classList.add("animate__fadeIn");

      currentQuiz = null;
    },
    { once: true }
  );
});
