let img = document.getElementById("imagenSpa");
let horario = document.getElementById("textoHorarios");
let mia = null;      // Global para poder usarla en cambiarNum() y cambiarCod()
let tempo = null;    // Global para poder detenerla en parar()

img.addEventListener("mouseover", invisible);
horario.addEventListener("mouseout", visible); // Al ocultarse img, el ratón queda sobre horario

function setCookie(c_name, c_value, caducidad) {
    if (caducidad != null) {
        let d = new Date();
        d.setTime(d.getTime() + caducidad);
        let expires = "expires=" + d.toUTCString();
        document.cookie = c_name + "=" + c_value + ";" + expires + ";path=/";
    } else {
        document.cookie = c_name + "=" + c_value + ";path=/";
    }
}

function invisible() {
    img.style.display = "none";
    horario.style.display = "block";
}

function visible() {
    img.style.display = "block";
    horario.style.display = "none";
}

function comprobar() {
    let servicios = document.getElementsByName("servi");
    let estetica = Number(document.getElementById("est").value);
    let masajes = Number(document.getElementById("mas").value);
    let valorE = Number(document.getElementById("Edad").value);
    let valorS = document.getElementById("Sexo").value;
    let servioSeleccionado = 0;
    let precioServicio = 0;
    let lista = "<strong>DESCUENTOS Y PRECIOS:</strong><ul>";
    let cupon = 0;
    let i;

    for (i = 0; i < servicios.length; i++) {
        if (servicios[i].checked) {
            servioSeleccionado = i;
            lista += `<li>Servicio: ${servicios[i].value}</li>`;
            break;
        }
    }

    if (i == servicios.length) {
        alert("No ha seleccionado nada");
        return;
    }

    if (valorS == "" || valorS == null) {
        alert("Debe seleccionar el sexo");
        return;
    }

    if (valorE == 0 || isNaN(valorE)) {
        alert("Debe seleccionar el rango de edad");
        return;
    }

    if (servioSeleccionado == 0) {
        precioServicio = 40;
    } else if (servioSeleccionado == 1) {
        if (!estetica) {
            alert("Debes seleccionar un servicio de Estética");
            return;
        }
        precioServicio = estetica;
    } else if (servioSeleccionado == 2) {
        if (!masajes) {
            alert("Debes seleccionar un servicio de Masajes");
            return;
        }
        precioServicio = masajes; // Corregido: ya era un número, no tiene .value
    }

    lista += `<li>Precio Inicial: ${precioServicio} €</li>`;
    let descuento = 0;
    let descuentosDiv = document.getElementById("desc");

    if (valorE == 3) {
        descuento = precioServicio * 0.20;
        lista += `<li>Descuento por ser Mayor de 60 años: -${descuento.toFixed(2)} €</li>`;
    } else if (valorE == 1) { // Corregido: == en vez de =
        descuento = precioServicio * 0.10;
        lista += `<li>Descuento por tener 25 años o menos: -${descuento.toFixed(2)} €</li>`;
    } else {
        lista += `<li>Sin descuento por Edad</li>`;
    }

    if (valorS == "Mujer") {
        cupon = 5;
        lista += `<li>Descuento ser Mujer: -${cupon} €</li>`;
    } else {
        lista += `<li>Sin vale adicional</li>`;
    }

    precioServicio = (precioServicio - descuento) - cupon;
    lista += `<li><strong>PRECIO FINAL: ${precioServicio.toFixed(2)} €</strong></li></ul>`;
    descuentosDiv.innerHTML = lista;

    if (descuento > 0) {
        descuentosDiv.style.backgroundColor = "#BDBDBD";
    } else {
        descuentosDiv.style.backgroundColor = "white";
    }

    document.getElementById("divFecha").style.display = "block";
}

function cambiarNum() {
    let socio = document.getElementById("numSocio").value.trim();
    let re = /^2026\d{6}$/;
    mia = window.open('', 'tuya', 'width=250,height=400');
    mia.document.body.innerHTML = ""; // Limpia contenido previo si ya estaba abierta

    if (re.test(socio)) {
        mia.document.write("<p>No olvides traer tu tarjeta de socio</p>");
    } else {
        mia.document.write("<p>Número de socio sin obsequio</p>");
    }
}

function tecleaSocio() {
    let inputSocio = document.getElementById("numSocio");
    let valor = inputSocio.value.trim();
    if (valor !== "" && isNaN(valor)) {
        inputSocio.style.color = "red";
    } else {
        inputSocio.style.color = "black";
    }
}

function comprueba() {
    let inputSocio = document.getElementById("numSocio");
    let reDigit = /^\d*$/; // Solo dígitos
    if (reDigit.test(inputSocio.value.trim())) {
        inputSocio.style.color = "black";
    } else {
        inputSocio.style.color = "red";
    }
}

function cambiarCod() {
    let codigo = document.getElementById("codigoRegalo").value.trim();
    let re = /^[A-Z]{3}\\[24680]{4,5}[*&]$/;

    // Si la ventana emergente no se abrió antes con el número de socio, la abrimos
    if (!mia || mia.closed) {
        mia = window.open('', 'tuya', 'width=250,height=400');
    }

    if (re.test(codigo)) {
        let a = confirm('El código es válido, el servicio será gratis');
        if (a) {
            mia.document.write(`<p>Ole</p>`);
        } else {
            mia.document.write(`<p>No ole</p>`);
        }
    } else {
        let a = confirm('El código no es válido, el servicio no será gratis');
        if (a) {
            mia.document.write(`<p>Ole</p>`);
        } else {
            mia.document.write(`<p>No ole</p>`);
        }
    }
}

function validarFecha() {
    let inputFecha = document.getElementById("fecha");
    if (!inputFecha.value) {
        alert("Debes introducir una fecha");
        inputFecha.focus();
        return;
    }

    // Separamos año-mes-día para evitar desfases horarios UTC
    let partes = inputFecha.value.split("-");
    let fecha = new Date(partes[0], partes[1] - 1, partes[2]);
    let hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    if (fecha <= hoy) {
        alert("La fecha debe ser posterior a la de hoy");
        inputFecha.focus();
        return;
    }

    let dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
    let diaSemana = dias[fecha.getDay()];

    if (diaSemana == "Domingo" || diaSemana == "Sábado") { // Corregido: Sábado con tilde
        alert("Los fines de semana no trabajamos");
        inputFecha.focus();
        return;
    }

    let mensaje = document.getElementById("mensaje");
    mensaje.style.display = "block";

    let lista = ["Llame al número 686 432 444", "Escriba al correo info@benitozen.com"];
    let cont = 0;

    // Limpiamos cualquier intervalo previo antes de iniciar uno nuevo
    if (tempo !== null) {
        clearInterval(tempo);
    }

    mensaje.innerHTML = lista[cont];
    cont++;

    tempo = setInterval(() => {
        if (cont >= lista.length) {
            cont = 0;
        }
        mensaje.innerHTML = lista[cont];
        cont++;
    }, 3000);
}

function parar() {
    if (tempo !== null) {
        clearInterval(tempo);
        tempo = null;
    }
}
function mandar() {
    let valorE = Number(document.getElementById("Edad").value);
    let valorS = document.getElementById("Sexo").value;
    let edadS = "";

    if (valorE == 1) {
        edadS = "Hasta los 25 años";
    } else if (valorE == 2) {
        edadS = "De 26 a 60 años";
    } else {
        edadS = "Más de 60 años";
    }

    let caducidad = 1000 * 60 * 60;
    setCookie("edad", edadS, caducidad);
    setCookie("sexo", valorS, caducidad);
    window.location.href = "otro.html";
}