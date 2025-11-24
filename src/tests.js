// ---------------------------
// ESTADO Y LÓGICA
// ---------------------------

let answers = {}; // { [questionId]: optionIndex }
let isSubmitted = false;

function getStats() {
  const total = QUESTIONS.length;
  let correct = 0;
  let incorrect = 0;
  let unanswered = 0;

  QUESTIONS.forEach((q) => {
    const ans = answers[q.id];
    if (ans === undefined) {
      unanswered++;
    } else if (ans === q.correctAnswer) {
      correct++;
    } else {
      incorrect++;
    }
  });

  return { total, correct, incorrect, unanswered };
}

function renderResults() {
  const { total, correct, incorrect, unanswered } = getStats();
  const score10 = total > 0 ? (correct / total) * 10 : 0;
  const scorePercent = total > 0 ? Math.round((correct / total) * 100) : 0;
  const barClass = score10 >= 5 ? "ok" : "bad";
  const msg =
    score10 >= 5
      ? "Aprobado. Puedes repasar los errores."
      : "Suspenso. Revisa bien las preguntas incorrectas.";

  return `
    <section class="results-card">
      <h2 class="results-title">Resultados del Examen</h2>
      <div class="results-grid">
        <div class="results-box results-total">
          <div class="results-box-label">Total</div>
          <div class="results-box-value">${total}</div>
        </div>
        <div class="results-box results-correct">
          <div class="results-box-label">Correctas</div>
          <div class="results-box-value">${correct}</div>
        </div>
        <div class="results-box results-incorrect">
          <div class="results-box-label">Incorrectas</div>
          <div class="results-box-value">${incorrect}</div>
        </div>
        <div class="results-box results-unanswered">
          <div class="results-box-label">Sin responder</div>
          <div class="results-box-value">${unanswered}</div>
        </div>
      </div>
      <div>
        <div class="score-label">
          <span>Nota</span>
          <span>${score10.toFixed(1)} / 10 (${scorePercent}%)</span>
        </div>
        <div class="score-bar">
          <div class="score-bar-fill ${barClass}" style="width: ${scorePercent}%;"></div>
        </div>
        <p class="score-msg">${msg}</p>
      </div>
      <div class="results-actions">
        <button class="btn-reset" id="reset-btn">
          <span>⟲</span>
          <span>Reiniciar examen</span>
        </button>
      </div>
    </section>
  `;
}

function renderQuestion(question) {
  const selected = answers[question.id];

  const optionsHtml = question.options
    .map((optText, index) => {
      let classes = ["option-btn"];
      if (!isSubmitted && selected === index) {
        classes.push("selected");
      }
      if (isSubmitted) {
        if (index === question.correctAnswer) {
          classes.push("correct");
        } else if (selected === index && index !== question.correctAnswer) {
          classes.push("wrong");
        } else {
          classes.push("faded");
        }
        classes.push("disabled");
      }

      const letter = String.fromCharCode(65 + index); // A, B, C, D...

      return `
        <button
          type="button"
          class="${classes.join(" ")}"
          data-question-id="${question.id}"
          data-option-index="${index}"
        >
          <span class="option-letter">${letter}</span>
          <span class="option-text">${optText}</span>
        </button>
      `;
    })
    .join("");

  let feedbackHtml = "";
  if (isSubmitted) {
    if (selected === question.correctAnswer) {
      feedbackHtml = `
        <div class="question-feedback correct">
          <span>✔ Correcto</span>
        </div>
      `;
    } else {
      const correctLetter = String.fromCharCode(65 + question.correctAnswer);
      feedbackHtml = `
        <div class="question-feedback wrong">
          <span>✖ Incorrecto. Respuesta correcta: ${correctLetter}.</span>
        </div>
      `;
    }
  }

  return `
    <article class="question-card">
      <h3 class="question-text">${question.id}. ${question.text}</h3>
      <div class="options-list">
        ${optionsHtml}
      </div>
      ${feedbackHtml}
    </article>
  `;
}

function renderFooter() {
  if (isSubmitted) return "";
  const answered = Object.keys(answers).length;
  const total = QUESTIONS.length;

  return `
    <div class="footer-bar">
      <div class="footer-inner">
        <div class="footer-progress">
          Progreso: ${answered} / ${total} preguntas respondidas
        </div>
        <button class="btn-submit" id="submit-btn" type="button">
          <span>Corregir examen</span>
          <span>✔</span>
        </button>
      </div>
    </div>
  `;
}

function renderApp() {
  const app = document.getElementById("app");
  if (!app) return;

  let html = "";

  if (isSubmitted) {
    html += renderResults();
  }

  html += `
    <section class="questions-list">
      ${QUESTIONS.map((q) => renderQuestion(q)).join("")}
    </section>
  `;

  html += renderFooter();

  app.innerHTML = html;

  // Eventos para opciones
  const optionButtons = app.querySelectorAll(".option-btn");
  optionButtons.forEach((btn) => {
    if (isSubmitted) return;
    btn.addEventListener("click", () => {
      const qId = Number(btn.getAttribute("data-question-id"));
      const optIndex = Number(btn.getAttribute("data-option-index"));
      answers[qId] = optIndex;
      renderApp();
    });
  });

  // Botón corregir
  const submitBtn = document.getElementById("submit-btn");
  if (submitBtn && !isSubmitted) {
    submitBtn.addEventListener("click", () => {
      const answeredCount = Object.keys(answers).length;
      if (answeredCount < QUESTIONS.length) {
        const ok = window.confirm(
          "No has respondido todas las preguntas. ¿Quieres corregir igualmente?"
        );
        if (!ok) return;
      }
      isSubmitted = true;
      renderApp();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Botón reiniciar
  const resetBtn = document.getElementById("reset-btn");
  if (resetBtn && isSubmitted) {
    resetBtn.addEventListener("click", () => {
      if (!window.confirm("¿Seguro que quieres reiniciar el examen?")) return;
      answers = {};
      isSubmitted = false;
      renderApp();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderApp();
});
