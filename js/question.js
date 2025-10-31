class Question {
  constructor(questionData) {
    this.question = this._decodeHtml(questionData.question);
    this.correctAnswer = this._decodeHtml(questionData.correct_answer);
    this.incorrectAnswers = questionData.incorrect_answers.map((ans) =>
      this._decodeHtml(ans)
    );
    this.allChoices = this.getChoicesReady();
    this.element = document.getElementById("quiz");
    this.choicesContainer = document.getElementById("choices-container");
  }

  _decodeHtml(html) {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
  }

  getChoicesReady() {
    let choices = [...this.incorrectAnswers, this.correctAnswer];
    for (let i = choices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [choices[i], choices[j]] = [choices[j], choices[i]];
    }
    return choices;
  }

  displayQuestion(questionIndex, totalQuestions) {
    document.getElementById("question-text").innerHTML = this.question;
    document.getElementById("current-q").textContent = questionIndex + 1;
    document.getElementById("total-q").textContent = totalQuestions;

    this.choicesContainer.innerHTML = "";

    this.allChoices.forEach((choiceText, index) => {
      const choiceElement = document.createElement("div");
      choiceElement.className = "choice animate__animated animate__zoomIn";
      choiceElement.style.animationDelay = `${index * 0.1}s`;
      choiceElement.textContent = choiceText;
      choiceElement.dataset.choice = choiceText;
      this.choicesContainer.appendChild(choiceElement);
    });
  }

  checkAnswer(targetElement) {
    const selectedAnswer = targetElement.dataset.choice;
    const isCorrect = selectedAnswer === this.correctAnswer;
    this.disableChoices();

    Array.from(this.choicesContainer.children).forEach((child) => {
      if (child.dataset.choice === this.correctAnswer) {
        child.classList.add("correct");
      } else if (child === targetElement) {
        child.classList.add("incorrect");
      }
    });

    if (isCorrect) {
      this.animateQuestion(targetElement, "animate__pulse");
    } else {
      this.animateQuestion(targetElement, "animate__shakeX");
    }

    return isCorrect;
  }

  disableChoices() {
    Array.from(this.choicesContainer.children).forEach(
      (child) => (child.style.pointerEvents = "none")
    );
  }

  revealCorrect(animated = true) {
    Array.from(this.choicesContainer.children).forEach((child) => {
      if (child.dataset.choice === this.correctAnswer) {
        child.classList.add("correct");
        if (animated) this.animateQuestion(child, "animate__pulse");
      }
      child.style.pointerEvents = "none";
    });
  }

  animateQuestion(element, animationClass) {
    element.classList.add(animationClass);
    element.addEventListener(
      "animationend",
      () => {
        element.classList.remove(animationClass);
      },
      { once: true }
    );
  }
}
export default Question;
