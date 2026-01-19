// Gestion du formulaire de contact
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Récupération des valeurs
    const prenom = document.getElementById('prenom').value;
    const nom = document.getElementById('nom').value;
    const email = document.getElementById('email').value;
    const telephone = document.getElementById('telephone').value;
    const sujet = document.getElementById('sujet').value;
    const message = document.getElementById('message').value;

    // Validation basique
    if (!prenom || !nom || !email || !sujet || !message) {
        showMessage('error');
        return;
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showMessage('error');
        return;
    }

    // Simulation d'envoi 
    console.log('Données du formulaire:', {
        prenom,
        nom,
        email,
        telephone,
        sujet,
        message
    });

    // Affichage du message de succès
    showMessage('success');

    // Réinitialisation du formulaire
    document.getElementById('contactForm').reset();
});

function showMessage(type) {
    const successMsg = document.getElementById('successMessage');
    const errorMsg = document.getElementById('errorMessage');

    if (type === 'success') {
        successMsg.style.display = 'block';
        errorMsg.style.display = 'none';
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        setTimeout(() => {
            successMsg.style.display = 'none';
        }, 5000);
    } else {
        errorMsg.style.display = 'block';
        successMsg.style.display = 'none';
        errorMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        setTimeout(() => {
            errorMsg.style.display = 'none';
        }, 5000);
    }
}
