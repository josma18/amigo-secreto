// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];

function agregarAmigo() {
    //Toma el valor del input
    let amigoIngresado = document.getElementById('amigo').value.trim();

    if (amigoIngresado == "" ) {
        alert("Por favor, inserte un nombre.");
    } else {
        //Ahora tiene que guardarlo en el array
        amigoIngresado = amigoIngresado.replace(/\s+/g, " ");

        amigos.push(amigoIngresado);
        document.querySelector('#amigo').value='';
        listaAmigos()
        console.log(amigos);
    }
};

function listaAmigos() {
    let lista = document.querySelector('#listaAmigos');
    lista.innerHTML = "";
    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement('li');
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
};

function sortearAmigo() {
    if (amigos.length === 0) {
        alert('Debe de ingresar almenos mas de un amigo para poder sortear');
        return;
    } else {
        let sorteoAmistades = Math.floor(Math.random() * amigos.length);
        let amigoSorteado = amigos[sorteoAmistades];
        let resultado = document.getElementById("resultado");
        resultado.innerHTML = `<li>${amigoSorteado}</li>`;

    }
};
