const startScreen = document.querySelector("#start-screen");
const quizScreen = document.querySelector("#quiz-screen");
const resultScreen = document.querySelector("#result-screen");

const startBtn = document.querySelector("#start-btn");
const restartBtn = document.querySelector("#restart-btn");

const questionText = document.querySelector("#question-text");
const answersContainer = document.querySelector("#answers-container");

const timer = document.querySelector("#timer");
const scoreDisplay = document.querySelector("#score-display");
const resultText = document.querySelector(".result-text");

const select = document.querySelector("#difficulty");
const recordText = document.querySelector(".r");

let questionIndex = 0;
let score = 0;
let interval;

let currentQuestions = [];

let highScore = Number(localStorage.getItem("quizHighScore")) || 0;
recordText.textContent = highScore;


// =========================
// ПИТАННЯ
// =========================

const questions = {

    easy: [
        {
            question: "Яка їжа не асоціюється з Україною?",
            answers: ["Сало", "Борщ", "Вареники", "Салат Цезар"],
            correct: 3
        },
        {
            question: "Яка столиця України?",
            answers: ["Київ", "Львів", "Одеса", "Харків"],
            correct: 0
        },
        {
            question: "Який тепер рік?",
            answers: ["2026", "2000", "2013", "2018"],
            correct: 0
        },
        {
            question: "За що відповідає стиль і вигляд сайту?",
            answers: ["CSS", "Python", "HTML", "JS"],
            correct: 0
        },
        {
            question: "Яку машину створив Ілон Маск?",
            answers: ["Ауді", "Бентлі", "Рено", "Тесла"],
            correct: 3
        }
    ],

    medium: [
        {
            question: "В якому році створили перші сучасні електронні комп'ютери?",
            answers: ["1983", "1981", "1958", "1946"],
            correct: 3
        },
        {
            question: "Windows 7 створили в",
            answers: ["2009", "2010", "2005", "2007"],
            correct: 0
        },
        {
            question: "Як називається одна з найдовших річок у світі?",
            answers: ["Янцзи", "Міссісіпі", "Ніл", "Амазонка"],
            correct: 2
        },
        {
            question: "Яка тварина бігає найшвидше?",
            answers: ["Пантера", "Гепард", "Лев", "Антилопа"],
            correct: 1
        },
        {
            question: "Яка річка вважається найкоротшою у світі?",
            answers: ["Ді-Лав", "Ариль", "Роу", "Репруа"],
            correct: 3
        }
    ],

    hard: [
        {
            question: "Яка з цих країн є найспекотнішою за кліматом?",
            answers: ["Україна", "Італія", "Франція", "Іспанія"],
            correct: 3
        },
        {
            question: "Яка педаль у машині відповідає за газ?",
            answers: ["Права педаль", "Ліва педаль", "Середня педаль"],
            correct: 0
        },
        {
            question: "Хто був першою людиною, яка полетіла в космос?",
            answers: ["Леонов", "Гленн", "Армстронг", "Гагарін"],
            correct: 3
        },
        {
            question: "Хто написав картину «Мона Ліза»?",
            answers: ["Пікассо", "Клод Моне", "Ван Гог", "Да Вінчі"],
            correct: 3
        },
        {
            question: "Яка з цих ігор є азартною?",
            answers: ["Покер", "Доміно", "Шахи", "Рулетка"],
            correct: 0
        }
    ]
};


// =========================
// ПОЧАТОК ГРИ
// =========================

function startGame() {

    startScreen.classList.add("hide");
    resultScreen.classList.add("hide");
    quizScreen.classList.remove("hide");

    questionIndex = 0;
    score = 0;

    const difficulty = select.value;

    currentQuestions = questions[difficulty];

    scoreDisplay.textContent = "Бали: " + score;

    showQuestion(currentQuestions[questionIndex]);
}


// =========================
// ПОКАЗ ПИТАННЯ
// =========================

function showQuestion(question) {

    clearInterval(interval);

    startTimer();

    answersContainer.innerHTML = "";

    questionText.textContent = question.question;

    for (let i = 0; i < question.answers.length; i++) {

        const button = document.createElement("button");

        button.textContent = question.answers[i];

        button.classList.add("answer-btn");

        button.onclick = function () {
            checkAnswer(button, i);
        };

        answersContainer.appendChild(button);
    }
}


// =========================
// ТАЙМЕР
// =========================

function startTimer() {

    let timeLeft = 15;

    timer.textContent = "Час: " + timeLeft;

    interval = setInterval(function () {

        timeLeft--;

        timer.textContent = "Час: " + timeLeft;

        if (timeLeft <= 0) {

            clearInterval(interval);

            nextQuestion();
        }

    }, 1000);
}


// =========================
// ПЕРЕВІРКА ВІДПОВІДІ
// =========================

function checkAnswer(button, answerIndex) {

    clearInterval(interval);

    const currentQuestion = currentQuestions[questionIndex];

    if (answerIndex === currentQuestion.correct) {

        button.classList.add("correct");

        score++;

        scoreDisplay.textContent = "Бали: " + score;

    } else {

        button.classList.add("wrong");

        // Показуємо правильну відповідь
        const buttons = document.querySelectorAll(".answer-btn");

        buttons[currentQuestion.correct].classList.add("correct");
    }

    const buttons = document.querySelectorAll(".answer-btn");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
    }

    setTimeout(function () {
        nextQuestion();
    }, 1000);
}


// =========================
// НАСТУПНЕ ПИТАННЯ
// =========================

function nextQuestion() {

    questionIndex++;

    if (questionIndex < currentQuestions.length) {

        showQuestion(currentQuestions[questionIndex]);

    } else {

        showResult();
    }
}


// =========================
// РЕЗУЛЬТАТ
// =========================

function showResult() {

    clearInterval(interval);

    quizScreen.classList.add("hide");
    resultScreen.classList.remove("hide");

    const accuracy = Math.round(
        (score / currentQuestions.length) * 100
    );

    resultText.textContent =
        "Твій результат: " +
        score +
        " з " +
        currentQuestions.length +
        " (" +
        accuracy +
        "%)";

    // Новий рекорд
    if (score > highScore) {

        highScore = score;

        localStorage.setItem(
            "quizHighScore",
            highScore
        );

        recordText.textContent = highScore;
    }
}


// =========================
// КНОПКИ
// =========================

startBtn.onclick = startGame;

restartBtn.onclick = startGame;
