let usuarios = [];


function Usuario (usuario, password){
this.usuario = usuario;
this.password = password;
this.estado = "desconectado";
this.fecha_ulti_cone = null;
this.tiempo_total = 0;
this.num_accesos = 0;

this.conectar = function () {
        if (this.estado === "conectado") {
            return false; // Deniega acceso si ya está conectado
        }
        this.estado = "conectado";
        this.num_accesos++;
        this.fecha_ulti_cone = new Date();
        return true;
    };
this.desconectar = function () {
        if (this.estado === "desconectado") {
            return false; // No estaba conectado
        }
        this.estado = "desconectado";
        let fecha_actual = new Date();
        let tiempo_conexion = Math.round((fecha_actual - this.fecha_ulti_cone) / 1000);
        this.tiempo_total += tiempo_conexion;
        return true;
    };
}
function buscarIndiceUsuario(nombre) {
    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].usuario === nombre) {
            return i;
        }
    }
    return -1;
}

function alta_usuario(){
    let usuario = document.getElementById("altaUsuario").value.trim();
    let password = document.getElementById("altaPassword").value.trim();
    let reUsu = /^[A-Za-z]{3,}$/;
    let rePass = /^[A-Za-z0-9]{6,}$/
    if (usuario === "" || password === "") {
        alert("Debes rellenar todos los campos.");
        return;
    }

    if (!reUsu.test(usuario) || !rePass.test(password)) {
        alert("Usuario inválido o contraseña menor de 6 caracteres.");
        return;
    }

    if (buscarIndiceUsuario(usuario) !== -1) {
        alert("Error: El usuario '" + usuario + "' ya existe.");
        return;
    }
    let nuevoUsuario = new Usuario(usuario, password);
    usuarios.push(nuevoUsuario);
    alert("Usuario " + usuario + " dado de alta correctamente");
    document.getElementById("altaUsuario").value="";
    document.getElementById("altaPassword").value="";
    listado();

    
}
function baja_usuario(){
    let usuario = document.getElementById("bajaUsuario").value.trim();
    let indice = buscarIndiceUsuario(usuario);
    if (indice === -1){
        alert("El usuario " + usuario + " no existe" );
        return;
    }
    usuarios.splice(indice, 1);
    alert("Usuario eliminado correctamente");
    document.getElementById("bajaUsuario").value="";
}
function conectar_usuario(){
let usuario = document.getElementById("accionUsuario").value.trim();
    let indice = buscarIndiceUsuario(usuario);

    if (indice === -1) {
        alert("Error: El usuario no existe.");
        return;
    } 
    if (usuario[indice].conectar()){
        alert("Usuario '" + usuario + "' conectado.");
    } else {
        alert(" Usuario " + usuario + " ya esta conectado.");
    }
    listado();
    }

function desconectar_usuario(){
let usuario = document.getElementById("accionUsuario").value.trim();
    let indice = buscarIndiceUsuario(usuario);

    if (indice === -1) {
        alert("Error: El usuario no existe.");
        return;
    } 
    if (usuario[indice].conectar()){
        alert("Usuario '" + usuario + "' desconectado.");
    } else {
        alert(" Usuario " + usuario + " ya esta desconectado.");
    }
    listado();
    }

function listado(){
    let tbody = document.getElementById("tablaUsuarios");
    tbody.innerHTML ="";
    for (let u of usarios) {
        tbody.innerHTML += `
            <tr>
                <td>${u.usuario}</td>
                <td>${u.password}</td>
                <td>${u.estado}</td>
                <td>${fechaTexto}</td>
                <td>${u.tiempo_total} s</td>
                <td>${u.num_accesos}</td>
            </tr>
        `;  

    }
}