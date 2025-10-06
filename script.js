let participantes = ["Alice", "Bruno", "Carla", "Daniel"];

const btnAtualizar = document.getElementById("btnAtualizar");
const btnAdicionar = document.getElementById("btnAdicionar");

btnAtualizar.addEventListener("click", atualizarCompeticao);
btnAdicionar.addEventListener("click", adicionarParticipante);

function atualizarCompeticao() {
    const ano = document.getElementById("ano").value || "Não definido";
    const titulo = document.getElementById("titulo").value || "Não definido";
    const local = document.getElementById("local").value || "Não definido";
    const tema = document.getElementById("tema").value || "Não definido";

    exibirCompeticao(ano, titulo, local, tema);
}

function adicionarParticipante() {
    const nome = document.getElementById("novoParticipante").value.trim();
    if (nome) {
        participantes.push(nome);
        document.getElementById("novoParticipante").value = "";
        atualizarCompeticao();
    } else {
        alert("Digite o nome do participante!");
    }
}

function exibirCompeticao(ano, titulo, local, tema) {
    const infoDiv = document.getElementById("infoCompeticao");
    infoDiv.innerHTML = `
        <h3>${ano} - ${titulo}</h3>
        <p><strong>Local:</strong> ${local}</p>
        <p><strong>Tema:</strong> ${tema}</p>
        <p><strong>Participantes:</strong></p>
        <ul>
            ${participantes.map(p => `<li class="participante">${p}</li>`).join('')}
        </ul>
    `;
}

// Inicializa a competição com valores padrão
atualizarCompeticao();
