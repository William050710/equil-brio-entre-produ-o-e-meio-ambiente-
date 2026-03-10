// Função de boas-vindas ao clicar no botão
function boasVindas() {
    alert("Bem-vindo ao meu projeto de Sustentabilidade! Vamos entender como produção e natureza podem viver em equilíbrio.");
}

// Efeito de mudar a cor de fundo dos cards quando o mouse passa por cima
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.backgroundColor = '#e8f4fd'; // Muda para um azul bem clarinho
    });

    card.addEventListener('mouseleave', () => {
        card.style.backgroundColor = 'white'; // Volta para o branco
    });
});

// Comentário para o William: 
// O 'querySelectorAll' seleciona todos os elementos que têm a classe .card
// O 'addEventListener' fica "ouvindo" se o mouse entrou ou saiu do elemento.