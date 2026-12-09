const question = document.getElementById('question');
const choices = Array.from(document.getElementsByClassName('choice-text'));
const progressText = document.getElementById('progressText');
const scoreText = document.getElementById('score');
const progressBarFull = document.getElementById('progressBarFull');
const loader = document.getElementById('loader');
const game = document.getElementById('game');

let currentQuestion = {};
let acceptingAnswers = false;
let score = 0;
let questionCounter = 0;
let availableQuestions = [];
let questions = [];

fetch('questions.json')
    .then((res) => {
        return res.json();
    })
    .then((loadedQuestions) => {
        questions = loadedQuestions;
        startGame();
    })
    .catch((err) => {
        console.error("حدث خطأ أثناء تحميل ملف الأسئلة:", err);
    });

const CORRECT_BONUS = 10;
let MAX_QUESTIONS = 0;

startGame = () => {
    questionCounter = 0;
    score = 0;
    availableQuestions = [...questions];
    MAX_QUESTIONS = 10; 

    if (loader) loader.classList.add('hidden');
    if (game) game.classList.remove('hidden');

    getNewQuestion();
};

getNewQuestion = () => {
    if (availableQuestions.length === 0 || questionCounter >= MAX_QUESTIONS) {
        localStorage.setItem('mostRecentScore', score);
        return window.location.assign('end.html');
    }
    questionCounter++;

    progressText.innerText = `السؤال ${questionCounter} من ${MAX_QUESTIONS}`;
    progressBarFull.style.width = `${(questionCounter / MAX_QUESTIONS) * 100}%`;

    const questionIndex = Math.floor(Math.random() * availableQuestions.length);
    currentQuestion = availableQuestions[questionIndex];
    question.innerText = currentQuestion.question;

    choices.forEach((choice) => {
        const number = choice.dataset['number'];
        choice.innerText = currentQuestion['choice' + number];
    });

    availableQuestions.splice(questionIndex, 1);
    acceptingAnswers = true;
};

choices.forEach((choice) => {
    const container = choice.parentElement;

    container.addEventListener('click', () => {
        if (!acceptingAnswers) return;

        acceptingAnswers = false;
        const selectedAnswer = choice.dataset['number'];
        const correctAnswer = currentQuestion.answer;

        if (selectedAnswer == correctAnswer) {
            incrementScore(CORRECT_BONUS);
            container.classList.add('correct'); 
        } else {
            container.classList.add('incorrect'); 
            
            choices.forEach(c => {
                if (c.dataset['number'] == correctAnswer) {
                    c.parentElement.classList.add('correct');
                }
            });
        }

        setTimeout(() => {
            choices.forEach(c => {
                c.parentElement.classList.remove('correct', 'incorrect');
            });
            getNewQuestion();
        }, 1200);
    });
});

incrementScore = (num) => {
    score += num;
    scoreText.innerText = score;
};