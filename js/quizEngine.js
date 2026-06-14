// ═══ MedSpect Quiz Engine ═══
const QuizEngine = {
  answers: [],
  currentQuiz: null,
  overlay: null,
  onComplete: null,

  init(overlay, onComplete) {
    this.overlay = overlay;
    this.onComplete = onComplete;
    this.answers = [];
  },

  showQuiz(quiz) {
    this.currentQuiz = quiz;
    const cat = CATEGORIES[quiz.category] || { az: quiz.category, color: '#00e5c7' };
    const letters = ['A', 'B', 'C', 'D'];

    this.overlay.innerHTML = `
      <div class="quiz-modal">
        <div class="quiz-header">
          <span class="quiz-category" style="background:${cat.color}22;color:${cat.color}">${cat.az}</span>
          <div class="quiz-question">${quiz.question}</div>
        </div>
        <div class="quiz-options">
          ${quiz.options.map((opt, i) => `
            <div class="quiz-option" data-index="${i}" id="quiz-opt-${i}">
              <span class="option-letter">${letters[i]}</span>
              <span>${opt}</span>
            </div>`).join('')}
        </div>
        <div class="quiz-feedback" id="quiz-feedback"></div>
        <div class="quiz-actions" id="quiz-actions" style="display:none">
          <button class="btn btn-primary btn-sm" id="quiz-continue">Davam et →</button>
        </div>
      </div>`;

    this.overlay.classList.add('active');

    // Bind option clicks
    this.overlay.querySelectorAll('.quiz-option').forEach(opt => {
      opt.addEventListener('click', () => this.selectAnswer(parseInt(opt.dataset.index)));
    });
  },

  selectAnswer(selectedIndex) {
    const quiz = this.currentQuiz;
    const isCorrect = selectedIndex === quiz.correct;
    const options = this.overlay.querySelectorAll('.quiz-option');

    // Disable all options
    options.forEach(o => o.classList.add('disabled'));

    // Mark correct and wrong
    options[quiz.correct].classList.add('correct');
    if (!isCorrect) {
      options[selectedIndex].classList.add('wrong');
    }

    // Show feedback
    const feedback = document.getElementById('quiz-feedback');
    feedback.style.display = 'block';
    feedback.className = 'quiz-feedback ' + (isCorrect ? 'correct' : 'wrong');
    feedback.innerHTML = isCorrect
      ? `<strong>✓ Doğru cavab!</strong><br>${quiz.explanation}`
      : `<strong>✗ Yanlış cavab!</strong><br>${quiz.explanation}`;

    // Save answer
    this.answers.push({
      quizId: quiz.id,
      category: quiz.category,
      question: quiz.question,
      selectedIndex,
      correctIndex: quiz.correct,
      selectedAnswer: quiz.options[selectedIndex],
      correctAnswer: quiz.options[quiz.correct],
      isCorrect,
      explanation: quiz.explanation
    });

    // Show continue button
    const actions = document.getElementById('quiz-actions');
    actions.style.display = 'flex';
    document.getElementById('quiz-continue').addEventListener('click', () => {
      this.overlay.classList.remove('active');
      if (this.onComplete) this.onComplete();
    });
  },

  getAnswers() { return this.answers; },

  getScore() {
    const correct = this.answers.filter(a => a.isCorrect).length;
    return { correct, total: this.answers.length, percent: this.answers.length ? Math.round((correct / this.answers.length) * 100) : 0 };
  }
};
