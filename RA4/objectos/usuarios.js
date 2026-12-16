let usuarios = [];

function Usuario(usuario, password) {
    this.usuario = usuario;
    this.password = password;
    this.estado = "desconectado";
    this.fecha_ulti_cone = null;
    this.tiempo_total = 0;
    this.num_accesos = 0;

    this.conectar = function () {
        if (this.estado === "conectado") {
            return false;
        }
        this.estado = "conectado";
        this.num_accesos++;
        this.fecha_ulti_cone = new Date();
        return true;
    };

    this.desconectar = function () {
        if (this.estado === "desconectado") {
            return false;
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

function alta_usuario() {
    let usuario = document.getElementById("altaUsuario").value.trim();
    let password = document.getElementById("altaPassword").value.trim();
    let reUsu = /^[A-Za-z]{3,}$/;
    let rePass = /^[A-Za-z0-9]{6,}$/;

    if (usuario === "" || password === "") {
        alert("Debes rellenar todos los campos.");
        return;
    }

    if (!reUsu.test(usuario) || !rePass.test(password)) {
        alert("Usuario inválido (mín. 3 letras) o contraseña menor de 6 caracteres.");
        return;
    }

    if (buscarIndiceUsuario(usuario) !== -1) {
        alert("Error: El usuario '" + usuario + "' ya existe.");
        return;
    }

    let nuevoUsuario = new Usuario(usuario, password);
    usuarios.push(nuevoUsuario);
    alert("Usuario " + usuario + " dado de alta correctamente.");
    document.getElementById("altaUsuario").value = "";
    document.getElementById("altaPassword").value = "";
    listado();
}

function baja_usuario() {
    let usuario = document.getElementById("bajaUsuario").value.trim();
    let indice = buscarIndiceUsuario(usuario);
    if (indice === -1) {
        alert("El usuario " + usuario + " no existe.");
        return;
    }
    usuarios.splice(indice, 1);
    alert("Usuario eliminado correctamente.");
    document.getElementById("bajaUsuario").value = "";
    listado();
}

function conectar_usuario() {
    let usuario = document.getElementById("accionUsuario").value.trim();
    let indice = buscarIndiceUsuario(usuario);

    if (indice === -1) {
        alert("Error: El usuario no existe.");
        return;
    }
    if (usuarios[indice].conectar()) {
        alert("Usuario '" + usuario + "' conectado.");
    } else {
        alert("Usuario " + usuario + " ya está conectado.");
    }
    listado();
}

function desconectar_usuario() {
    let usuario = document.getElementById("accionUsuario").value.trim();
    let indice = buscarIndiceUsuario(usuario);

    if (indice === -1) {
        alert("Error: El usuario no existe.");
        return;
    }
    if (usuarios[indice].desconectar()) {
        alert("Usuario '" + usuario + "' desconectado.");
    } else {
        alert("Usuario " + usuario + " ya está desconectado.");
    }
    listado();
}

function pintarTabla(lista) {
    let tbody = document.getElementById("tablaUsuarios");
    tbody.innerHTML = "";

    for (let u of lista) {
        let fechaTexto = "Sin conexiones";
        if (u.fecha_ulti_cone != null) {
            fechaTexto = u.fecha_ulti_cone.toLocaleString();
        }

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

function listado() {
    document.getElementById("filtroEstado").value = "todos";
    document.getElementById("buscarTexto").value = "";
    pintarTabla(usuarios);
}

// --- FUNCIONES DE EXAMEN ---

function filtrar_estado() {
    let estadoSeleccionado = document.getElementById("filtroEstado").value;

    if (estadoSeleccionado === "todos") {
        pintarTabla(usuarios);
        return;
    }

    let filtrados = [];
    for (let u of usuarios) {
        if (u.estado === estadoSeleccionado) {
            filtrados.push(u);
        }
    }
    pintarTabla(filtrados);
}

function buscar_usuario() {
    let texto = document.getElementById("buscarTexto").value.trim().toLowerCase();
    let encontrados = [];

    for (let u of usuarios) {
        if (u.usuario.toLowerCase().includes(texto)) {
            encontrados.push(u);
        }
    }
    pintarTabla(encontrados);
}

function cambiar_password() {
    let usuario = document.getElementById("passUsuario").value.trim();
    let nuevaPass = document.getElementById("nuevaPassword").value.trim();
    let rePass = /^[A-Za-z0-9]{6,}$/;

    let indice = buscarIndiceUsuario(usuario);
    if (indice === -1) {
        alert("Error: El usuario no existe.");
        return;
    }

    if (!rePass.test(nuevaPass)) {
        alert("La nueva contraseña debe tener al menos 6 caracteres alfanuméricos.");
        return;
    }

    if (usuarios[indice].password === nuevaPass) {
        alert("La nueva contraseña no puede ser igual a la anterior.");
        return;
    }

    usuarios[indice].password = nuevaPass;
    alert("Contraseña actualizada para " + usuario);
    document.getElementById("passUsuario").value = "";
    document.getElementById("nuevaPassword").value = "";
    listado();
}

function ordenar_tiempo() {
    usuarios.sort(function (a, b) {
        return b.tiempo_total - a.tiempo_total;
    });
    listado();
}

function ver_estadisticas() {
    if (usuarios.length === 0) {
        alert("No hay usuarios registrados.");
        return;
    }

    let totalUsuarios = usuarios.length;
    let conectados = 0;
    let totalAccesos = 0;
    let usuarioTop = usuarios[0];

    for (let u of usuarios) {
        if (u.estado === "conectado") {
            conectados++;
        }
        totalAccesos += u.num_accesos;

        if (u.tiempo_total > usuarioTop.tiempo_total) {
            usuarioTop = u;
        }
    }

    alert(
        "ESTADÍSTICAS DEL SISTEMA:\n" +
        "- Total usuarios: " + totalUsuarios + "\n" +
        "- Conectados actualmente: " + conectados + "\n" +
        "- Total de accesos acumulados: " + totalAccesos + "\n" +
        "- Usuario con más tiempo: " + usuarioTop.usuario + " (" + usuarioTop.tiempo_total + " s)"
    );
}

function desconectar_todos() {
    let contador = 0;
    for (let u of usuarios) {
        if (u.desconectar()) {
            contador++;
        }
    }
    alert("Se han desconectado " + contador + " usuarios.");
    listado();
}

function cargar_prueba() {
    let u1 = new Usuario("Ana", "123456");
    u1.tiempo_total = 120;
    u1.num_accesos = 3;

    let u2 = new Usuario("Luis", "abc123");
    u2.conectar();

    let u3 = new Usuario("Marta", "pass99");
    u3.tiempo_total = 340;
    u3.num_accesos = 5;

    usuarios.push(u1, u2, u3);
    listado();
}