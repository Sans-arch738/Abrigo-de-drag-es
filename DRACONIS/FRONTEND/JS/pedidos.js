const API_URL = 'http://localhost:3000'; // Confirme a porta em src/server/servidor.js

const form = document.getElementById('form-pedido');
const inputId = document.getElementById('pedido-id');
const selectDragao = document.getElementById('dragao-id');
const selectAdotante = document.getElementById('adotante-id');
const inputData = document.getElementById('data-pedido');
const selectStatus = document.getElementById('status');
const inputObs = document.getElementById('observacoes');
const tituloForm = document.getElementById('titulo-form');
const btnSalvar = document.getElementById('btn-salvar');
const btnCancelar = document.getElementById('btn-cancelar');
const tbody = document.getElementById('lista-pedidos');

let listaPedidosCache = [];

async function carregarOpcoesSelect() {
    // 1. Carrega dragões reais cadastrados no banco
    try {
        const resDragoes = await fetch(`${API_URL}/dragoes`);
        const dragoes = await resDragoes.json();

        selectDragao.innerHTML = '<option value="">Selecione um dragão...</option>';
        dragoes.forEach(d => {
            selectDragao.innerHTML += `<option value="${d.id}">${d.nome} (${d.especie})</option>`;
        });
    } catch (erro) {
        console.error('Erro ao carregar dragões:', erro);
        selectDragao.innerHTML = '<option value="">Erro ao carregar dragões</option>';
    }

    // 2. Tenta carregar adotantes da API; se a rota ainda não existir, usa opções de teste
    try {
        const resAdotantes = await fetch(`${API_URL}/adotantes`);
        if (!resAdotantes.ok) throw new Error('Rota de adotantes indisponível');
        const adotantes = await resAdotantes.json();

        selectAdotante.innerHTML = '<option value="">Selecione um adotante...</option>';
        adotantes.forEach(a => {
            selectAdotante.innerHTML += `<option value="${a.id}">${a.nome}</option>`;
        });
    } catch {
        selectAdotante.innerHTML = `
            <option value="">Selecione um adotante...</option>
            <option value="1">Adotante Teste #1</option>
            <option value="2">Adotante Teste #2</option>
        `;
    }
}

async function carregarPedidos() {
    try {
        const resposta = await fetch(`${API_URL}/pedidos`);
        listaPedidosCache = await resposta.json();

        tbody.innerHTML = '';

        if (listaPedidosCache.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5">Nenhum pedido cadastrado.</td></tr>';
            return;
        }

        listaPedidosCache.forEach(pedido => {
            const nomeDragao = pedido.nomeDragao || `Dragão #${pedido.idDragao}`;
            const nomeAdotante = pedido.nomeAdotante || `Adotante #${pedido.idAdotante}`;
            const dataISO = String(pedido.dataPedido).split('T')[0];
            const dataFormatada = dataISO.split('-').reverse().join('/');

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${nomeDragao}</strong></td>
                <td>${nomeAdotante}</td>
                <td>${dataFormatada}</td>
                <td>${pedido.status}</td>
                <td>
                    <button type="button" onclick="prepararEdicao(${pedido.id})">Editar</button>
                    <button type="button" onclick="excluirPedido(${pedido.id})">Excluir</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (erro) {
        console.error('Erro ao listar pedidos:', erro);
    }
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const idEdicao = inputId.value;
    const dadosPedido = {
        idDragao: Number(selectDragao.value),
        idAdotante: Number(selectAdotante.value),
        dataPedido: inputData.value,
        status: selectStatus.value,
        observacoes: inputObs.value.trim()
    };

    const metodo = idEdicao ? 'PUT' : 'POST';
    const url = idEdicao ? `${API_URL}/pedidos/${idEdicao}` : `${API_URL}/pedidos`;

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosPedido)
        });

        const retorno = await resposta.json();

        if (!resposta.ok) {
            alert(retorno.mensagem || 'Erro ao salvar pedido.');
            return;
        }

        resetarFormulario();
        await carregarPedidos();
    } catch (erro) {
        console.error('Erro na requisição:', erro);
    }
});

window.prepararEdicao = function (id) {
    const pedido = listaPedidosCache.find(p => p.id === id);
    if (!pedido) return;

    inputId.value = pedido.id;
    selectDragao.value = pedido.idDragao;
    selectAdotante.value = pedido.idAdotante;
    inputData.value = String(pedido.dataPedido).split('T')[0];
    selectStatus.value = pedido.status;
    inputObs.value = pedido.observacoes || '';

    tituloForm.textContent = 'Editar Pedido de Adoção';
    btnSalvar.textContent = 'Atualizar Pedido';
    btnCancelar.classList.remove('oculto');
};

window.excluirPedido = async function (id) {
    if (!confirm('Deseja realmente excluir este pedido?')) return;

    try {
        await fetch(`${API_URL}/pedidos/${id}`, { method: 'DELETE' });
        await carregarPedidos();
    } catch (erro) {
        console.error('Erro ao excluir pedido:', erro);
    }
};

function resetarFormulario() {
    form.reset();
    inputId.value = '';
    tituloForm.textContent = 'Novo Pedido de Adoção';
    btnSalvar.textContent = 'Registrar Pedido';
    btnCancelar.classList.add('oculto');
}

btnCancelar.addEventListener('click', resetarFormulario);

document.addEventListener('DOMContentLoaded', () => {
    carregarOpcoesSelect();
    carregarPedidos();
});