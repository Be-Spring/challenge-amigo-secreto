let amigos = [];
let resultadoSorteo = {}; // guardará las asignaciones

// Agregar amigo a la lista
function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, escribe un nombre.");
        return;
    }

    if (amigos.includes(nombre)) {
        alert("Ese nombre ya está en la lista.");
        input.value = "";
        return;
    }

    amigos.push(nombre);
    mostrarLista();
    input.value = "";
}

// Mostrar la lista en pantalla
function mostrarLista() {
    let ul = document.getElementById("listaAmigos");
    ul.innerHTML = "";
    amigos.forEach(nombre => {
        let li = document.createElement("li");
        li.textContent = nombre;
        ul.appendChild(li);
    });
}

// Mezclar array (Fisher-Yates)
function mezclar(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Sortear y guardar resultados en objeto
function sortearAmigo() {
    if (amigos.length < 2) {
        alert("Se necesitan al menos 2 amigos para el sorteo.");
        return;
    }

    let sorteados = [...amigos];
    sorteados = mezclar(sorteados);

    // evitar que alguien se asigne a sí mismo
    for (let i = 0; i < amigos.length; i++) {
        if (amigos[i] === sorteados[i]) {
            return sortearAmigo(); // rehacer sorteo
        }
    }

    // guardar resultados en objeto
    resultadoSorteo = {};
    for (let i = 0; i < amigos.length; i++) {
        resultadoSorteo[amigos[i]] = sorteados[i];
    }

    alert("✅ Sorteo realizado. Ahora cada participante puede consultar su resultado.");
}

// Consultar resultado por nombre
function verResultado() {
    let input = document.getElementById("consultaNombre");
    let nombre = input.value.trim();

    if (!(nombre in resultadoSorteo)) {
        alert("Ese nombre no está en la lista.");
        return;
    }

    let ul = document.getElementById("resultado");
    ul.innerHTML = `<li>🎁 ${nombre}, tu amigo secreto es: <strong>${resultadoSorteo[nombre]}</strong></li>`;
    input.value = "";

    // Ocultar después de 5 segundos
    setTimeout(() => {
        ul.innerHTML = "";
    }, 5000);
}


// Enter en input de añadir
document.getElementById("amigo").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        agregarAmigo();
    }
});

// Enter en input de consulta
document.getElementById("consultaNombre").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        verResultado();
    }
});
