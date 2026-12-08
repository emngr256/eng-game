(() => {
  'use strict';

  const allQuestions = Array.isArray(window.WORD_RACE_QUESTIONS) ? window.WORD_RACE_QUESTIONS : [];

  const DIFF_LABELS = {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
    expert: 'Expert'
  };

  let activeFilter = 'all';
  let deck = [];

  // DOM Elements
  const remainingBadge = document.getElementById('remaining-badge');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const welcomeState = document.getElementById('welcome-state');
  const questionState = document.getElementById('question-state');
  const difficultyBadge = document.getElementById('difficulty-badge');
  const pointsBadge = document.getElementById('points-badge');
  const questionText = document.getElementById('question-text');
  const showAnswerBtn = document.getElementById('show-answer-btn');
  const answerBox = document.getElementById('answer-box');
  const answerLabel = document.getElementById('answer-label');
  const answerList = document.getElementById('answer-list');
  const emptyNotice = document.getElementById('empty-notice');
  const answerQuestionBtn = document.getElementById('answer-question-btn');

  function shuffle(items) {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function buildDeck(filter) {
    const filtered =
      filter === 'all'
        ? allQuestions
        : allQuestions.filter((q) => q.difficulty === filter);
    return shuffle(filtered);
  }

  function updateRemaining() {
    remainingBadge.textContent = `${deck.length} left`;
  }

  function formatPoints(points) {
    const unit = points === 1 ? 'point' : 'points';
    return `+${points} ${unit}`;
  }

  function drawQuestion() {
    let reshuffled = false;
    if (deck.length === 0) {
      deck = buildDeck(activeFilter);
      reshuffled = true;
    }

    if (deck.length === 0) {
      return;
    }

    const card = deck.pop();
    updateRemaining();

    welcomeState.classList.add('hidden');
    questionState.classList.remove('hidden');
    emptyNotice.classList.toggle('hidden', !reshuffled);

    difficultyBadge.textContent = DIFF_LABELS[card.difficulty] || card.difficulty;
    difficultyBadge.className = `diff-badge diff-${card.difficulty}`;
    pointsBadge.textContent = formatPoints(card.points);
    questionText.textContent = card.question;

    // Reset answer area
    answerBox.classList.add('hidden');
    showAnswerBtn.classList.remove('hidden');

    const answers = Array.isArray(card.answers) ? card.answers : [];
    answerLabel.textContent = answers.length > 1 ? 'Accepted answers' : 'Correct answer';
    answerList.className = answers.length > 1 ? 'answer-list' : 'answer-list single';
    answerList.innerHTML = '';

    answers.forEach((ans) => {
      const li = document.createElement('li');
      li.textContent = ans;
      answerList.appendChild(li);
    });
  }

  showAnswerBtn.addEventListener('click', () => {
    showAnswerBtn.classList.add('hidden');
    answerBox.classList.remove('hidden');
  });

  answerQuestionBtn.addEventListener('click', drawQuestion);

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle('active', b === btn));
      deck = buildDeck(activeFilter);
      updateRemaining();
      emptyNotice.classList.add('hidden');
    });
  });

  // Init
  deck = buildDeck(activeFilter);
  updateRemaining();
})();
