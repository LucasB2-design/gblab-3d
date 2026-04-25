const form = document.getElementById("form-contato");
const btn = document.getElementById("btn-enviar");
const msg = document.querySelector(".msg-sucesso");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    // ativa loading
    btn.classList.add("loading");
    btn.textContent = "Enviando...";

    // simula envio rápido (UX melhor)
    setTimeout(() => {

        const texto = `Olá! 👋%0A%0ANome: ${nome}%0AEmail: ${email}%0AMensagem: ${mensagem}`;
        const numero = "5519997757759";
        const url = `https://wa.me/${numero}?text=${texto}`;

        window.open(url, "_blank");

        // remove loading
        btn.classList.remove("loading");
        btn.textContent = "Enviar";

        // mostra mensagem
        msg.classList.add("ativo");

        // limpa formulário
        form.reset();

        // some depois
        setTimeout(() => {
            msg.classList.remove("ativo");
        }, 4000);

    }, 1000);
});