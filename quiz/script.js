const questions = [
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
    answer: "Delhi"
  },
  {
    question: "Which language is used for web apps?",
    options: ["Python", "JavaScript", "C++", "Java"],
    answer: "JavaScript"
  },
  {
    question: "2 + 2 = ?",
    options: ["3", "4", "5", "6"],
    answer: "4"
  }
];

let currentIndex = 0;
let score = 0;
let selected = null;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");

function loadQuestion() {
  selected = null;
  questionEl.textContent = questions[currentIndex].question;
  optionsEl.innerHTML = "";

  questions[currentIndex].options.forEach(option => {
    const btn = document.createElement("div");
    btn.textContent = option;
    btn.classList.add("option");

    btn.onclick = () => {
      selected = option;

      // highlight selection
      document.querySelectorAll(".option").forEach(o => o.style.background = "#eee");
      btn.style.background = "#cce5ff";
    };

    optionsEl.appendChild(btn);
  });
}

nextBtn.onclick = () => {
  if (!selected) {
    alert("Please select an option!");
    return;
  }

  if (selected === questions[currentIndex].answer) {
    score++;
  }

  currentIndex++;

  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  questionEl.style.display = "none";
  optionsEl.style.display = "none";
  nextBtn.style.display = "none";

  resultEl.textContent = `Your Score: ${score} / ${questions.length}`;
}

// initial load
loadQuestion();