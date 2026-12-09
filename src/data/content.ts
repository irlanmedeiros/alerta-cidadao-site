/*
 * Textos e dados de exemplo do site. Tudo que é "dado" fica aqui para facilitar a troca.
 * ATENÇÃO: destinos, protocolos e horários são ilustrativos. As regras reais de roteamento
 * são configuradas pela administração da plataforma.
 */
import { img } from '../assets/img'

export type TagTone = 'tag-r' | 'tag-n' | 'tag-g' | 'tag-a'

/* Navegação principal (barra do topo e menu do celular): [âncora, rótulo] */
export const navLinks: [string, string][] = [
  ['#como-funciona', 'Como funciona'],
  ['#aplicativos', 'Aplicativos'],
  ['#ia', 'Inteligência artificial'],
  ['#protecao', 'Proteção à mulher'],
  ['#privacidade', 'Privacidade'],
  ['#duvidas', 'Dúvidas'],
]

/* Página da apresentação em slides (apresentacao/index.html), aberta pelo botão "Apresentação" */
export const PRESENTATION_URL = '/apresentacao/'

/* Hero: cada tipo de chamado vai a um órgão (foto troca junto) */
export const heroScenes: {
  tab: string
  type: string
  to: string
  place: string
  tag: [string, TagTone]
  photo: string
  alt: string
}[] = [
  {
    tab: 'Pessoa ferida',
    type: 'Pessoa ferida',
    to: 'SAMU',
    place: 'SAMU',
    tag: ['Emergência', 'tag-r'],
    photo: img.samu,
    alt: 'Ambulâncias do SAMU',
  },
  {
    tab: 'Incêndio',
    type: 'Incêndio',
    to: 'Corpo de Bombeiros',
    place: 'Bombeiros',
    tag: ['Emergência', 'tag-r'],
    photo: img.bombeiros,
    alt: 'Quartel do Corpo de Bombeiros',
  },
  {
    tab: 'Violência',
    type: 'Crime ou violência',
    to: 'Guarda Municipal',
    place: 'Guarda',
    tag: ['Chamado', 'tag-n'],
    photo: img.guarda,
    alt: 'Viatura da Guarda Municipal',
  },
  {
    tab: 'Lixo acumulado',
    type: 'Lixo acumulado',
    to: 'Prefeitura · Limpeza urbana',
    place: 'Prefeitura',
    tag: ['Chamado', 'tag-n'],
    photo: img.rio,
    alt: 'Rio urbano com lixo acumulado nas margens',
  },
]

export const HERO_SCENE_MS = 5000
export const FIRST_PROTOCOL = 4817

/* "Para onde vai o meu chamado?" */
const EMERGENCIA = 'Emergência: entra como urgente e nunca é bloqueada, mesmo anônima ou sem GPS.'
const REGRA = 'Encaminhado automaticamente pela regra do tipo de chamado.'
export const routerOptions: { key: string; label: string; emergency: boolean; to: string; note: string }[] = [
  { key: 'incendio', label: 'Incêndio', emergency: true, to: 'Corpo de Bombeiros', note: EMERGENCIA },
  { key: 'enchente', label: 'Enchente ou alagamento', emergency: false, to: 'Defesa Civil', note: REGRA },
  { key: 'ferido', label: 'Pessoa ferida', emergency: true, to: 'SAMU', note: EMERGENCIA },
  {
    key: 'crime',
    label: 'Crime ou violência',
    emergency: false,
    to: 'Polícia ou Guarda Municipal',
    note: REGRA,
  },
  {
    key: 'buraco',
    label: 'Buraco, poste apagado, árvore caída',
    emergency: false,
    to: 'Prefeitura · Obras',
    note: 'A IA de problemas urbanos reforça a triagem com uma sugestão.',
  },
  {
    key: 'lixo',
    label: 'Lixo acumulado',
    emergency: false,
    to: 'Prefeitura · Limpeza urbana',
    note: 'Você acompanha cada etapa, da coleta ao destino final.',
  },
  {
    key: 'outros',
    label: 'Outro problema',
    emergency: false,
    to: 'Triagem manual',
    note: 'Uma pessoa analisa. Com confiança alta, a IA pode sugerir o tipo e o órgão.',
  },
]
export const ROUTER_DEFAULT = 'enchente'

/* Como funciona: etapas + estado da tela "Meus protocolos" */
export const howSteps: {
  title: string
  text: string
  tag: [string, TagTone]
  sub: string
  on: number
  ring: string
}[] = [
  {
    title: 'Você registra',
    text: 'Tipo, descrição, foto ou vídeo da câmera do app ou da galeria, localização e, se quiser, um telefone para retorno. O protocolo sai na hora.',
    tag: ['Recebido', 'tag-n'],
    sub: 'Rua alagada, água na altura do joelho',
    on: 1,
    ring: '25%',
  },
  {
    title: 'O sistema avalia',
    text: 'O chamado recebe uma pontuação de confiança, alta, média ou baixa, que ajuda os órgãos a priorizar e a filtrar abusos.',
    tag: ['Alta confiança', 'tag-g'],
    sub: 'Mídia do app · GPS compatível · sem abuso',
    on: 2,
    ring: '50%',
  },
  {
    title: 'Vai ao órgão certo',
    text: 'O tipo define o destino. Se o órgão estiver inativo ou o tipo for "Outros", uma pessoa faz a triagem manual.',
    tag: ['Encaminhado', 'tag-a'],
    sub: 'Regra: Enchente → Defesa Civil',
    on: 3,
    ring: '75%',
  },
  {
    title: 'Você acompanha',
    text: 'Em Meus protocolos, cada etapa aparece com data e hora. As anotações internas das equipes não aparecem para o cidadão.',
    tag: ['Concluído', 'tag-g'],
    sub: 'Equipe atendeu no local',
    on: 5,
    ring: '100%',
  },
]
export const HOW_STEP_MS = 4200

