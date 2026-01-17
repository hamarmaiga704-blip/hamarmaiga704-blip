// Fonction pour créer et afficher la modale d'application
function ouvrirModale(jobTitle) {
    // Créer la modale si elle n'existe pas
    if (!document.getElementById('modale-application')) {
        const modale = document.createElement('div');
        modale.id = 'modale-application';
        modale.innerHTML = `
            <div class="modale-contenu">
                <span class="fermer-modale">&times;</span>
                <h2>Postuler pour : ${jobTitle}</h2>
                <form id="form-application">
                    <label for="nom">Nom :</label>
                    <input type="text" id="nom" required><br><br>
                    <label for="email">Email :</label>
                    <input type="email" id="email" required><br><br>
                    <label for="cv">Lien vers votre CV :</label>
                    <input type="url" id="cv" placeholder="https://exemple.com/cv.pdf"><br><br>
                    <button type="submit" class="btn">Envoyer Candidature</button>
                </form>
            </div>
        `;
        document.body.appendChild(modale);

        // Styles minimaux pour la modale (ajoutés dynamiquement pour éviter de toucher votre CSS)
        const style = document.createElement('style');
        style.textContent = `
            #modale-application {
                display: none;
                position: fixed;
                z-index: 1;
                left: 0;
                top: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0,0,0,0.4);
            }
            .modale-contenu {
                background-color: #fefefe;
                margin: 15% auto;
                padding: 20px;
                border: 1px solid #888;
                width: 80%;
                max-width: 500px;
                border-radius: 8px;
            }
            .fermer-modale {
                color: #aaa;
                float: right;
                font-size: 28px;
                font-weight: bold;
                cursor: pointer;
            }
            .fermer-modale:hover { color: black; }
        `;
        document.head.appendChild(style);

        // Gestionnaire pour fermer la modale
        document.querySelector('.fermer-modale').addEventListener('click', () => {
            modale.style.display = 'none';
        });
        window.addEventListener('click', (event) => {
            if (event.target === modale) {
                modale.style.display = 'none';
            }
        });

        // Gestionnaire pour le formulaire
        document.getElementById('form-application').addEventListener('submit', (event) => {
            event.preventDefault();
            const nom = document.getElementById('nom').value;
            const email = document.getElementById('email').value;
            if (nom && email) {
                alert(`Merci ${nom} ! Votre candidature pour "${jobTitle}" a été envoyée à ${email}.`);
                modale.style.display = 'none';
                // Ici, vous pourriez envoyer les données à un serveur (avec fetch() ou AJAX)
            } else {
                alert('Veuillez remplir tous les champs obligatoires.');
            }
        });
    }

    // Afficher la modale
    document.getElementById('modale-application').style.display = 'block';
}

// Ajouter des événements aux boutons "Postuler" une fois le DOM chargé
document.addEventListener('DOMContentLoaded', () => {
    const boutonsPostuler = document.querySelectorAll('.btn');
    boutonsPostuler.forEach((bouton) => {
        if (bouton.textContent.trim() === 'Postuler') {
            bouton.addEventListener('click', (event) => {
                const jobTitle = event.target.closest('.job').querySelector('h3').textContent;
                ouvrirModale(jobTitle);
            });
        }
    });
});