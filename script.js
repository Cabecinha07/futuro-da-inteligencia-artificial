const perguntas = [
    {
        pergunta: "Dado o rápido avanço da IA, qual abordagem você considera mais ética para equilibrar inovação e direitos humanos?",
        alternativas: [
            "Implementar regulações internacionais rígidas, mesmo que desacelerem o progresso.",
            "Permitir inovação livre com autocontrole da indústria e forças de mercado.",
            "Combinar regulações flexíveis com comitês de ética multidisciplinares.",
            "Focar na educação pública para conscientizar e confiar na autorregulação social."
        ],
        resposta: null,
    },
    {
        pergunta: "Como os sistemas de IA deveriam lidar com vieses presentes nos dados de treinamento, especialmente quando impactam decisões sociais críticas?",
        alternativas: [
            "Desenvolver algoritmos para identificar e mitigar vieses automaticamente.",
            "Manter transparência total para revisão humana antes das decisões finais.",
            "Evitar o uso de IA em áreas sensíveis para preservar justiça e igualdade.",
            "Aprimorar continuamente com diversificação dos dados e equipes responsáveis."
        ],
        resposta: null,
    },
    {
        pergunta: "Considerando futuras IAs com autonomia avançada, qual o papel da responsabilidade legal caso suas ações causem danos?",
        alternativas: [
            "Responsabilizar os criadores pelos danos causados.",
            "Criar uma nova categoria jurídica para IAs como agentes autônomos.",
            "Exigir seguros obrigatórios para proteger vítimas de danos por IA.",
            "Lembrar que IAs são ferramentas, devendo a responsabilidade recair sobre usuários."
        ],
        resposta: null,
    },
    {
        pergunta: "Qual deveria ser o foco do uso da IA para garantir benefícios globais sem ampliar desigualdades econômicas ou tecnológicas?",
        alternativas: [
            "Investir em projetos para inclusão digital e acesso universal à tecnologia.",
            "Concentrar-se em inovação para premiar mercados competitivos e eficientes.",
            "Criar parcerias público-privadas para desenvolvimento regional equilibrado.",
            "Limitar o uso da IA em setores dominados por poucas empresas gigantes."
        ],
        resposta: null,
    },
    {
        pergunta: "Em decisões complexas envolvendo dilemas éticos (ex: vida e morte), como a IA deveria atuar?",
        alternativas: [
            "Seguir regras morais codificadas e claras estabelecidas por especialistas.",
            "Tomar decisões baseadas em aprendizado de máquina e contexto situacional.",
            "Consultar humanos para tomada de decisão final em situações críticas.",
            "Evitar tomar decisões autônomas nestes casos, atuando apenas como suporte."
        ],
        resposta: null,
    },
    {
        pergunta: "Como garantir que o avanço da IA respeite a diversidade cultural e valores locais?",
        alternativas: [
            "Customizar algoritmos para refletir diferentes contextos culturais.",
            "Definir padrões globais unificados para evitar discriminações locais.",
            "Manter o desenvolvimento de IA aberto e adaptativo conforme cada região.",
            "Priorizar valores humanos universais acima das especificidades culturais."
        ],
        resposta: null,
    },
    {
        pergunta: "Qual o papel da transparência na utilização de IA, tanto para usuários quanto para governos?",
        alternativas: [
            "Garantir explicabilidade total dos processos decisórios da IA para o público.",
            "Monitoramento governamental rigoroso com auditorias periódicas e públicas.",
            "Informar usuários apenas sobre aspectos essenciais para compreensão simples.",
            "Deixar o nível de transparência adaptado ao tipo de aplicação da IA."
        ],
        resposta: null,
    }
];

const perguntaEl = document.querySelector('.caixa-perguntas');
const alternativasEl = document.querySelector('.caixa-alternativas');
const resultadoEl = document.querySelector('.texto-resultado');

let perguntaAtual = 0;

function exibirPergunta() {
    const atual = perguntas[perguntaAtual];
    perguntaEl.textContent = atual.pergunta;
    alternativasEl.innerHTML = '';

    atual.alternativas.forEach((alt, i) => {
        const botao = document.createElement('button');
        botao.textContent = alt;
        botao.addEventListener('click', () => selecionarAlternativa(i));
        alternativasEl.appendChild(botao);
    });
    resultadoEl.textContent = '';
}

function selecionarAlternativa(index) {
    perguntas[perguntaAtual].resposta = index;
    perguntaAtual++;

    if (perguntaAtual < perguntas.length) {
        exibirPergunta();
    } else {
        mostrarResultado();
    }
}

function mostrarResultado() {
    perguntaEl.textContent = "Obrigado por participar!";
    alternativasEl.innerHTML = '';
    resultadoEl.textContent = "Suas respostas demonstram seu compromisso em moldar um futuro responsável e ético para a Inteligência Artificial.";
}

exibirPergunta();
