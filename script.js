
class QuizApp {
    constructor(database) {
        this.database = database;
        this.currentQuestions = [];
        this.currentIndex = 0;
        this.score = 0;
        this.wrongAnswers = []; // Store wrong answers for review
        this.currentTopicTitle = "";
        this.currentTopicKey = "";

        // Elements
        this.navGrammar = document.getElementById('nav-grammar');
        this.navVocab = document.getElementById('nav-vocab');
        this.welcomeScreen = document.getElementById('welcome-screen');
        this.studyScreen = document.getElementById('study-screen');
        this.quizScreen = document.getElementById('quiz-screen');
        this.resultScreen = document.getElementById('result-screen');
        this.studyTitle = document.getElementById('study-title');
        this.studyContent = document.getElementById('study-content');
        this.startQuizBtn = document.querySelector('#study-screen .action-btn');
        this.quizTopicTitle = document.getElementById('quiz-topic-title');
        this.scoreBox = document.getElementById('score-box');
        this.qCounter = document.getElementById('q-counter');
        this.progressBar = document.getElementById('progress-bar');
        this.qText = document.getElementById('q-text');
        this.optGrid = document.getElementById('opt-grid');
        this.feedbackBox = document.getElementById('feedback-box');
        this.nextBtn = document.getElementById('next-btn');
        this.finalScore = document.getElementById('final-score');
        this.resultMsg = document.getElementById('result-msg');
        this.backToMenuBtn = document.querySelector('#result-screen .action-btn');

        this.init();
    }

    init() {
        this.loadScores();
        this.renderMenu();
        this.bindEvents();
    }

    loadScores() {
        const scores = JSON.parse(localStorage.getItem('quizScores')) || {};
        this.scores = scores;
    }

    saveScore(topicKey, score) {
        // Only save if better score
        if (!this.scores[topicKey] || score > this.scores[topicKey]) {
            this.scores[topicKey] = score;
            localStorage.setItem('quizScores', JSON.stringify(this.scores));
        }
    }

    bindEvents() {
        this.startQuizBtn.addEventListener('click', () => this.startQuiz());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.backToMenuBtn.addEventListener('click', () => location.reload());
    }

    renderMenu() {
        Object.keys(this.database).forEach(key => {
            const item = this.database[key];
            const btn = document.createElement('button');
            btn.className = 'menu-btn';

            // Show high score if exists
            if (this.scores[key] !== undefined) {
                const total = item.questions.length;
                btn.innerHTML = `${item.title} <span style="float:right; font-size:0.8em; opacity:0.8;">⭐ ${this.scores[key]}/${total}</span>`;
            } else {
                btn.innerText = item.title;
            }

            btn.addEventListener('click', () => this.loadTopic(key, btn));

            if (item.type === 'grammar') {
                this.navGrammar.appendChild(btn);
            } else {
                this.navVocab.appendChild(btn);
            }
        });
    }

    loadTopic(key, btn) {
        // Active State
        document.querySelectorAll('.menu-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Show Study Screen
        this.welcomeScreen.style.display = 'none';
        this.quizScreen.style.display = 'none';
        this.resultScreen.style.display = 'none';
        this.studyScreen.style.display = 'block';

        const data = this.database[key];
        this.currentTopicKey = key;
        this.currentTopicTitle = data.title;
        this.studyTitle.innerText = data.title;
        this.studyContent.innerHTML = data.summary;

        // Prepare questions immediately
        this.currentQuestions = this.shuffleArray([...data.questions]);
    }

    startQuiz() {
        this.studyScreen.style.display = 'none';
        this.quizScreen.style.display = 'block';

        this.currentIndex = 0;
        this.score = 0;
        this.wrongAnswers = [];
        this.quizTopicTitle.innerText = this.currentTopicTitle;
        this.updateStats();
        this.showQuestion();
    }

    showQuestion() {
        if (this.currentIndex >= this.currentQuestions.length) {
            this.finishQuiz();
            return;
        }

        const q = this.currentQuestions[this.currentIndex];

        this.qCounter.innerText = `Question ${this.currentIndex + 1} of ${this.currentQuestions.length}`;
        this.updateProgressBar();
        this.qText.innerHTML = q.q;

        this.optGrid.innerHTML = '';

        q.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerText = opt;
            btn.addEventListener('click', () => this.checkAnswer(idx, q, btn));
            this.optGrid.appendChild(btn);
        });

