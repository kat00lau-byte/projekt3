document.addEventListener("DOMContentLoaded", function() {

    // Billeder af overdele
    let overdeler = ["hvidsort.png", "top.png"];

    // Billeder af underdele
    let underdele = ["shorts.png", "bukser.png"];

    // Startposition
    let overdelIndex = 0;
    let underdelIndex = 0;

    // Find billederne
    let overdel = document.getElementById("overdel");
    let underdel = document.getElementById("underdel");

    // Næste overdel
    document.getElementById("naesteOverdel").addEventListener("click", function() {
        overdelIndex++;

        if (overdelIndex >= overdeler.length) {
            overdelIndex = 0;
        }

        overdel.src = overdeler[overdelIndex];
    });

    // Forrige overdel
    document.getElementById("forrigeOverdel").addEventListener("click", function() {
        overdelIndex--;

        if (overdelIndex < 0) {
            overdelIndex = overdeler.length - 1;
        }

        overdel.src = overdeler[overdelIndex];
    });

    // Næste underdel
    document.getElementById("naesteUnderdel").addEventListener("click", function() {
        underdelIndex++;

        if (underdelIndex >= underdele.length) {
            underdelIndex = 0;
        }

        underdel.src = underdele[underdelIndex];
    });

    // Forrige underdel
    document.getElementById("forrigeUnderdel").addEventListener("click", function() {
        underdelIndex--;

        if (underdelIndex < 0) {
            underdelIndex = underdele.length - 1;
        }

        underdel.src = underdele[underdelIndex];
    });

});