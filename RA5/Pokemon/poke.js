let crono = document.getElementById("crono");
let exit = document.getElementById("salida");
let botonA = document.getElementById("btnActivar");
let botonE = document.getElementById("btnEmergencia");

window.onload= function (){
    let cont = 45;
    tempo = setInterval(() => {
        if (cont > 0) {
            cont--;
            crono.innerHTML = cont;
        }
        else{
            clearInterval(tempo);
            botonA.disabled = true;
            exit.innerHTML = "Se ha agotado el tiempo de espera, por favor, llame al número 686 432 444";
            exit.style.color = "red";
        }
        
        mensaje.innerHTML = lista[cont];
        cont++;
    }, 1000);

    }
function activarSistema() {
    let a = confirm('confirmas tu salida');
        if (a) {
            location.reload();
        } else {
            mia.document.write(`<p>No ole</p>`);
        }
    

}
let panelBloqueado = false;
const displayCodigo = document.getElementById("displayCodigo");

document.addEventListener("keydown", function (event) {
    if (panelBloqueado) {
        return;
    }

    // 2. Comprobamos que el cursor NO esté dentro de un input ni de un select
    let elementoActivo = document.activeElement.tagName;
    if (elementoActivo === "INPUT" || elementoActivo === "SELECT") {
        return;
    }

    // 3. Caso Enter: bloquea el panel y cambia el fondo
    if (event.key === "Enter") {
        event.preventDefault(); // Evita que dispare clics accidentales si algún botón tiene foco
        panelBloqueado = true;
        displayCodigo.style.backgroundColor = "#065f46";
        return;
    }

    // 4. Caso Backspace: borra el último carácter usando slice(0, -1)
    if (event.key === "Backspace") {
        displayCodigo.textContent = displayCodigo.textContent.slice(0, -1);
        return;
    }

    // 5. Caso letra o número (un solo carácter):
    // Importante usar ^ y $ para que teclas como "Shift", "Tab" o "ArrowUp" NO pasen el test
    let reCaracter = /^[a-zA-Z0-9]$/;
    if (reCaracter.test(event.key)) {
        displayCodigo.textContent += event.key.toUpperCase();
    }
});