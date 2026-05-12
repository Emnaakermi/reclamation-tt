// Limite le téléphone à 8 chiffres
function verifierTelephone(input) {
    input.value = input.value.replace(/\D/g, '').slice(0, 8);
}

// Récupère la position du client
function getLocation() {
    if (!navigator.geolocation) {
        alert("La géolocalisation n'est pas supportée par votre navigateur.");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        pos => {
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;

            document.getElementById("position").value = `Latitude: ${lat}, Longitude: ${lon}`;
        },
        () => alert("⚠️ Autorisation de localisation refusée")
    );
}

// Validation du formulaire avant envoi
function envoyerReclamation() {
    const nom = document.getElementById("nom").value.trim();
    const prenom = document.getElementById("prenom").value.trim();
    const telephone = document.getElementById("telephone").value.trim();
    const email = document.getElementById("email").value.trim();
    const description = document.getElementById("description").value.trim();
    const acces = document.querySelector('input[name="acces"]:checked');

    if (!nom || !prenom || !telephone || !email || !description || !acces) {
        alert("⚠️ Veuillez remplir tous les champs obligatoires.");
        return false;
    }

    if (telephone.length !== 8) {
        alert("⚠️ Le numéro doit contenir 8 chiffres.");
        return false;
    }

    // La position est facultative
    return true;
}