        this.feedbackBox.style.display = 'none';
        this.feedbackBox.className = 'feedback';
        this.nextBtn.style.display = 'none';
    }

    checkAnswer(selectedIdx, q, btn) {
        const allBtns = this.optGrid.querySelectorAll('.option-btn');
        allBtns.forEach(b => b.disabled = true);

        if (selectedIdx === q.ans) {
            btn.classList.add('correct');
            this.score++;
            this.feedbackBox.innerHTML = `✅ <strong>Correct!</strong><br>${q.expl}`;
            this.feedbackBox.classList.remove('error');
        } else {
            btn.classList.add('wrong');
            allBtns[q.ans].classList.add('correct');
            this.feedbackBox.innerHTML = `❌ <strong>Incorrect.</strong><br>${q.expl}`;
            this.feedbackBox.classList.add('error');

            // Store wrong answer
            this.wrongAnswers.push({
                q: q.q,
                yourAns: this.optGrid.children[selectedIdx].innerText,
                correctAns: this.optGrid.children[q.ans].innerText,
                expl: q.expl
            });
        }

        this.feedbackBox.style.display = 'block';
        this.nextBtn.style.display = 'block';
        this.updateStats();
    }

    nextQuestion() {
        this.currentIndex++;
        this.showQuestion();
    }

    updateStats() {
        this.scoreBox.innerText = `Score: ${this.score} / ${this.currentQuestions.length}`;
    }

    updateProgressBar() {
        const pct = ((this.currentIndex) / this.currentQuestions.length) * 100;
        this.progressBar.style.width = `${pct}%`;
    }

    finishQuiz() {
        this.quizScreen.style.display = 'none';
        this.resultScreen.style.display = 'block';
        this.finalScore.innerText = `${this.score} / ${this.currentQuestions.length}`;

        this.saveScore(this.currentTopicKey, this.score);

        const pct = (this.score / this.currentQuestions.length) * 100;
        let msg = "";
        if (pct >= 90) msg = "🏆 Amazing! You are ready for the exam!";
        else if (pct >= 70) msg = "👍 Good job! Keep practicing.";
        else msg = "📚 Review the summaries and try again.";
        this.resultMsg.innerText = msg;

        // Show Review Button if there are wrong answers
        const existingReviewBtn = document.getElementById('review-btn');
        if (existingReviewBtn) existingReviewBtn.remove();

        const reviewList = document.getElementById('review-list');
        if (reviewList) reviewList.remove();

        if (this.wrongAnswers.length > 0) {
            const reviewBtn = document.createElement('button');
            reviewBtn.id = 'review-btn';
            reviewBtn.className = 'action-btn';
            reviewBtn.style.backgroundColor = '#d32f2f';
            reviewBtn.style.marginRight = '10px';
            reviewBtn.innerText = `Review ${this.wrongAnswers.length} Mistakes`;
            reviewBtn.onclick = () => this.showReview();

            this.backToMenuBtn.parentNode.insertBefore(reviewBtn, this.backToMenuBtn);
        }
    }

    showReview() {
        let reviewHTML = '<div id="review-list" style="text-align:left; margin-top:20px; border-top:1px solid #eee; padding-top:20px;"><h3>📝 Review Mistakes</h3>';

        this.wrongAnswers.forEach((item, idx) => {
            reviewHTML += `
                <div style="background:#fff5f5; border-left:4px solid #d32f2f; padding:15px; margin-bottom:15px; border-radius:4px;">
                    <p style="font-weight:bold; margin-top:0;">${idx + 1}. ${item.q}</p>
                    <p style="color:#c62828;">❌ You said: ${item.yourAns}</p>
                    <p style="color:#2e7d32;">✅ Correct: ${item.correctAns}</p>
                    <p style="font-size:0.9em; color:#666; margin-bottom:0;"><em>${item.expl}</em></p>
                </div>
            `;
        });
        reviewHTML += '</div>';

        const reviewBtn = document.getElementById('review-btn');
        reviewBtn.style.display = 'none';

        const div = document.createElement('div');
        div.innerHTML = reviewHTML;
        this.backToMenuBtn.parentNode.appendChild(div);
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new QuizApp(database);
});
