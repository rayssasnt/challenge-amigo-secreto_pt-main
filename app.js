
let amigos = [];

let amigo_sorteado = sortear();

function exibirTXTnatela(tag , texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

function add_nomes() {
    let nome = document.querySelector('input').value;

    if(nome == ""){
        // swet alert 
        Swal.fire({
        icon: 'warning',
        title: 'Ops...',
        text: 'Por favor, digite um nome antes de adicionar!',
        confirmButtonText: 'Entendi'});
    }
    
    else{
        amigos.push(nome);
        campo = document.querySelector('input');
        campo.value = '';

        listar_amgs();

        // console.log(amigos);

    }
    
}

function sortear(){
    if (amigos.length === 0) return;

    var nomes_lista = Math.floor(Math.random() * amigos.length);
    var sorteado = amigos[nomes_lista];
   
    document.getElementById('resultado').textContent = `O amigo secreto sorteado é: ${sorteado}`;

    amigos = [];
    listar_amgs();

    
}

function listar_amgs() {
    const lista_id = document.getElementById('listaAmigos');
    lista_id.innerHTML = ""; 
    
    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement("li");
        li.textContent = amigos[i];
        lista_id.appendChild(li);
    }
}

// reiniciar pag
document.getElementById('button-reiniciar').addEventListener('click', function() {
    location.reload();
    });
    


