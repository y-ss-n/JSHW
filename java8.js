function kleuraanpassen(){
    document.getElementById("titel").style.color = "blue";
    document.getElementById("titel").textContent = "Inhoud aangepast";
    document.getElementById("titel").onclick = terugzetten;
}

function terugzetten(){
    document.getElementById("titel").style.color = "black";
    document.getElementById("titel").textContent = "Hoi";
    document.getElementById("titel").onclick = kleuraanpassen;
}

var x= prompt("Voer getal 1 in:");
var y= prompt("Voer getal 2 in:");
var z= prompt("Kies een bewerking: +, -, *, /");
var resultaat;
if (z == "+") {
    resultaat = x + y;
}
if (z == "-") {
    resultaat = x - y;
}
if (z == "*") {
    resultaat = x * y;
}
if (z == "/") {
    resultaat = x / y;
}

alert("Het resultaat van " + x + z + y + " is: " + resultaat);
