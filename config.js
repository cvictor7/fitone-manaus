/* ====== CONFIGURAÇÃO DO CLIENTE (troque aqui) ======
   Este arquivo vale para o site inteiro (início e planos).
   Edite no GitHub (lápis), salve com "Commit changes" e o Cloudflare publica sozinho. */
const CONFIG = {
  whatsapp: "5592984163597",            // número com DDI+DDD, só dígitos
  instagram: "https://www.instagram.com/fit1_manaus/",   // vazio = esconde o botão
  fotos: [],                             // ex.: ["assets/fotos/salao.jpg","assets/fotos/cross.jpg", ...] até 5

  // Medição de visitas e cliques (Umami, sem cookies). Vazio = não mede nada.
  // Depois de criar o site no Umami, cole aqui o "Website ID" (um código tipo 1a2b3c4d-....).
  umamiId: "",
  umamiScript: "https://cloud.umami.is/script.js",
  dominio: "fitonemanaus.com.br",        // só conta visitas vindas deste domínio (ignora prévias e testes)

  // Avisos: faixas no topo do site. Cada aviso some sozinho depois da data "ate" (formato AAAA-MM-DD, vale até o fim desse dia).
  // "de" é opcional (só aparece a partir dessa data). "cor" é opcional: "rosa" ou "amarelo" (sem cor = verde).
  // O aviso aparece num cartão no canto da tela: abre sozinho, fecha no X e fica um botão "Aviso" pra reabrir.
  // Texto corrido: texto:"...". Lista por dia: itens:[["23/12","Quarta","o que acontece"], ...] e rodape:"frase final" (opcional).
  // Lista vazia = nada aparece. Para mais de um aviso, separe por vírgula.
  // Exemplo: {titulo:"Aulão Setembro Amarelo", texto:"Sábado, 20/09, às 7h15.", cor:"amarelo", de:"2026-09-15", ate:"2026-09-20"}
  avisos: [
    {titulo: "Horário de fim de ano", de: "2026-12-28", ate: "2027-01-03",
      itens: [
        ["31/12", "Quinta", "Das 6h às 14h. Treino Híbrido às 7h15 e 10h."],
        ["01/01", "Sexta", "Academia fechada. Feriado da Confraternização Universal."],
        ["02/01 e 03/01", "Sáb e Dom", "Funcionamento em horário normal."]
      ],
      rodape: "Boas Festas!"}
  ],

  // Black Friday: o anúncio com as ofertas (início e página Planos) aparece de "de" até "ate" (inclusive).
  // Para encerrar antes ou prorrogar, mude só a data "ate". Para apagar de vez, deixe blackFriday: null.
  blackFriday: {de: "2026-10-29", ate: "2026-11-30"},

  // Feriados e dias com horário diferente. Preencha uma linha por dia; depois do dia, não faz mais nada.
  // Nesse dia o "Aberto agora" e a tabela de horários usam o horário especial, e um aviso aparece sozinho
  // nos 5 dias anteriores (mude com "avisoDe"). Para dia fechado, troque abre/fecha por null.
  // "motivo" é o porquê, em poucas palavras, que aparece no aviso. Exemplo: {data:"2026-11-02", nome:"Finados", motivo:"feriado de Finados", abre:6, fecha:12}
  excecoes: [
    {data: "2026-11-02", nome: "Finados", motivo: "feriado de Finados", abre: null, fecha: null},
    {data: "2026-11-20", titulo: "Feriado", nome: "Consciência Negra", motivo: "feriado de Consciência Negra", abre: 6, fecha: 18, aulas: "Aulas de Cross às 6h30, 7h30, 16h e 17h."},
    {data: "2026-12-08", titulo: "Feriado", nome: "Nossa Senhora da Conceição", motivo: "feriado de Nossa Senhora da Conceição, padroeira do Amazonas", abre: 6, fecha: 18, aulas: "Treino Híbrido às 6h30, 7h30, 16h e 17h."},
    {data: "2026-12-24", titulo: "Véspera de Natal", nome: "Véspera de Natal", motivo: "véspera de Natal", abre: 6, fecha: 14, aulas: "Aulão de Natal, Treino Híbrido às 7h15.", avisoDe: "2099-01-01"},
    {data: "2026-12-25", titulo: "Natal", nome: "Natal", motivo: "Natal", abre: null, fecha: null, avisoDe: "2099-01-01"},
    {data: "2026-12-31", titulo: "Réveillon", nome: "Réveillon", motivo: "véspera de Ano Novo", abre: 6, fecha: 14, aulas: "Treino Híbrido às 7h15 e 10h.", avisoDe: "2099-01-01"},
    {data: "2027-01-01", titulo: "Ano Novo", nome: "Confraternização Universal", motivo: "feriado da Confraternização Universal", abre: null, fecha: null, avisoDe: "2099-01-01"}
  ],

  // Grade de aulas: chave = dia da semana (0 domingo ... 6 sábado), valor = lista de [horário, aula]
  // ATENÇÃO: a tabela da grade também existe escrita direto no index.html (é o que o Google e as IAs leem).
  // Se mudar a grade aqui, peça pro Claude gerar a tabela do index.html de novo, senão ela fica desatualizada pros robôs.
  grade: {
    1: [["05:30","Cross"],["06:30","Cross"],["07:00","Spinning"],["07:30","Cross"],["08:30","Cross"],["16:00","Cross"],["17:00","Cross"],["18:00","Cross"],["19:00","Cross"],["20:00","Cross"]],
    2: [["05:30","Cross"],["06:30","Hybrid"],["07:30","Hybrid"],["08:30","Cross"],["16:00","Cross"],["17:00","Kids/Hybrid"],["18:00","Kids/Hybrid"],["19:00","Spinning/Cross"]],
    3: [["05:30","Cross"],["06:30","Cross"],["07:00","Spinning"],["07:30","Cross"],["08:30","Cross"],["16:00","Cross"],["17:00","Cross"],["18:00","Cross"],["19:00","Cross"],["20:00","Cross"]],
    4: [["05:30","Hybrid"],["06:30","Hybrid"],["07:30","Hybrid"],["08:30","Hybrid"],["16:00","Hybrid"],["17:00","Kids/Hybrid"],["18:00","Kids/Hybrid"],["19:00","Spinning/Hybrid"]],
    5: [["05:30","Cross"],["06:30","Cross"],["07:30","Cross"],["08:30","Cross"],["16:00","Cross"],["17:00","Cross"],["18:00","Cross"],["19:00","Cross"]],
    6: [["07:15","Aulão"]],
    0: [["07:15","Hybrid"]]
  },
  horarios: {0:[7,11],1:[5,22],2:[5,22],3:[5,22],4:[5,22],5:[5,22],6:[6,14]}
};
/* =================================================== */


