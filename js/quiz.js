/**
 * SISTEMA DE QUIZ INTERACTIVO
 * Maneja las preguntas y respuestas del quiz sobre UFC
 */

// ===== DATOS DEL QUIZ =====
const quizData = [
    {
        question: "¿Cuántos rounds tiene una pelea de campeonato?",
        options: ["3 rounds", "5 rounds", "7 rounds"],
        correct: 1,
        explanation: "Las peleas de campeonato en UFC tienen 5 rounds de 5 minutos cada uno."
    },
    {
        question: "¿Qué significa MMA?",
        options: ["Mixed Martial Arts", "Modern Military Action", "Multiple Match Arena"],
        correct: 0,
        explanation: "MMA significa Mixed Martial Arts (Artes Marciales Mixtas)."
    },
    {
        question: "¿Cuál es el octágono más famoso?",
        options: ["El de Bellator", "El de UFC", "El de ONE Championship"],
        correct: 1,
        explanation: "El octágono de UFC es el más reconocido mundialmente en MMA."
    },
    {
        question: "¿Qué es un 'takedown'?",
        options: ["Un golpe de puño", "Derribar al oponente", "Una técnica de patada"],
        correct: 1,
        explanation: "Un takedown es la acción de derribar al oponente al suelo."
    },
    {
        question: "¿Cuánto dura cada round en UFC?",
        options: ["3 minutos", "5 minutos", "10 minutos"],
        correct: 1,
        explanation: "Cada round en UFC dura 5 minutos con 1 minuto de descanso entre rounds."
    }
];

// ===== VARIABLES DEL QUIZ =====
let currentQuestion = 0;
let score = 0;
let quizCompleted = false;

// ===== INICIALIZACIÓN DEL QUIZ =====
document.addEventListener('DOMContentLoaded', function() {
    initializeQuiz();
});

function initializeQuiz() {
    const quizContainer = document.getElementById('quiz-container');
    if (quizContainer) {
        loadQuestion();
        setupQuizEventListeners();
    }
}

// ===== CARGAR PREGUNTA =====
function loadQuestion() {
    if (currentQuestion >= quizData.length) {
        showFinalResults();
        return;
    }
    
    const questionData = quizData[currentQuestion];
    const questionContainer = document.getElementById('question-container');
    const resultContainer = document.getElementById('quiz-result');
    
    // Mostrar pregunta, ocultar resultado
    questionContainer.style.display = 'block';
    resultContainer.style.display = 'none';
    
    // Actualizar contenido de la pregunta
    document.getElementById('question-text').textContent = questionData.question;
    
    // Actualizar opciones
    const optionButtons = document.querySelectorAll('.quiz-option');
    optionButtons.forEach((button, index) => {
        button.textContent = questionData.options[index];
        button.className = 'quiz-option'; // Reset classes
        button.disabled = false;
        button.setAttribute('data-answer', index === questionData.correct ? 'correct' : 'wrong');
    });
}

// ===== CONFIGURAR EVENT LISTENERS =====
function setupQuizEventListeners() {
    // Botones de opciones
    const optionButtons = document.querySelectorAll('.quiz-option');
    optionButtons.forEach(button => {
        button.addEventListener('click', handleAnswerClick);
    });
    
    // Botón de siguiente pregunta
    const nextButton = document.getElementById('next-question');
    if (nextButton) {
        nextButton.addEventListener('click', nextQuestion);
    }
}

// ===== MANEJAR CLICK EN RESPUESTA =====
function handleAnswerClick(event) {
    const clickedButton = event.target;
    const isCorrect = clickedButton.getAttribute('data-answer') === 'correct';
    const questionData = quizData[currentQuestion];
    
    // Deshabilitar todos los botones
    const allButtons = document.querySelectorAll('.quiz-option');
    allButtons.forEach(button => {
        button.disabled = true;
        if (button.getAttribute('data-answer') === 'correct') {
            button.classList.add('correct');
        } else {
            button.classList.add('wrong');
        }
    });
    
    // Actualizar puntuación
    if (isCorrect) {
        score++;
        showResult(true, questionData.explanation);
    } else {
        showResult(false, questionData.explanation);
    }
}

// ===== MOSTRAR RESULTADO DE LA PREGUNTA =====
function showResult(isCorrect, explanation) {
    const questionContainer = document.getElementById('question-container');
    const resultContainer = document.getElementById('quiz-result');
    const resultText = document.getElementById('result-text');
    
    // Ocultar pregunta, mostrar resultado
    setTimeout(() => {
        questionContainer.style.display = 'none';
        resultContainer.style.display = 'block';
        
        // Configurar texto del resultado
        if (isCorrect) {
            resultText.innerHTML = `
                <span style="color: #28a745; font-size: 1.5rem;">¡Correcto! ✓</span><br>
                ${explanation}
            `;
        } else {
            resultText.innerHTML = `
                <span style="color: #dc3545; font-size: 1.5rem;">Incorrecto ✗</span><br>
                ${explanation}
            `;
        }
    }, 1500);
}

// ===== SIGUIENTE PREGUNTA =====
function nextQuestion() {
    currentQuestion++;
    
    // Animación de transición
    const quizContainer = document.getElementById('quiz-container');
    quizContainer.style.opacity = '0';
    quizContainer.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        loadQuestion();
        quizContainer.style.opacity = '1';
        quizContainer.style.transform = 'translateY(0)';
    }, 300);
}

// ===== MOSTRAR RESULTADOS FINALES =====
function showFinalResults() { 
    const quizContainer = document.getElementById('quiz-container');
    const percentage = Math.round((score / quizData.length) * 100);
    
    let message = '';
    let emoji = '';
    
    if (percentage >= 80) {
        message = '¡Excelente! Eres un verdadero experto en UFC.';
        emoji = '🏆';
    } else if (percentage >= 60) {
        message = '¡Bien hecho! Tienes buenos conocimientos sobre UFC.';
        emoji = '👍';
    } else if (percentage >= 40) {
        message = 'No está mal, pero puedes aprender más sobre UFC.';
        emoji = '📚';
    } else {
        message = 'Necesitas estudiar más sobre UFC. ¡Sigue aprendiendo!';
        emoji = '💪';
    }
    
    quizContainer.innerHTML = `
        <div class="quiz-final-result">
            <div style="font-size: 4rem; margin-bottom: 1rem;">${emoji}</div>
            <h3 style="color: var(--primary-color); margin-bottom: 1rem;">
                Quiz Completado
            </h3>
            <div style="font-size: 2rem; margin-bottom: 1rem; color: var(--text-light);">
                ${score}/${quizData.length} (${percentage}%)
            </div>
            <p style="margin-bottom: 2rem; color: var(--text-gray);">
                ${message}
            </p>
            <button class="cta-button" onclick="restartQuiz()">
                <i class="fas fa-redo"></i> Reintentar Quiz
            </button>
        </div>
    `;
    
    quizCompleted = true;
    
    // Mostrar notificación
    if (window.showNotification) 
        window.showNotification(`Quiz completado: ${score}/${quizData.length} respuestas correctas`, 'success'); }
