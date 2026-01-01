/**
 * Quiz Application Logic
 */

class PythonQuiz {
    constructor(questions) {
        this.questions = questions;
        this.currentQuestion = 0;
        this.score = 0;
        this.answers = new Array(questions.length).fill(null);
        this.quizCompleted = false;
    }

    /**
     * Initialize the quiz
     */
    init() {
        // Initialize SCORM
        scormAPI.initialize();

        // Set up event listeners
        document.getElementById('submit-answer').addEventListener('click', () => this.submitAnswer());
        document.getElementById('next-question').addEventListener('click', () => this.nextQuestion());
        document.getElementById('prev-question').addEventListener('click', () => this.previousQuestion());
        document.getElementById('restart-quiz').addEventListener('click', () => this.restartQuiz());

        // Add keyboard support
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !this.quizCompleted) {
                const submitBtn = document.getElementById('submit-answer');
                if (!submitBtn.disabled) {
                    this.submitAnswer();
                }
            }
        });

        // Display first question
        this.displayQuestion();
        this.updateProgress();
    }

    /**
     * Display the current question
     */
    displayQuestion() {
        const question = this.questions[this.currentQuestion];
        const questionContainer = document.getElementById('question-container');

        let html = `
            <div class="question-header">
                <h2>Question ${this.currentQuestion + 1} of ${this.questions.length}</h2>
            </div>
            <div class="question-text">
                <p>${question.question}</p>
            </div>
        `;

        // Add code snippet if present
        if (question.code) {
            html += `
                <div class="code-container">
                    <pre><code>${this.escapeHtml(question.code)}</code></pre>
                </div>
            `;
        }

        // Add options
        html += '<div class="options-container">';
        question.options.forEach((option, index) => {
            const isSelected = this.answers[this.currentQuestion] === index;
            const isCorrect = index === question.correct;
            const isWrong = this.answers[this.currentQuestion] !== null &&
                           this.answers[this.currentQuestion] === index &&
                           index !== question.correct;

            let optionClass = 'option';
            if (this.answers[this.currentQuestion] !== null) {
                if (isCorrect) {
                    optionClass += ' correct';
                } else if (isWrong) {
                    optionClass += ' wrong';
                }
                optionClass += ' disabled';
            } else if (isSelected) {
                optionClass += ' selected';
            }

            html += `
                <div class="${optionClass}" data-index="${index}">
                    <span class="option-label">${String.fromCharCode(65 + index)}.</span>
                    <span class="option-text">${this.escapeHtml(option)}</span>
                </div>
            `;
        });
        html += '</div>';

        // Add explanation if question has been answered
        if (this.answers[this.currentQuestion] !== null) {
            const isCorrectAnswer = this.answers[this.currentQuestion] === question.correct;
            html += `
                <div class="explanation ${isCorrectAnswer ? 'correct-explanation' : 'wrong-explanation'}">
                    <h3>${isCorrectAnswer ? '✓ Correct!' : '✗ Incorrect'}</h3>
                    <p>${question.explanation}</p>
                </div>
            `;
        }

        questionContainer.innerHTML = html;

        // Add click handlers for options (if not yet answered)
        if (this.answers[this.currentQuestion] === null) {
            document.querySelectorAll('.option').forEach(option => {
                option.addEventListener('click', (e) => {
                    this.selectOption(parseInt(e.currentTarget.dataset.index));
                });
            });
        }

        // Update button states
        this.updateButtons();
    }

    /**
     * Select an option
     */
    selectOption(index) {
        if (this.answers[this.currentQuestion] !== null) return;

        // Update UI
        document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
        document.querySelector(`.option[data-index="${index}"]`).classList.add('selected');

        // Enable submit button
        document.getElementById('submit-answer').disabled = false;
    }

    /**
     * Submit the current answer
     */
    submitAnswer() {
        const selectedOption = document.querySelector('.option.selected');
        if (!selectedOption) return;

        const answerIndex = parseInt(selectedOption.dataset.index);
        this.answers[this.currentQuestion] = answerIndex;

        // Check if correct
        if (answerIndex === this.questions[this.currentQuestion].correct) {
            this.score++;
        }

        // Update display
        this.displayQuestion();
        this.updateProgress();

        // Check if quiz is complete
        if (this.answers.every(answer => answer !== null)) {
            this.completeQuiz();
        }
    }

    /**
     * Move to next question
     */
    nextQuestion() {
        if (this.currentQuestion < this.questions.length - 1) {
            this.currentQuestion++;
            this.displayQuestion();
            this.updateProgress();
        }
    }

    /**
     * Move to previous question
     */
    previousQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.displayQuestion();
            this.updateProgress();
        }
    }

    /**
     * Update navigation buttons
     */
    updateButtons() {
        const submitBtn = document.getElementById('submit-answer');
        const nextBtn = document.getElementById('next-question');
        const prevBtn = document.getElementById('prev-question');

        // Submit button
        submitBtn.style.display = this.answers[this.currentQuestion] === null ? 'inline-block' : 'none';
        submitBtn.disabled = !document.querySelector('.option.selected');

        // Next/Previous buttons
        nextBtn.style.display = 'inline-block';
        nextBtn.disabled = this.currentQuestion >= this.questions.length - 1;

        prevBtn.style.display = 'inline-block';
        prevBtn.disabled = this.currentQuestion <= 0;
    }

    /**
     * Update progress bar and stats
     */
    updateProgress() {
        const answeredCount = this.answers.filter(a => a !== null).length;
        const progressPercent = (answeredCount / this.questions.length) * 100;

        document.getElementById('progress-bar').style.width = progressPercent + '%';
        document.getElementById('answered-count').textContent = answeredCount;
        document.getElementById('total-questions').textContent = this.questions.length;
        document.getElementById('current-score').textContent = this.score;
    }

    /**
     * Complete the quiz and show results
     */
    completeQuiz() {
        this.quizCompleted = true;
        const percentage = Math.round((this.score / this.questions.length) * 100);

        // Send score to SCORM
        scormAPI.setScore(this.score, this.questions.length);

        // Show results
        document.getElementById('quiz-container').style.display = 'none';
        document.getElementById('results-container').style.display = 'block';

        document.getElementById('final-score').textContent = this.score;
        document.getElementById('total-score').textContent = this.questions.length;
        document.getElementById('percentage').textContent = percentage;

        // Set pass/fail message
        const resultMessage = document.getElementById('result-message');
        if (percentage >= 70) {
            resultMessage.innerHTML = '<span class="pass">Congratulations! You passed! 🎉</span>';
            resultMessage.className = 'result-message pass';
        } else {
            resultMessage.innerHTML = '<span class="fail">Keep practicing! You\'ll do better next time.</span>';
            resultMessage.className = 'result-message fail';
        }

        // Generate detailed results
        this.displayDetailedResults();
    }

    /**
     * Display detailed results
     */
    displayDetailedResults() {
        const detailsContainer = document.getElementById('detailed-results');
        let html = '<h3>Detailed Results</h3>';

        this.questions.forEach((question, index) => {
            const userAnswer = this.answers[index];
            const isCorrect = userAnswer === question.correct;

            html += `
                <div class="result-item ${isCorrect ? 'correct-item' : 'wrong-item'}">
                    <h4>Question ${index + 1} ${isCorrect ? '✓' : '✗'}</h4>
                    <p class="result-question">${question.question}</p>
                    ${question.code ? `<pre><code>${this.escapeHtml(question.code)}</code></pre>` : ''}
                    <p><strong>Your answer:</strong> ${question.options[userAnswer]}</p>
                    ${!isCorrect ? `<p><strong>Correct answer:</strong> ${question.options[question.correct]}</p>` : ''}
                    <p class="result-explanation">${question.explanation}</p>
                </div>
            `;
        });

        detailsContainer.innerHTML = html;
    }

    /**
     * Restart the quiz
     */
    restartQuiz() {
        this.currentQuestion = 0;
        this.score = 0;
        this.answers = new Array(this.questions.length).fill(null);
        this.quizCompleted = false;

        document.getElementById('quiz-container').style.display = 'block';
        document.getElementById('results-container').style.display = 'none';

        this.displayQuestion();
        this.updateProgress();

        // Reset SCORM
        scormAPI.setValue('cmi.core.lesson_status', 'incomplete');
        scormAPI.commit();
    }

    /**
     * Escape HTML to prevent XSS
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize quiz when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const quiz = new PythonQuiz(quizQuestions);
    quiz.init();
});

// Clean up SCORM connection when page unloads
window.addEventListener('beforeunload', () => {
    scormAPI.terminate();
});
