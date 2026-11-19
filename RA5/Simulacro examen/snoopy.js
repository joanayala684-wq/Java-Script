// --- VARIABLES GLOBALES ---
let total = 0;
let provisionesAnadidas = 0;
let maquinaBloqueada = false;
let tempo = null;

function getCookie(c_name) {
    let miCookie = document.cookie;
    let busca = c_name + "=";
    let esta = miCookie.indexOf(busca);
    if (esta != -1) {
        let ini = miCookie.indexOf("=", esta) + 1;
        let fin = miCookie.indexOf(";", esta);
        if (fin != -1)
            return miCookie.substr(ini, fin - ini);
        else
            return miCookie.substr(ini);
    }
    return null;
}

window.onload = function () {
    let age = getCookie("ckEdadScout");
    let hoy = new Date();
    let cuentaAtrasInput = document.getElementById("crono");
    let botonInsiInput = document.getElementById("btnForjar");
    let cuentaAtras = 180;

    document.getElementById("fechaHoy").textContent = hoy.getDate() + "/" + (hoy.getMonth() + 1) + "/" + hoy.getFullYear();
    if (age != null) {
        document.getElementById("edad").value = age;
    }

    tempo = setInterval(() => {
        cuentaAtras--;
        cuentaAtrasInput.textContent = cuentaAtras;

        if (cuentaAtras < 30) {
            cuentaAtrasInput.style.color = "#dc2626";
            cuentaAtrasInput.style.fontSize = "22px";
        }
        if (cuentaAtras <= 0) {
            clearInterval(tempo);
            botonInsiInput.disabled = true;
            alert("Snoopy se ha ido a cenar y el campamento ha cerrado");
        }
    }, 1000);
};

// --- BLOQUE A: TECLADO (MÁQUINA DE ESCRIBIR DE SNOOPY) ---
document.addEventListener("keydown", function (event) {
    if (document.activeElement.tagName === "INPUT" || maquinaBloqueada) {
        return;
    }
    const divMaquina = document.getElementById("maquinaEscribir");

    if (/^[a-zA-Z0-9]$/.test(event.key)) {
        divMaquina.textContent += event.key.toUpperCase();
    } else if (event.key === "Backspace") {
        divMaquina.textContent = divMaquina.textContent.slice(0, -1);
    } else if (event.key === "Enter") {
        maquinaBloqueada = true;
        divMaquina.style.border = "3px solid #16a34a";
    }
});

// --- BLOQUE A: BOTÓN ABORTAR Y FOCO EN INPUTS ---
let boton = document.getElementById("btnAbortar");

boton.addEventListener("mouseover", function () { cambiar(this); });
boton.addEventListener("mouseout", function () { normal(this); });
boton.addEventListener("click", ConfirmarAbandonar);

function cambiar(elem) {
    elem.style.backgroundColor = "#dc2626";
    elem.style.color = "white";
}

function normal(elem) {
    elem.style.backgroundColor = "#e4e4e7";
    elem.style.color = "#18181b";
}

function ConfirmarAbandonar() {
    let wuaw = confirm("¿Estás seguro de abandonar el campamento y refrescar la página?");
    if (wuaw) {
        location.reload();
    } else {
        alert("No se ha refrescado la página");
    }
}

// Funciones de foco y cambio visual para los inputs
function enfocar(elem) {
    elem.style.backgroundColor = "#fef9c3";
}

function salirVisual(elem, regex, esOpcional) {
    let val = elem.value.trim();
    if ((esOpcional && val === "") || regex.test(val)) {
        elem.style.backgroundColor = "white";
    } else {
        elem.style.backgroundColor = "#fecaca";
    }
}

