let matriz = [];

window.onload = cargar;

function cargar() {
    let filas = Number(document.getElementById("id1").value);
    let columnas = Number(document.getElementById("id2").value); // Corregido a plural
    let elementos = document.getElementsByName("eleccion");
    let multiplos = Number(document.getElementById("id3").value); // Convertido a número

    let opcion = "1";
    for (let i = 0; i < elementos.length; i++) {
        if (elementos[i].checked) {
            opcion = elementos[i].value;
            break;
        }
    }

    let valor = 1;
    let salto = 1;

    // Sin 'let' dentro de los if para modificar las variables de arriba
    if (opcion === "1") {
        valor = 1;
        salto = 1;
    } else if (opcion === "2") {
        valor = 2;
        salto = 2;
    } else if (opcion === "3") {
        valor = 1;
        salto = 2;
    } else if (opcion === "4") {
        valor = multiplos;
        salto = multiplos;
    }

    matriz = [];
    for (let i = 0; i < filas; i++) {
        matriz[i] = [];
        for (let j = 0; j < columnas; j++) {
            matriz[i][j] = valor;
            valor += salto;
        }
    }

    mostrar();
}

function mostrar() {
    let codigo = "<table>";
    for (let i = 0; i < matriz.length; i++) {
        codigo += "<tr>";
        for (let j = 0; j < matriz[i].length; j++) {
            codigo += "<td>" + matriz[i][j] + "</td>";
        }
        codigo += "</tr>";
    }
    codigo += "</table>";
    document.getElementById("div1").innerHTML = codigo;
}