export const howTimeline: [string, string][] = [
  ['Recebido', '14:02'],
  ['Confiança avaliada', '14:02'],
  ['Encaminhado à Defesa Civil', '14:03'],
  ['Equipe a caminho', '14:20'],
  ['Concluído', '16:45'],
]

/* Situações do dia a dia */
export const situations: { quote: string; answer: string; detail: string; href: string }[] = [
  {
    quote: 'Tem um buraco enorme na minha rua há meses e eu nem sei para quem reclamar.',
    answer: 'O chamado vai direto ao órgão certo, com foto e localização.',
    detail: 'A regra do tipo de ocorrência define o destino.',
    href: '#para-onde',
  },
  {
    quote: 'Não quero me identificar, mas preciso avisar.',
    answer: 'Você pode abrir chamados e emergências sem criar conta.',
    detail: 'Quem cria conta e valida os dados dá mais peso ao chamado.',
    href: '#duvidas',
  },
  {
    quote: 'Tem uma pessoa ferida aqui e meu GPS não pega.',
    answer: 'A emergência é enviada mesmo assim, e entra como urgente.',
    detail: 'Por regra, emergência nunca é bloqueada automaticamente.',
    href: '#app-cidadao',
  },
  {
    quote: 'Eu denunciei o lixo, mas será que alguém recolheu?',
    answer: 'Você acompanha cada etapa: coletado, em transporte, recebido, triado e destino final.',
    detail: 'Os agentes registram cada passo com GPS e foto.',
    href: '#lixo',
  },
  {
    quote: 'A gente recebe trote e foto repetida o tempo todo.',
    answer: 'Cada chamado ganha uma pontuação de confiança, e repetições são identificadas.',
    detail: 'Os órgãos priorizam melhor e podem marcar chamados falsos ou abusivos.',
    href: '#confianca',
  },
  {
    quote: 'Eu tenho medida protetiva e tenho medo de não conseguir pedir ajuda.',
    answer: 'Um botão de socorro avisa a guarda e até cinco pessoas de confiança.',
    detail: 'Funciona mesmo sem GPS.',
    href: '#protecao',
  },
]

/* Perguntas frequentes */
export const faqs: [string, string][] = [
  [
    'Preciso criar conta para usar?',
    'Não. Você pode abrir chamados e emergências sem cadastro. Com conta, você acompanha tudo em Meus protocolos e pode validar e-mail, telefone e documento para dar mais confiança aos seus chamados.',
  ],
  [
    'E se eu estiver sem GPS numa emergência?',
    'A emergência é enviada mesmo assim. Por regra, emergência nunca é bloqueada automaticamente, nem quando é anônima nem quando não há localização.',
  ],
  [
    'Como acompanho o meu chamado?',
    'Todo chamado gera um protocolo no formato CHM-ANO-NÚMERO. No app, em Meus protocolos, você vê o status e o histórico de cada etapa, com data e hora.',
  ],
  [
    'Quem vê o que eu envio?',
    'O órgão responsável pelo chamado e a administração da plataforma. Cada órgão vê só os chamados que são dele. Fotos e vídeos ficam em armazenamento privado e nunca têm endereço público.',
  ],
  [
    'A inteligência artificial decide alguma coisa sobre mim?',
    'Não contra você. Alertas de rosto, placa e incêndio vão sempre para um operador, que confirma ou descarta. A única ação automática é reclassificar um chamado "Outros" para o tipo certo, quando a confiança é alta.',
  ],
  [
    'Minhas fotos e vídeos vão para empresas de IA?',
    'Não. A análise por IA roda em máquinas da própria operação. Nenhuma foto ou vídeo é enviado a serviços de IA de terceiros.',
  ],
  [
    'O que é a pontuação de confiança?',
    'Uma nota automática, alta, média ou baixa, que considera a validação da conta, a origem da mídia, o GPS e sinais de abuso. Ela ajuda a priorizar, mas não impede o atendimento.',
  ],
  [
    'O que acontece se alguém enviar informação falsa?',
    'Antes de enviar, todo cidadão aceita um aviso legal sobre informações falsas. Os órgãos podem marcar um chamado como falso ou abusivo, e o sistema identifica repetições do mesmo arquivo, do mesmo usuário ou do mesmo aparelho.',
  ],
  [
    'Como funciona a proteção para mulheres com medida protetiva?',
    'A medida é cadastrada pela administração para uma cidadã com conta. Ela ganha um botão de socorro, acionado ao segurar por 1,2 segundo, e pode compartilhar a posição com a guarda e com até cinco contatos de confiança.',
  ],
  [
    'Como excluo minha conta?',
    'No app, em Minha conta, use Excluir conta e confirme com a senha. Também existe uma página pública de exclusão na web. Seus dados de cadastro e o documento são apagados, e seus chamados deixam de ter vínculo com você.',
  ],
]

/* Formato de protocolo: CHM-ANO-NÚMERO */
export const PROTOCOL_RE = /^CHM-\d{4}-\d{1,6}$/
export const formatProtocol = (n: number, year = 2026) => `CHM-${year}-${String(n).padStart(6, '0')}`
