const questions = [
  {
    question: "Какой цвет неба?",
    answers: ["Синий", "Зеленый", "Красный"],
    correct: 0
  },
  {
    question: "Сколько будет 2+2?",
    answers: ["3", "4", "5"],
    correct: 1
  },
  {
    question: "Какая столица Франции?",
    answers: ["Берлин", "Париж", "Лондон"],
    correct: 1
  },
  {
    question: "Какой язык программирования мы используем?",
    answers: ["Python", "JavaScript", "Java"],
    correct: 1
  }
];


let currentIndex = 0;
let score = 0;

const questionArea = document.getElementById('question-area');
const answersArea = document.getElementById('answers-area');
const resultDiv = document.getElementById('result');

function showQuestion() {
    const currentQ = questions[currentIndex];
    questionArea.textContent = `Вопрос ${currentIndex + 1}: ${currentQ.question}`;
    questionArea.style.animation = 'none';
    void questionArea.offsetWidth; // перезапуск анимации
    questionArea.style.animation = null;

    answersArea.innerHTML = '';
    currentQ.answers.forEach((answer, idx) => {
        const btn = document.createElement('button');
        btn.textContent = answer;
        btn.onclick = () => selectAnswer(idx);
        answersArea.appendChild(btn);
    });
}

const container = document.getElementById('test-container');

function selectAnswer(choice) {
    const buttons = answersArea.querySelectorAll('button');
    buttons.forEach((btn, index) => {
        if (index === questions[currentIndex].correct) {
            btn.style.backgroundColor = '#2ecc71';
        } else if (index === choice) {
            btn.style.backgroundColor = '#e74c3c';
        } else {
            btn.style.backgroundColor = '#6b4c9a';
        }
        btn.disabled = true;
    });

    if (choice === questions[currentIndex].correct) {
        score++;
    }
    setTimeout(() => {
        currentIndex++;
        if (currentIndex < questions.length) {
            showQuestion();
            updateProgress();
        } else {
            finishTest(score >= passingScore);

        }
    }, 1500);
}

showQuestion();

function updateProgress() {
    const percent = ((currentIndex) / questions.length) * 100;
    document.getElementById('progress-bar').style.width = percent + '%';
}
let timeLeft = 60;
const timerElement = document.getElementById('timer');

const passingScore = Math.ceil(questions.length * 0.7); // проходной балл 70%

const timerId = setInterval(() => {
    if (timeLeft <= 0) {
        clearInterval(timerId);
        if (score >= passingScore) {
            finishTest(true);
        } else {
            finishTest(false);
        }
    } else {
        timeLeft--;
        timerElement.textContent = `Время: ${timeLeft}`;
    }
}, 1000);

function finishTest(passed) {
    container.innerHTML = `
    <h2>Тест завершён!</h2>
    <p>Ваш результат: ${score} из ${questions.length}</p>
    <div style="padding: 20px; border-radius: 15px; margin-top: 20px; box-shadow: 0 8px 20px rgba(100,100,100,0.3); background: ${passed ? '#d9f3d9' : '#f3d9d9'}; border: 3px solid ${passed ? '#3c763d' : '#a94442'};">
      <h3>${passed ? 'Сертификат' : 'Тест не пройден'}</h3>
      <p>${passed ? 'Поздравляем, вы успешно прошли тест!' : 'К сожалению, вы не набрали достаточное количество баллов.'}</p>
    </div>
  `;
}