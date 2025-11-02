// Simple Authentication
let currentUser = localStorage.getItem('currentUser');

document.getElementById('loginBtn').addEventListener('click', () => showAuth('login'));
document.getElementById('registerBtn').addEventListener('click', () => showAuth('register'));
document.getElementById('logoutBtn').addEventListener('click', logout);

function showAuth(type) {
  hideSections();
  const title = type === 'login' ? 'Login' : 'Register';
  document.getElementById('auth-title').innerText = title;
  document.getElementById('auth-section').classList.remove('hidden');
  document.getElementById('auth-form').onsubmit = (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    handleAuth(type, username, password);
  };
}

function handleAuth(type, username, password) {
  let users = JSON.parse(localStorage.getItem('users')) || {};
  if (type === 'register') {
    if (users[username]) return alert('Username already exists!');
    users[username] = password;
    localStorage.setItem('users', JSON.stringify(users));
    alert('Registration successful!');
    showHome();
  } else {
    if (users[username] === password) {
      currentUser = username;
      localStorage.setItem('currentUser', username);
      alert('Login successful!');
      showHome();
    } else alert('Invalid credentials!');
  }
}

function logout() {
  currentUser = null;
  localStorage.removeItem('currentUser');
  showHome();
}

// Navigation
document.getElementById('createQuizBtn').addEventListener('click', () => {
  if (!currentUser) return alert('Please log in first!');
  showSection('quiz-creation');
});
document.getElementById('takeQuizBtn').addEventListener('click', showQuizList);
document.getElementById('backHomeBtn').addEventListener('click', showHome);

function showHome() {
  hideSections();
  document.getElementById('home').classList.remove('hidden');
  document.getElementById('logoutBtn').style.display = currentUser ? 'inline' : 'none';
}

function hideSections() {
  document.querySelectorAll('section').forEach(s => s.classList.add('hidden'));
}

function showSection(id) {
  hideSections();
  document.getElementById(id).classList.remove('hidden');
}

// Quiz Creation
document.getElementById('addQuestionBtn').addEventListener('click', addQuestion);

function addQuestion() {
  const container = document.getElementById('questionsContainer');
  const questionDiv = document.createElement('div');
  questionDiv.innerHTML = `
    <input type="text" placeholder="Question" class="question-text" required />
    <input type="text" placeholder="Option A" class="option" required />
    <input type="text" placeholder="Option B" class="option" required />
    <input type="text" placeholder="Option C" class="option" required />
    <input type="text" placeholder="Option D" class="option" required />
    <input type="text" placeholder="Correct Option (A/B/C/D)" class="correct" required />
    <hr>
  `;
  container.appendChild(questionDiv);
}

document.getElementById('quizForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('quizTitle').value;
  const questions = [];
  document.querySelectorAll('#questionsContainer > div').forEach(div => {
    const qText = div.querySelector('.question-text').value;
    const options = Array.from(div.querySelectorAll('.option')).map(o => o.value);
    const correct = div.querySelector('.correct').value.toUpperCase();
    questions.push({ qText, options, correct });
  });
  let quizzes = JSON.parse(localStorage.getItem('quizzes')) || [];
  quizzes.push({ title, questions });
  localStorage.setItem('quizzes', JSON.stringify(quizzes));
  alert('Quiz Saved Successfully!');
  showHome();
});

// Quiz Listing and Taking
function showQuizList() {
  hideSections();
  document.getElementById('quiz-list').classList.remove('hidden');
  const list = document.getElementById('quizList');
  list.innerHTML = '';
  const quizzes = JSON.parse(localStorage.getItem('quizzes')) || [];
  quizzes.forEach((q, index) => {
    const li = document.createElement('li');
    li.textContent = q.title;
    li.addEventListener('click', () => takeQuiz(index));
    list.appendChild(li);
  });
}

let currentQuiz = null;

function takeQuiz(index) {
  const quizzes = JSON.parse(localStorage.getItem('quizzes'));
  currentQuiz = quizzes[index];
  hideSections();
  document.getElementById('quiz-taking').classList.remove('hidden');
  document.getElementById('quizTitleDisplay').innerText = currentQuiz.title;
  const qDisplay = document.getElementById('questionsDisplay');
  qDisplay.innerHTML = '';
  currentQuiz.questions.forEach((q, i) => {
    const div = document.createElement('div');
    div.innerHTML = `
      <p>${i + 1}. ${q.qText}</p>
      ${q.options.map((opt, j) => `
        <label>
          <input type="radio" name="q${i}" value="${String.fromCharCode(65 + j)}"> ${opt}
        </label><br>
      `).join('')}
      <hr>
    `;
    qDisplay.appendChild(div);
  });
}

document.getElementById('submitQuizBtn').addEventListener('click', () => {
  const answers = [];
  currentQuiz.questions.forEach((_, i) => {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    answers.push(selected ? selected.value : null);
  });
  let score = 0;
  answers.forEach((ans, i) => {
    if (ans === currentQuiz.questions[i].correct) score++;
  });
  showResults(score, currentQuiz.questions.length, currentQuiz.questions);
});

function showResults(score, total, questions) {
  hideSections();
  document.getElementById('quiz-results').classList.remove('hidden');
  document.getElementById('scoreDisplay').innerText = `You scored ${score} out of ${total}`;
  const correctDiv = document.getElementById('correctAnswersDisplay');
  correctDiv.innerHTML = questions.map((q, i) =>
    `<p>${i + 1}. ${q.qText} - Correct: ${q.correct}</p>`).join('');
}

// Initial View
showHome();
