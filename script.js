function mostrarMensagem() {
    alert("Obrigado pelo interesse! Estamos preparando um guia completo sobre práticas sustentáveis para você.");
}

// Exemplo de efeito de rolagem suave (Smooth Scroll)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});