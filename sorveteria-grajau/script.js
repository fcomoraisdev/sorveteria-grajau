const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("menu");

menuButton.addEventListener("click", function () {
    menu.classList.toggle("hidden");

    const menuAberto = !menu.classList.contains("hidden");
    menuButton.setAttribute("aria-expanded", menuAberto);
});

const sabores = [
    { nome: "Chocolate", preco: "R$ 5,00", descricao: "Cremoso e cheio de chocolate." },
    { nome: "Morango", preco: "R$ 5,00", descricao: "Leve, docinho e feito para quem gosta de fruta." },
    { nome: "Baunilha", preco: "R$ 4,50", descricao: "Um sabor simples e clássico." },
    { nome: "Flocos", preco: "R$ 5,50", descricao: "Baunilha com pedacinhos de chocolate." },
    { nome: "Açaí", preco: "R$ 6,00", descricao: "Uma opção bem gostosa e refrescante." },
    {nome: "Maracuja", preco: "R$8,00", descricao: "eu sou lindo"}

];

const listaSabores = document.getElementById("lista-sabores");

for (const sabor of sabores) {
    const cartao = document.createElement("article");
    cartao.className = "rounded-lg border border-pink-200 bg-white p-5 shadow-sm";

    const titulo = document.createElement("h3");
    titulo.className = "mb-2 text-xl font-bold text-pink-800";
    titulo.textContent = sabor.nome;

    const descricao = document.createElement("p");
    descricao.className = "mb-2 text-stone-600";
    descricao.textContent = sabor.descricao;

    const preco = document.createElement("p");
    preco.className = "font-bold text-pink-700";
    preco.textContent = sabor.preco;

    cartao.append(titulo, descricao, preco);
    listaSabores.append(cartao);
}

const formulario = document.getElementById("form-pedido");
const campoNome = document.getElementById("nome");
const campoSabor = document.getElementById("sabor");
const campoObservacao = document.getElementById("observacao");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = campoNome.value.trim();
    const saborEscolhido = campoSabor.value;
    const observacao = campoObservacao.value.trim();

    if (nome === "") {
        mensagem.textContent = "Erro de validação";
        mensagem.className = "font-medium text-red-600";
        campoNome.focus();
        return;
    }

    if (saborEscolhido === "") {
        mensagem.textContent = "Por favor, escolha um sabor.";
        mensagem.className = "font-medium text-red-600";
        campoSabor.focus();
        return;
    }

    mensagem.textContent = `Pedido recebido, ${nome}! Sabor: ${saborEscolhido}. ${observacao ? "Observação: " + observacao : ""}`;
    mensagem.className = "font-medium text-green-700";

    formulario.reset();
});
