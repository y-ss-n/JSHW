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
