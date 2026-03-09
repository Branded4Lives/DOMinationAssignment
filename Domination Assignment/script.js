const quizData = [
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["if", "let", "for", "return"],
    answer: 1
  },
  {
    question: "Which symbol means strict equality?",
    options: ["=", "==", "===", "!="],
    answer: 2
  },
  {
    question: "Which array method adds an item to the end of an array?",
    options: ["push()", "pop()", "shift()", "slice()"],
    answer: 0
  },
  {
    question: "Which method is used to print something to the console?",
    options: ["console.log()", "print()", "show()", "display()"],
    answer: 0
  },
  {
    question: "Which of these is used to store multiple values in one variable?",
    options: ["string", "array", "number", "boolean"],
    answer: 1
  }
];

let currentQuestionIndex = 0;
let score = 0;

const startContainer = document.getElementById("start-container");
const startButton = document.getElementById("start-button");

const questionContainer = document.getElementById("question-container");
const optionsContainer = document.getElementById("options-container");
const nextButton = document.getElementById("next-button");
const quizContainer = document.getElementById("quiz-container");

const scoreContainer = document.getElementById("score-container");
const scoreText = document.getElementById("score");
const restartButton = document.getElementById("restart-button");

function loadQuestion() {
  const currentQuestion = quizData[currentQuestionIndex];
  questionContainer.textContent = currentQuestion.question;
  optionsContainer.innerHTML = "";

  nextButton.disabled = true;

  currentQuestion.options.forEach(function (option, index) {
    const button = document.createElement("button");
    button.textContent = option;

    button.addEventListener("click", function () {
      selectOption(index);
    });

    optionsContainer.appendChild(button);
  });
}

function selectOption(selectedIndex) {
  const currentQuestion = quizData[currentQuestionIndex];
  const buttons = optionsContainer.children;

  for (let i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;

    if (i === currentQuestion.answer) {
      buttons[i].classList.add("correct");
      buttons[i].textContent = "✔ " + buttons[i].textContent;
    }

    if (i === selectedIndex && i !== currentQuestion.answer) {
      buttons[i].classList.add("incorrect");
      buttons[i].textContent = "✖ " + buttons[i].textContent;
    }
  }

  if (selectedIndex === currentQuestion.answer) {
    score++;
  }

  nextButton.disabled = false;
}

startButton.addEventListener("click", function () {
  startContainer.classList.add("hidden");
  quizContainer.classList.remove("hidden");

  currentQuestionIndex = 0;
  score = 0;

  loadQuestion();
});

nextButton.addEventListener("click", function () {
  currentQuestionIndex++;

  if (currentQuestionIndex < quizData.length) {
    loadQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  quizContainer.classList.add("hidden");
  scoreContainer.classList.remove("hidden");
  scoreText.textContent = `You scored ${score} out of ${quizData.length}`;
}

function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;

  scoreContainer.classList.add("hidden");
  startContainer.classList.remove("hidden");
}

restartButton.addEventListener("click", restartQuiz);