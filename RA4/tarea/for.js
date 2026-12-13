let alumnos = [
 { nombre: "Monika", nivel: 10, edad: 18 },
 { nombre: "Sayori", nivel: 4.5, edad: 18 },
 { nombre: "Natsuki", nivel: 7.5, edad: 17 },
 { nombre: "Yuri", nivel: 9, edad: 18 },
 { nombre: "MC", nivel: 4, edad: 18 }
];

function f1(){
 let codigo='';
 alumnos.forEach(function(alumno){
 codigo += '🎀 ' + alumno.nombre + '<br>';
 });
 document.getElementById("resultado").innerHTML=codigo;
}

function f2(){ 
    let codigo='';
 alumnos.forEach(function(alumno){
 codigo += '🎀 ' + alumno.nombre + " nivel: " +alumno.nivel+ '<br>';
 });
 document.getElementById("resultado").innerHTML=codigo;
}

function f3(){
let codigo='';
 alumnos.forEach(function(alumno, indice){
    indice++;
    codigo +='🎀 ' +  indice + ". " + alumno.nombre + '<br>';
 });
 document.getElementById("resultado").innerHTML=codigo;
}

function f4(){
    let codigo='';
    let nombres = alumnos.map(function(alumno){
        return alumno.nombre;
    });
    document.getElementById("resultado").innerHTML=nombres;
}

function f5() {
    let nivelesSubidos = alumnos.map(function(alumno) {
        return '🎀 ' + alumno.nombre + ': ' + (alumno.nivel + 1);
    });

    document.getElementById("resultado").innerHTML = nivelesSubidos.join('<br>');
}

function f6() {
    let codigo = '';
    
    let listaApro = alumnos.map(function(alumno) {
        if (alumno.nivel >= 5) {
            codigo += '🎀 ' + alumno.nombre + ': aprobado <br>';
        } else {
            codigo += '🎀 ' + alumno.nombre + ': suspenso <br>';
        }
    });



    document.getElementById("resultado").innerHTML = codigo;
}

function f7(){
    let codigo = 'Alumnos Aprobados: <br>';
    
    let listaApro = alumnos.map(function(alumno) {
        if (alumno.nivel >= 5) {
            codigo += '🎀 ' + alumno.nombre + '<br>';
        }
    });


    document.getElementById("resultado").innerHTML = codigo;
}

function f8(){
    let codigo = 'Alumnos con niveles entre 6 y 9: <br>';
    
    let listaApro = alumnos.map(function(alumno) {
        if (alumno.nivel >= 6 && alumno.nivel <=9) {
            codigo += '🎀 ' + alumno.nombre + ": "+ alumno.nivel +'<br>';
        }
    });
    document.getElementById("resultado").innerHTML = codigo;
}
function f9(){
    let codigo = '';
    let existe= false;
    let alumn=prompt("Ingresa el nombre de un alumno (JUST MONIKA)");
    alumnos.forEach(function(alumno){
        if (alumno.nombre === alumn){
            existe= true;
        }
    });
    if (existe==true){
        codigo += "El Alumno: " + alumn.nombre + "Existe";

    }
    else{
        codigo += "El Alumno: " + alumn.nombre + " No existe";
    }
}

function f10(){
    let codigo = 'El primer alumno suspenso: <br>';
    let cont=0;
    alumnos.forEach(function(alumno){
        if (cont == 0){
            if (alumno.nivel < 5  ){
                codigo += '🎀 ' + alumno.nombre + ": "+ alumno.nivel +'<br>';
                cont=1;
        }
        }
    });
    document.getElementById("resultado").innerHTML = codigo;
}

function f11(){
    let codigo = 'La suma de todos los niveles es ';
let acumulador=0;
alumnos.forEach(function(alumno){
        acumulador+=alumno.nivel;
    });
    codigo+=acumulador;
document.getElementById("resultado").innerHTML = codigo;
}

function f12(){
    let codigo = 'El nivel medio del grupo es ';
    let acumulador = 0;
    alumnos.forEach(function(alumno){
        acumulador += alumno.nivel;
    });
    let media = acumulador / alumnos.length;
    codigo += media.toFixed(2);
    document.getElementById("resultado").innerHTML = codigo;
}

function f13(){
    let codigo = 'Cantidad de alumnos aprobados: ';
    let contador = 0;
    alumnos.forEach(function(alumno){
        if (alumno.nivel >= 5){
            contador++;
        }
    });
    codigo += contador;
    document.getElementById("resultado").innerHTML = codigo;
}