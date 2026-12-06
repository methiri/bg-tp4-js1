
"use strict"; // Slide 51 : activation du mode strict.

// Exercice 3

// Slide 38 : déclaration d'une constante contenant un tableau.
const Students = [
    [1000, "JOHN", "DOE", 14, 5],
    [2000, "BOB", "CARLTON", 7, 1],
    [3000, "RAYANE", "SMITH", 13, 3]
];

// Slide 45 : déclaration d'une fonction avec un paramètre et une valeur de retour.
// Slide 41 : opérateur de comparaison >=.
// Slide 42 : condition retournant un booléen.
function B(note) {
    return note >= 10;
}

// Slide 45 : déclaration et appel d'une fonction.
// Slide 44 : boucle for...of pour parcourir le tableau.
// Slide 41 : addition des deux notes.
// Slide 42 : condition if...else.
// Slide 33 : affichage dans la console.
function A() {
    for (const student of Students) {
        const total = student[3] + student[4];

        if (B(total)) {
            console.log(student[0] + ": ADMIS");
        } else {
            console.log(student[0] + ": AJOURNÉ");
        }
    }
}
