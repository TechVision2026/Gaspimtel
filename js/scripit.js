const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("contactForm");

    formulario.addEventListener("submit", function (event) {

        event.preventDefault();

        // Recolher os dados
        const nome = document.getElementById("nome").value.trim();
        const telefone = document.getElementById("telefone").value.trim();
        const email = document.getElementById("email").value.trim();
        const assunto = document.getElementById("assunto").value;
        const mensagem = document.getElementById("mensagem").value.trim();

        // Verificar os campos
        if (!nome || !telefone || !email || !assunto || !mensagem) {
            alert("Por favor, preencha todos os campos.");
            return;
        }

        // Criar mensagem para WhatsApp
        const texto = `
Olá, GASPIMTEL!

Gostaria de entrar em contacto com a vossa empresa.

DADOS DO CLIENTE:

Nome: ${nome}

Telefone: ${telefone}

E-mail: ${email}

Assunto: ${assunto}

MENSAGEM:
${mensagem}

Aguardo uma resposta. Obrigado!
        `;

        // Número oficial da empresa
        const numero = "244957535645";

        // Criar link do WhatsApp
        const url = "https://wa.me/" + numero +
                    "?text=" + encodeURIComponent(texto);

        // Abrir WhatsApp
        window.open(url, "_blank");

    });

});


