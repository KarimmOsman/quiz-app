import Question from "./question.js";
class Quiz {
  constructor(settings) {
    this.numberOfQuestions = settings.amount;
    this.category = settings.category;
    this.difficulty = settings.difficulty;
    this.questions = [];
    this.score = 0;
    this.currentQuestionIndex = 0;
    this.timerDuration = 15;
    this.timerInterval = null;
  }

  async getQuestions() {
    const url = `https://opentdb.com/api.php?amount=${this.numberOfQuestions}&category=${this.category}&difficulty=${this.difficulty}`;

    try {
      document.getElementById("loading-overlay").classList.remove("d-none");
      const response = await fetch(url);
      const data = await response.json();

      if (data.results.length === 0) {
        throw new Error("No questions found. Try different settings.");
      }

      this.questions = data.results.map((qData) => new Question(qData));

      this.startQuiz();
    } catch (error) {
      document.getElementById(
        "question-text"
      ).innerHTML = `<p class="text-danger">${error.message}</p><p class="mt-3">Please try again with different settings.</p>`;
      document.getElementById("choices-container").innerHTML = "";
      document.getElementById("progress").textContent = "";
      console.error("API Fetch Error:", error);
      document.getElementById("settings").style.display = "block";
      document.getElementById("quiz").style.display = "block";
    } finally {
      document.getElementById("loading-overlay").classList.add("d-none");
    }
  }

  startQuiz() {
    document.getElementById("settings").classList.add("animate__fadeOut");
    document.getElementById("settings").addEventListener(
      "animationend",
      () => {
        document.getElementById("settings").style.display = "none";
        document
          .getElementById("settings")
          .classList.remove("animate__fadeOut");

        document.getElementById("quiz").style.display = "block";
        document.getElementById("quiz").classList.remove("animate__fadeIn");
        document.getElementById("quiz").classList.add("animate__fadeIn");

        this.nextQuestion();

        document
          .getElementById("choices-container")
          .addEventListener("click", this.handleChoiceClick.bind(this));
      },
      { once: true }
    );
  }

  nextQuestion() {
    if (this.currentQuestionIndex < this.questions.length) {
      this.questions[this.currentQuestionIndex].displayQuestion(
        this.currentQuestionIndex,
        this.questions.length
      );
      this.startTimer();
    } else {
      this.endQuiz();
    }
  }

  handleChoiceClick(e) {
    if (e.target.classList.contains("choice")) {
      this.stopTimer();

      const isCorrect = this.questions[this.currentQuestionIndex].checkAnswer(
        e.target
      );
      if (isCorrect) {
        this.score++;
      }

      setTimeout(() => {
        this.currentQuestionIndex++;
        this.nextQuestion();
      }, 1500);
    }
  }

  startTimer() {
    this.stopTimer();

    const timeRemainingEl = document.getElementById("time-remaining");
    const timerFillEl = document.getElementById("timer-fill");
    if (!timeRemainingEl || !timerFillEl) return;

    const start = Date.now();
    timeRemainingEl.textContent = String(this.timerDuration);
    timerFillEl.style.width = "100%";

    this.timerInterval = setInterval(() => {
      const elapsed = (Date.now() - start) / 1000;
      const remaining = Math.max(0, this.timerDuration - elapsed);
      const pct = remaining / this.timerDuration;

      timeRemainingEl.textContent = String(Math.ceil(remaining));
      timerFillEl.style.width = `${pct * 100}%`;

      if (remaining <= 0) {
        this.stopTimer();
        this.handleTimeout();
      }
    }, 200);
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  handleTimeout() {
    const currentQ = this.questions[this.currentQuestionIndex];
    if (currentQ && typeof currentQ.revealCorrect === "function") {
      currentQ.revealCorrect(true);
    }

    setTimeout(() => {
      this.currentQuestionIndex++;
      this.nextQuestion();
    }, 1500);
  }

  endQuiz() {
    this.stopTimer();
    document.getElementById("quiz").classList.add("animate__fadeOut");
    document.getElementById("quiz").addEventListener(
      "animationend",
      () => {
        document.getElementById("quiz").style.display = "none";
        document.getElementById("quiz").classList.remove("animate__fadeOut");

        document.getElementById(
          "final-score"
        ).textContent = `${this.score} / ${this.questions.length}`;

        let message = "";
        const percentage = (this.score / this.questions.length) * 100;

        if (percentage >= 90) {
          message = "Outstanding! You are a Trivia Master!";
        } else if (percentage >= 70) {
          message = "Great job! Keep up the knowledge!";
        } else if (percentage >= 50) {
          message = "Good effort! You're on the right track.";
        } else {
          message = "Better luck next time! Time to study up.";
        }

        document.getElementById("feedback-message").textContent = message;

        document.getElementById("results").style.display = "block";
        document.getElementById("results").classList.remove("d-none");
        document.getElementById("results").classList.add("animate__fadeIn");
      },
      { once: true }
    );
  }
}
export default Quiz;
