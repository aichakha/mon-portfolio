const answerTexts = {
    q1: {
        question: "Que signifie HTML ?",
        correct: "a",
        text: "Hyper Text Markup Language"
    },
    q2: {
        question: "Quelle balise HTML est utilisée pour créer un lien hypertexte ?",
        correct: "b",
        text: "&lt;a&gt;"
    },
    q3: {
        question: "CSS signifie :",
        correct: "a",
        text: "Cascading Style Sheets"
    },
    q4: {
        question: "Quelle propriété CSS permet de changer la couleur du texte ?",
        correct: "b",
        text: "color"
    },
    q5: {
        question: "Quelle balise est utilisée pour définir une section sémantique d'en-tête ?",
        correct: "a",
        text: "&lt;header&gt;"
    },
    q6: {
        question: "Comment intégrer un fichier CSS externe dans un document HTML ?",
        correct: "a",
        text: "&lt;link rel=\"stylesheet\" href=\"style.css\"&gt;"
    },
    q7: {
        question: "JavaScript est un langage :",
        correct: "b",
        text: "Interprété"
    },
    q8: {
        question: "Quelle méthode JavaScript permet de sélectionner un élément par son ID ?",
        correct: "a",
        text: "getElementById()"
    },
    q9: {
        question: "Quelle balise HTML5 est utilisée pour définir un contenu principal ?",
        correct: "a",
        text: "&lt;main&gt;"
    },
    q10: {
        question: "Quel attribut HTML est utilisé pour spécifier un texte alternatif pour une image ?",
        correct: "b",
        text: "alt"
    },
    q11: {
        question: "Comment déclare-t-on une variable en JavaScript (ES6+) ?",
        correct: "a",
        text: "var, let, const"
    },
    q12: {
        question: "Quelle propriété CSS permet de créer un espace intérieur dans un élément ?",
        correct: "b",
        text: "padding"
    }
};

// Récupération du formulaire
const quizForm = document.getElementById('quizForm');

// Gestion de la soumission du formulaire
quizForm.addEventListener('submit', function (e) {
    e.preventDefault(); // Empêcher le rechargement de la page

    // Calculer le score
    let score = 0;
    let userAnswers = {};

    // Vérifier chaque question
    for (let question in answerTexts) {
        const selectedAnswer = document.querySelector(`input[name="${question}"]:checked`);
        const correctAnswer = answerTexts[question].correct;

        if (selectedAnswer) {
            userAnswers[question] = selectedAnswer.value;
            if (selectedAnswer.value === correctAnswer) {
                score++;
            }
        } else {
            userAnswers[question] = null; // Aucune réponse sélectionnée
        }
    }

    // Calculer le pourcentage
    const totalQuestions = Object.keys(answerTexts).length;
    const percentage = ((score / totalQuestions) * 100).toFixed(2);

    // Afficher les résultats
    displayResults(score, totalQuestions, percentage, userAnswers);

    // Faire défiler vers les résultats
    document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
});

// Fonction pour afficher les résultats
function displayResults(score, total, percentage, userAnswers) {
    const resultsDiv = document.getElementById('results');
    const scoreDiv = document.getElementById('score');
    const answersListDiv = document.getElementById('answersList');

    // Afficher le score
    let scoreColor = '#e74c3c'; // Rouge par défaut
    if (percentage >= 80) {
        scoreColor = '#27ae60'; // Vert
    } else if (percentage >= 60) {
        scoreColor = '#f39c12'; // Orange
    }

    scoreDiv.innerHTML = `
        <p style="color: ${scoreColor};">
            Votre score : ${score}/${total} (${percentage}%)
        </p>
    `;
    const message = getMessage(percentage);
    scoreDiv.innerHTML += `
        <p class="result-message">${message}</p>
    `;
    // Générer la liste des réponses
    let answersHTML = '<h3>Réponses correctes :</h3>';

    for (let question in answerTexts) {
        const userAnswer = userAnswers[question];
        const correctAnswer = answerTexts[question].correct;
        const isCorrect = userAnswer === correctAnswer;

        answersHTML += `
            <div class="card" style="border-left-color: ${isCorrect ? '#27ae60' : '#e74c3c'};">
                <h4>${answerTexts[question].question}</h4>
                <p>
                    Votre réponse : 
                    <span class="${isCorrect ? 'correct-answer' : 'wrong-answer'}">
                        ${userAnswer ? 'Option ' + userAnswer.toUpperCase() : 'Non répondu'}
                        ${isCorrect ? '✓' : '✗'}
                    </span>
                </p>
                ${!isCorrect ? `<p>Réponse correcte : <span class="correct-answer">${answerTexts[question].text}</span></p>` : ''}
            </div>
        `;
    }

    answersListDiv.innerHTML = answersHTML;

    // Afficher la section des résultats
    resultsDiv.classList.add('show');
}

// Message  d'encouragement
function getMessage(percentage) {
    if (percentage >= 90) {
        return "Excellent ! Vous maîtrisez très bien le sujet !";
    } else if (percentage >= 80) {
        return "Très bien ! Vous avez de solides connaissances.";
    } else if (percentage >= 60) {
        return "Bien ! Continuez à pratiquer pour vous améliorer.";
    } else {
        return "Continuez vos efforts ! La pratique est la clé du succès.";
    }
}