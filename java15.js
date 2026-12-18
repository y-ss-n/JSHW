/**function kleuraanpassen(){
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

var budget= 100;
var product= 60;
function kopen() {
    if (budget >= product) {
        document.getElementById("saldo").innerText = "U heeft genoeg geld!";
        document.getElementById("saldo").style.color = "green";
    } else {
        document.getElementById("saldo").innerText = "Helaas, te weinig geld!";
        document.getElementById("saldo").style.color = "red";
    }
}


var product= prompt("Hoeveel kost het product?");
var budget= prompt("Hoeveel geld heeft u?");
if (budget >= product) {
    alert("U heeft genoeg geld");
} else {
    alert("U heeft te weinig geld");
}

var getal = 0;
function optellen() {
    getal = getal + 1;
    if (getal==10) {
        getal = 0;
    
    }

    document.getElementById("getal").innerText = getal;
}

function Multiply() {
    var x = Number(document.getElementById("getal1").value);
    var y = Number(document.getElementById("getal2").value);
    if (x > 0 && y > 0) {
        document.getElementById("antwoord").innerText = x * y;
    } else {
        document.getElementById("antwoord").innerText = "het getal is te laag";
    }
}

function Minus() {
    var x = Number(document.getElementById("getal1").value);
    var y = Number(document.getElementById("getal2").value);
    if (x > 0 && y > 0) {
        document.getElementById("antwoord").innerText = x - y;
    } else {
        document.getElementById("antwoord").innerText = "het getal is te laag";
    }
}

function Sum() {
    var x = Number(document.getElementById("getal1").value);
    var y = Number(document.getElementById("getal2").value);
    if (x > 0 && y > 0) {
        document.getElementById("antwoord").innerText = x + y;
    } else {
        document.getElementById("antwoord").innerText = "het getal is te laag";
    } 
}

function Divide() {
    var x = Number(document.getElementById("getal1").value);
    var y = Number(document.getElementById("getal2").value);
    if (x > 0 && y > 0) {
        document.getElementById("antwoord").innerText = x / y;
    } else {
        document.getElementById("antwoord").innerText = "het getal is te laag";
    }
}

function openen() {
    document.getElementById("modal").style.display = "block";
}

function controleren() {
    var leeftijd = Number(document.getElementById("leeftijd").value);

    if (leeftijd >= 18) {
        window.location.href = "https://www.google.com";
    } else {
        document.body.style.backgroundColor = "red";
        document.body.innerHTML = "<h1>helaas je bent te jong</h1>";
    }
}
*/

const closedFace = document.getElementById("closed");
const openFace = document.getElementById("open");

function openen() {
    if (closedFace.classList.contains("active")) {
        openFace.classList.add("active");
        closedFace.classList.remove("active");
    }
}

function sluiten() {
    if (openFace.classList.contains("active")) {
        closedFace.classList.add("active");
        openFace.classList.remove("active");
    }
}