// Plano sugerido no "Qual plano combina com você?" (planos.html). Se mudar preço no planos.html, mude aqui também.
CONFIG.quiz = {
  hy: { nome: "Só Híbrido", inclui: "Treino Híbrido (força, resistência e condicionamento) com acompanhamento dos coaches. Aulas na terça, na quinta e no domingo.",
    per: { mensal: ["R$ 220 por mês", "3 aulas por semana, validade de 30 dias"], trimestral: ["3x R$ 200", "total R$ 600"], pass4: ["R$ 100 por mês", "Híbrido Pass 4: 4 acessos no mês para distribuir entre terça, quinta e domingo. Não acumulam para o mês seguinte"] } },
  musc: { nome: "Musculação", inclui: "Musculação até 7x por semana, com ficha individual e acompanhamento do professor.",
    per: { mensal: ["R$ 170 por mês", ""], trimestral: ["3x R$ 145", "total R$ 435"], semestral: ["6x R$ 135", "total R$ 810"] } },
  mh: { nome: "Musculação + Híbrido", inclui: "Musculação até 7x por semana e treino Híbrido até 3x por semana.",
    per: { mensal: ["R$ 240 por mês", ""], trimestral: ["3x R$ 220", "total R$ 660"], semestral: ["6x R$ 200", "total R$ 1.200"] } },
  hc: { nome: "Híbrido + Cross", inclui: "Treino Híbrido até 3x por semana e Cross até 5x por semana.",
    per: { mensal: ["R$ 270 por mês", ""], trimestral: ["3x R$ 250", "total R$ 750"], semestral: ["6x R$ 230", "total R$ 1.380"] } },
  gold: { nome: "Gold", inclui: "Todas as modalidades: Musculação, Híbrido e Cross. Inclui 5 convites por mês.",
    per: { mensal: ["R$ 320 por mês", ""], trimestral: ["3x R$ 290", "total R$ 870"], semestral: ["6x R$ 250", "total R$ 1.500"], anual: ["12x R$ 220", "total R$ 2.640"] } }
};