// Asignar eventos focus y change a los inputs
const regexNom = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ]{2}[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{2,}$/;
const regexPlaca = /^#\d{4}-[A-HJ-NP-Z]{2}$/;
const regexTutor = /^W-\d{3}$/;
const regexTele = /^[67]\d{2}-\d{3}-\d{3}$/;
const regexCodJefe = /^\$([A-Z]{2,3}\d)+\$$/;

const inputsConfig = [
    { id: "nom", re: regexNom, opc: false },
    { id: "placa", re: regexPlaca, opc: false },
    { id: "tutor", re: regexTutor, opc: true },
    { id: "tel", re: regexTele, opc: false },
    { id: "codJefe", re: regexCodJefe, opc: true }
];

for (let i = 0; i < inputsConfig.length; i++) {
    let campo = document.getElementById(inputsConfig[i].id);
    let re = inputsConfig[i].re;
    let opc = inputsConfig[i].opc;

    campo.addEventListener("focus", function () { enfocar(this); });
    campo.addEventListener("change", function () { salirVisual(this, re, opc); });
}

// --- CÁLCULO AUTOMÁTICO DE RENOVACIÓN (+5 AÑOS) AL CAMBIAR FECHA ---
document.getElementById("fechaAcampada").addEventListener("change", function () {
    if (this.value === "") {
        document.getElementById("renovacion").value = "";
        return;
    }
    let fechaIngresada = new Date(this.value);
    let hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    if (fechaIngresada <= hoy) {
        this.style.backgroundColor = "#fecaca";
        document.getElementById("renovacion").value = "";
        alert("La fecha de acampada debe ser posterior a hoy");
    } else {
        this.style.backgroundColor = "white";
        let partes = this.value.split("-"); // [aaaa, mm, dd]
        let anioReno = Number(partes[0]) + 5;
        document.getElementById("renovacion").value = partes[2] + "/" + partes[1] + "/" + anioReno;
    }
});

// --- SEMÁFORO DE CONTRASEÑA EN TIEMPO REAL ---
let inputClave = document.getElementById("clave");
let reqLen = document.getElementById("reqLen");
let reqMay = document.getElementById("reqMay");
let reqNum = document.getElementById("reqNum");
let reqEsp = document.getElementById("reqEsp");

const regexLen = /.{8,}/;
const regexMay = /[A-Z]/;
const regexNum = /\d/;
const regexEsp = /[@#$%&*]/;

function actualizarIndicador(elemento, cumple) {
    if (cumple) {
        elemento.className = "req ok";
    } else {
        elemento.className = "req mal";
    }
}

inputClave.addEventListener("input", () => {
    let valor = inputClave.value;
    actualizarIndicador(reqLen, regexLen.test(valor));
    actualizarIndicador(reqMay, regexMay.test(valor));
    actualizarIndicador(reqNum, regexNum.test(valor));
    actualizarIndicador(reqEsp, regexEsp.test(valor));
});

// --- BLOQUE C: AÑADIR PROVISIONES ---
document.getElementById("btnAdd").addEventListener("click", addProvision);

function addProvision() {
    let sel = document.getElementById("equipo");
    let texto = sel.value; // Ej: "Gafas de Aviador Clásicas - 120"
    let precio = Number(texto.split("-")[1]);
    let divMochila = document.getElementById("mochila");

    if (provisionesAnadidas === 0) {
        divMochila.innerHTML = "";
    }

    divMochila.innerHTML += `<p style="margin: 4px 0;">🐾 ${texto} huesos</p>`;
    total += precio;
    provisionesAnadidas++;
}

// --- VALIDACIONES FINALES Y EXPEDICIÓN DE INSIGNIA ---
document.getElementById("btnForjar").addEventListener("click", Validaciones);

function Validaciones() {
    // 1. Máquina de escribir (4 caracteres exactos)
    let textoMaquina = document.getElementById("maquinaEscribir").textContent;
    if (textoMaquina.length !== 4) {
        alert("Debes escribir exactamente 4 caracteres en la máquina de escribir de Snoopy.");
        return;
    }

    // 2. Nombre
    let nombre = document.getElementById("nom").value.trim();
    if (nombre === "") {
        alert("El nombre está vacío");
        document.getElementById("nom").focus();
        return;
    }
    if (!regexNom.test(nombre)) {
        alert("El nombre introducido no es correcto");
        document.getElementById("nom").focus();
        return;
    }

    // 3. Placa y Tutor
    let placa = document.getElementById("placa").value.trim();
    if (placa === "" || !regexPlaca.test(placa)) {
        alert("La placa introducida no es la correcta");
        document.getElementById("placa").focus();
        return;
    }

    let age = Number(document.getElementById("edad").value);
    let tutor = document.getElementById("tutor").value.trim();
    if (age < 16 && tutor === "") {
        alert("La firma de Woodstock no puede estar vacía para menores de 16 años");
        document.getElementById("tutor").focus();
        return;
    }
    if (tutor !== "" && !regexTutor.test(tutor)) {
        alert("La firma de Woodstock introducida no es correcta");
        document.getElementById("tutor").focus();
        return;
    }

    // 4. Teléfono
    let telefono = document.getElementById("tel").value.trim();
    if (telefono === "" || !regexTele.test(telefono)) {
        alert("El teléfono introducido no es correcto");
        document.getElementById("tel").focus();
        return;
    }

    // 5. Fecha de acampada
    let fecha = document.getElementById("fechaAcampada").value;
    if (fecha === "") {
        alert("La fecha no puede estar vacía");
        document.getElementById("fechaAcampada").focus();
        return;
    }
    let fechaIngresada = new Date(fecha);
    let hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    if (fechaIngresada <= hoy) {
        alert("La fecha debe ser posterior a hoy");
        document.getElementById("fechaAcampada").focus();
        return;
    }

    // 6. Contraseña secreta
    let clave = inputClave.value;
    if (!regexLen.test(clave) || !regexMay.test(clave) || !regexNum.test(clave) || !regexEsp.test(clave)) {
        alert("La contraseña no cumple todos los requisitos de seguridad");
        inputClave.focus();
        return;
    }

    // 7. Radios de Rango y Código Jefe
    let radios = document.getElementsByName("rango");
    let rangoSeleccionado = null;
    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            rangoSeleccionado = radios[i].value;
            break;
        }
    }
    if (rangoSeleccionado === null) {
        alert("Debes seleccionar un rango (Novato o Jefe de Patrulla)");
        radios[0].focus();
        return;
    }

    let codJefe = document.getElementById("codJefe").value.trim();
    if (rangoSeleccionado === "jefe" && !regexCodJefe.test(codJefe)) {
        alert("El Código de Jefe de Patrulla no es válido (ej: $SNO2PY3$)");
        document.getElementById("codJefe").focus();
        return;
    }

    // 8. Provisiones añadidas
    if (provisionesAnadidas === 0) {
        alert("Debes añadir al menos una provisión antes de expedir la insignia");
        document.getElementById("equipo").focus();
        return;
    }

    // --- CÁLCULO FINAL Y DESCUENTOS ---
    let divMochila = document.getElementById("mochila");
    let precioFinal = total;

    divMochila.innerHTML += `<hr><p>Subtotal provisiones: <strong>${precioFinal} huesos</strong></p>`;

    if (rangoSeleccionado === "jefe") {
        precioFinal = precioFinal / 2;
        divMochila.innerHTML += `<p>Descuento Jefe de Patrulla (50%): ${precioFinal} huesos</p>`;
    }

    if (document.getElementById("chkPandilla").checked) {
        precioFinal = precioFinal * 0.80;
        divMochila.innerHTML += `<p>Descuento Pandilla Peanuts (-20%): ${precioFinal} huesos</p>`;
    }

    if (document.getElementById("chkCometa").checked) {
        precioFinal += 50;
        divMochila.innerHTML += `<p>Seguro contra el Árbol Come-Cometas (+50): ${precioFinal} huesos</p>`;
    }

    divMochila.innerHTML += `<p class="verde">COSTE FINAL DE EXPEDICIÓN: ${precioFinal} huesos</p>`;

    if (document.getElementById("chkCometa").checked) {
        alert("Póliza anti-árboles registrada por Woodstock.");
    }

    // Detener temporizador y deshabilitar todos los inputs y botones
    clearInterval(tempo);
    let todosLosControles = document.querySelectorAll("input, select, button");
    for (let i = 0; i < todosLosControles.length; i++) {
        todosLosControles[i].disabled = true;
    }
}