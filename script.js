const questions = [
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: 3
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Central Style Sheets",
            "Cascading Style Sheets",
            "Computer Style System",
            "Colorful Style Syntax"
        ],
        answer: 1
    },
    {
        question: "What does HTML stand for?",
        options: [
            "HyperText Markup Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language",
            "Hyperlink Machine Language"
        ],
        answer: 0
    },
    {
        question: "Which company developed Java?",
        options: ["Microsoft", "Sun Microsystems", "Google", "IBM"],
        answer: 1
    },
    {
        question: "What does SQL stand for?",
        options: [
            "Structured Question Language",
            "Stylish Query Language",
            "Statement Query Language",
            "Structured Query Language"
        ],
        answer: 3
    }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;
let timer;
let timeLeft = 15;
let confirmed = false;

function startTimer() {
    timeLeft = 15;
    confirmed = false;
    document.getElementById("timer").textContent = timeLeft;
    document.getElementById("nextBtn").classList.add("hidden");
    document.getElementById("confirmBtn").classList.add("hidden");

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            showCorrectAnswer();
        }
    }, 1000);
}

function loadQuestion() {
    clearInterval(timer);
    startTimer();

    selectedOption = null;

    const questionBox = document.getElementById("question-box");
    const optionsContainer = document.getElementById("options");

    questionBox.textContent = questions[currentQuestion].question;
    optionsContainer.innerHTML = "";

    questions[currentQuestion].options.forEach((option, index) => {
        const div = document.createElement("div");
        div.classList.add("option");
        div.textContent = option;
        div.onclick = () => selectOption(div, index);
        optionsContainer.appendChild(div);
    });
}

function selectOption(element, index) {
    if (document.querySelector(".option.disabled")) return; 

    selectedOption = index;
    const options = document.querySelectorAll(".option");
    options.forEach(opt => opt.classList.remove("selected"));
    element.classList.add("selected");

    document.getElementById("confirmBtn").classList.remove("hidden");
}

function confirmAnswer() {
    if (selectedOption === null || confirmed) return;

    confirmed = true;
    clearInterval(timer);

    showCorrectAnswer();

    document.getElementById("confirmBtn").classList.add("hidden");
    document.getElementById("nextBtn").classList.remove("hidden");
}

function showCorrectAnswer() {
    const options = document.querySelectorAll(".option");

    options.forEach((option, index) => {
        option.classList.add("disabled");

        if (index === questions[currentQuestion].answer) {
            option.style.background = "lightgreen";
        }

        if (selectedOption !== null && selectedOption === index && selectedOption !== questions[currentQuestion].answer) {
            option.style.background = "lightcoral";
        }
    });

    // If time runs out before confirm, Next must appear
    document.getElementById("confirmBtn")?.classList.add("hidden");
    document.getElementById("nextBtn").classList.remove("hidden");
}

function nextQuestion() {
    clearInterval(timer);

    if (selectedOption === questions[currentQuestion]?.answer) {
        score++;
    }

    const options = document.querySelectorAll(".option");
    options.forEach(option => {
        option.style.background = "";
        option.classList.remove("disabled", "selected");
    });

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz-container").classList.add("hidden");
    document.getElementById("result-container").classList.remove("hidden");
    document.getElementById("score").textContent = `${score} / ${questions.length}`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedOption = null;

    document.getElementById("quiz-container").classList.remove("hidden");
    document.getElementById("result-container").classList.add("hidden");

    loadQuestion();
}

loadQuestion();
