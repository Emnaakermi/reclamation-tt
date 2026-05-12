<?php
$conn = new mysqli("localhost", "root", "", "newrec");

if ($conn->connect_error) {
    die("Erreur connexion : " . $conn->connect_error);
}

$nom = $_POST['nom'] ?? '';
$prenom = $_POST['prenom'] ?? '';
$telephone = $_POST['telephone'] ?? '';
$email = $_POST['email'] ?? '';
$acces = $_POST['acces'] ?? '';
$description = $_POST['description'] ?? '';
$position = $_POST['position'] ?? '';

$sql = "INSERT INTO newrec (nom, prenom, telephone, email, type_acces, description, position_client)
VALUES ('$nom', '$prenom', '$telephone', '$email', '$acces', '$description', '$position')";

if ($conn->query($sql) === TRUE) {
    echo "Réclamation enregistrée avec succès";
} else {
    echo "Erreur : " . $conn->error;
}

$conn->close();
?>
