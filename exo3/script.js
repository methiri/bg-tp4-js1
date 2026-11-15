
"use strict"; // Mode strict : diapositive 51

// Exercice 3

// Diapositive 38 : déclaration et utilisation des tableaux
const Students = [
    [1000, "JOHN", "DOE", 14, 5],
    [2000, "BOB", "CARLTON", 7, 1],
    [3000, "RAYANE", "SMITH", 13, 3]
];

// Diapositive 45 : fonction avec un paramètre et une valeur de retour
// Diapositive 42 : condition if
function B(note) {
    return note >= 10;
}

// Diapositive 44 : boucle for...of
// Diapositive 45 : appel d'une fonction
// Diapositive 33 : affichage avec console.log()
function A() {
    for (const student of Students) {
        const total = student[3] + student[4];

        if (B(total)) {
            console.log(student[0] + " : ADMIS");
        } else {
            console.log(student[0] + " : AJOURNÉ");
        }
    }
}

