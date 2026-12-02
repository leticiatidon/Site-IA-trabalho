// 1. Alternar entre Modo Claro e Modo Escuro
const btnTema = document.getElementById('btn-tema');
const body = document.body;

btnTema.addEventListener('click', () => {
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        btnTema.textContent = '☀️ Modo Claro';
    } else {
        btnTema.textContent = '🌙 Modo Escuro';
    }
});

// 2. Painel Interativo de Habilidades do Futuro
const textosHabilidades = {
    pensamento: "<strong>Pensamento Crítico:</strong> A IA gera respostas rápidas, mas cabe ao ser humano avaliar a veracidade, o contexto e a ética das informações produzidas.",
    adaptabilidade: "<strong>Adaptabilidade:</strong> As ferramentas mudam constantemente. Profissionais flexíveis que aprendem rápido se destacam em qualquer cenário tecnológico.",
    inteligencia: "<strong>Inteligência Emocional:</strong> Empatia, liderança, trabalho em equipe e negociação são competências humanas que algoritmos não conseguem replicar de verdade.",
    tecnologia: "<strong>Letramento Digital:</strong> Saber conversar com as IAs (criar bons prompts) e integrar ferramentas digitais ao trabalho multiplica a eficiência."
};

const botoesHab = document.querySelectorAll('.btn-hab');
const caixaResposta = document.getElementById('caixa-resposta');

botoesHab.forEach(botao => {
    botao.addEventListener('click', () => {
        // Remove a classe 'ativo' de todos os botões
        botoesHab.forEach(b => b.classList.remove('ativo'));
        
        // Adiciona 'ativo' apenas no botão clicado
        botao.classList.add('ativo');

        // Atualiza o texto explicativo
        const chave = botao.getAttribute('data-info');
        caixaResposta.innerHTML = textosHabilidades[chave];
    });
});
