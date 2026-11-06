/*
 * Todo o texto do site. Exceção do cluster "ler": copy em pt-BR, preço em USD, só cartão.
 * Itens que o Figma marca como HIPÓTESE / A CONFIRMAR / PROPOSTO receberam valores fictícios com tom final.
 * Procure por "FICTÍCIO" para revisar antes de publicar.
 */

export const PRICE = 'US$ 57'; // FICTÍCIO — preço a confirmar pelo cliente
export const PRICE_CENTS = 'US$ 57.00';
export const PRICE_A11Y = '57 dólares americanos';
export const PRODUCT = 'Ler Bem — método de 30 dias';
export const PRODUCT_TITLE = 'Ler Bem — 30 dias para entender e lembrar o que você lê'; // FICTÍCIO — título proposto
export const BRAND = 'Ler Bem';
export const CONTACT = 'contato@lerbem.com'; // FICTÍCIO — e-mail de contato
export const REFUND_DAYS = 14; // FICTÍCIO — reembolso proposto
export const UPDATE_MONTHS = 12;
export const FAMILY = [
  { href: 'https://lerhoje.com', label: 'lerhoje.com' },
  { href: 'https://leramanha.net', label: 'leramanha.net' },
];

export const nav = {
  brand: BRAND,
  links: [
    { href: '#metodo', label: 'O método' },
    { href: '#pacote', label: 'O que vem' },
    { href: '#perguntas', label: 'Perguntas' },
  ],
  cta: `Comprar · ${PRICE}`,
  ctaShort: 'Comprar',
  skip: 'Pular para o conteúdo',
};

export const cta = `Quero o método — ${PRICE}`;

export const weeks = [
  {
    n: 1,
    word: 'perguntar',
    body: 'Antes de abrir o livro, escreva o que você quer descobrir. Toda leitura vira resposta.',
  },
  {
    n: 2,
    word: 'marcar',
    body: 'Sublinhar pouco, colchete na margem, uma nota curta. Marcar é conversar com o autor.',
  },
  { n: 3, word: 'fichar', body: 'Uma página, uma ideia. A ficha que você consegue explicar em voz alta.' },
  { n: 4, word: 'revisar', body: 'Dias 1, 3, 7, 14 e 30: cinco minutos para o texto não sumir.' },
];

export const hero = {
  title: ['Você leu.', 'Uma semana depois, ', 'sobrou '],
  underlined: 'quase nada',
  titleEnd: '.',
  body: 'Ler Bem é um método de 30 dias para entender na primeira leitura e lembrar depois: um exercício de 20 minutos por dia — perguntar, marcar, fichar, revisar.',
  bodyShort: 'Um método de 30 dias para entender na primeira leitura e lembrar depois. 20 minutos por dia.',
  meta: ['pagamento único · cartão', `${REFUND_DAYS} dias para pedir reembolso`],
  note: ['dia 1:', 'ler com', 'uma pergunta'],
};

/** Página de amostra: Machado de Assis, "Dom Casmurro" (1899), domínio público. */
export const samplePage = {
  head: 'Dom Casmurro · Capítulo I',
  before:
    'Uma noite destas, vindo da cidade para o Engenho Novo, encontrei no trem da Central um rapaz aqui do bairro, que eu conheço ',
  marked: 'de vista e de chapéu',
  after: '. Cumprimentou-me, sentou-se ao pé de mim, falou da lua e dos ministros, e acabou recitando-me versos. ',
  bracketed: 'A viagem era curta, e os versos pode ser que não fossem inteiramente maus.',
  note: ['"de chapéu": ele só conhece', 'a aparência do rapaz → ironia.'],
  foot: 'amostra anotada · texto em domínio público',
};

export const problem = {
  eyebrow: 'O problema',
  title: ['Ler mais rápido não resolve.', 'Ler com método resolve.'],
  body: 'A maioria de nós lê sem pergunta, marca demais (ou nada) e nunca revisa. Em uma semana o texto vira névoa — e a culpa não é sua: ninguém ensinou o que fazer depois da última página. Ler Bem troca velocidade por quatro gestos simples, um por semana.',
  note: 'ninguém ensinou isso',
};

export const method = {
  eyebrow: 'O método em 4 semanas',
  title: 'Quatro gestos. Vinte minutos por dia.',
};

export type PackItem = { title: string; sub: string; format: string };

export const pack = {
  eyebrow: 'O que vem no pacote',
  title: 'Tudo o que você precisa para os 30 dias.',
  items: [
    {
      title: 'Ebook "Ler Bem"',
      sub: '~140 páginas em 4 semanas: perguntar, marcar, fichar, revisar.',
      format: 'PDF + EPUB',
    },
    {
      title: 'Workbook de 30 dias',
      sub: 'Um exercício por dia (~20 min), com espaço para escrever.',
      format: 'PDF imprimível + preenchível',
    },
    {
      title: '12 modelos de anotação',
      sub: 'Ficha de leitura, mapa de argumento, página Cornell, "1 página = 1 ideia".',
      format: 'PDF',
    },
    {
      title: 'Baralho de revisão espaçada',
      sub: '60 cartões + calendário dia 1 · 3 · 7 · 14 · 30.',
      format: 'PDF para recortar',
    },
    { title: '6 áudios curtos', sub: 'Um por técnica, 5–8 min, para ouvir antes do exercício.', format: 'MP3' },
    { title: '2 vídeos curtos', sub: 'Uma página anotada do zero, em tempo real.', format: 'MP4 · /access' },
    {
      title: 'Kit de treino',
      sub: '12 textos em domínio público em pt-BR + guia "Ler para concurso e pós".',
      format: 'PDF',
    },
    { title: 'Atualizações', sub: `Novas versões e modelos por ${UPDATE_MONTHS} meses.`, format: 'E-mail + /access' },
  ] satisfies PackItem[],
  note: 'Conteúdo do pacote conforme a versão 1.0.', // FICTÍCIO — pacote ainda a confirmar com o autor
};

export const sample = {
  eyebrow: 'Amostra',
  title: 'Uma página anotada, do jeito do método.',
  steps: [
    {
      title: 'Sublinhe pouco.',
      body: 'Só o trecho que responde à sua pergunta do dia — aqui, "de vista e de chapéu".',
    },
    { title: 'Colchete na margem.', body: 'Marca um bloco para voltar depois, sem pintar a página.' },
    { title: 'Uma nota curta.', body: 'Em uma linha, o que você entendeu. É ela que você revisa no dia 3.' },
  ],
  source: 'Texto: Machado de Assis, "Dom Casmurro" (1899), domínio público.',
};

export const audience = {
  eyebrow: 'Para quem é',
  title: 'Para quem lê por obrigação — ou por vontade — e esquece.',
  yes: {
    title: 'É para você se…',
    items: [
      'estuda para concurso, pós ou certificação',
      'lê relatórios e livros técnicos no trabalho',
      'termina livros e não consegue explicá-los',
      'quer um método com tarefa diária, não teoria',
    ],
  },
  no: {
    title: 'Não é para você se…',
    items: [
      'quer ler 3× mais rápido (não ensinamos isso)',
      'procura resumo de livros prontos',
      'não tem 20 minutos por dia por 30 dias',
    ],
  },
};

// FICTÍCIO — autor a confirmar. Nome e bio são placeholders de tom final; sem números de alunos ou resultados.
export const author = {
  eyebrow: 'Quem escreveu',
  name: 'Helena Prado',
  role: 'Professora de interpretação de texto para concursos',
  bio: 'Helena dá aula de interpretação há mais de uma década e montou o Ler Bem com os exercícios que passa para os próprios alunos: a pergunta antes de abrir o texto, a margem com colchetes e a revisão marcada no calendário. Usa o método todo dia — inclusive para ler o que não gosta.',
  photo: 'retrato a lápis em breve',
};

export const pricing = {
  eyebrow: 'Preço',
  title: 'Um pagamento. O método inteiro.',
  tagLabel: 'Pagamento único · cartão',
  tagSub: `Ebook + workbook + bônus · reembolso em ${REFUND_DAYS} dias`,
  guarantee: `Garantia: ${REFUND_DAYS} dias para pedir reembolso, sem perguntas. Pagamento só com cartão via 2thx; o valor em reais aparece na sua fatura.`,
};

export const faq = {
  eyebrow: 'Perguntas',
  title: 'Perguntas frequentes',
  items: [
    {
      q: 'Vou pagar em dólar. Tem IOF?',
      a: 'Sim: compras em USD no cartão brasileiro têm IOF cobrado pelo seu banco. O valor final aparece na sua fatura em reais, com a alíquota vigente no dia da compra.',
    },
    {
      q: 'Em que formato chega?',
      a: 'Ebook em PDF e EPUB, workbook e modelos em PDF (imprimível e preenchível), áudios em MP3 e vídeos em MP4 — tudo na sua biblioteca.',
    },
    {
      q: 'Preciso de algum app?',
      a: 'Não. Um leitor de PDF, papel e um lápis bastam. O baralho de revisão é para imprimir e recortar.',
    },
    {
      q: 'E se não funcionar para mim?',
      a: `Escreva para ${CONTACT} em até ${REFUND_DAYS} dias da compra e devolvemos o valor inteiro, sem perguntas.`,
    },
    {
      q: 'Serve para concurso e pós?',
      a: 'Serve — foi pensado para quem lê material denso por obrigação. O kit de treino traz um guia específico para concurso e pós.',
    },
  ],
};

export const finalCta = { title: 'Comece pelo dia 1.', body: 'Uma pergunta, um lápis e 20 minutos.' };

export const footer = {
  family: 'Família ler:',
  legal: [
    { href: '/termos', label: 'Termos' },
    { href: '/privacidade', label: 'Privacidade (LGPD)' },
    { href: '/reembolso', label: `Reembolso (${REFUND_DAYS} dias)` },
  ],
  contact: `Contato: ${CONTACT}`,
  copyright: '© 2026 Ler Bem · preços em USD · cartão via 2thx',
};

export const stickyBar = { price: PRICE, sub: 'pagamento único', cta: 'Quero o método' };

export const checkout = {
  brand: 'Checkout seguro · 2thx',
  back: '← Voltar para o método',
  order: 'Pedido',
  body: 'Você paga na página segura do checkout (2thx · Stripe). Os dados do cartão não passam por este site, e o recibo chega no seu e-mail.',
  pay: `Pagar ${PRICE_CENTS}`,
  opening: 'Abrindo o checkout seguro…',
  terms: ['Ao pagar, você concorda com os ', 'termos', ' e a ', 'política de reembolso', '.'],
  note: `Só cartão. Compras em USD podem ter IOF cobrado pelo seu banco. Reembolso em ${REFUND_DAYS} dias.`,
  error: 'Sem conexão com o checkout. Nada foi cobrado — tente de novo em instantes.',
};

export const paymentFailed = {
  title: 'O pagamento não foi concluído. Nada foi cobrado.',
  retry: 'Tentar de novo',
  dismiss: 'Fechar',
};

export const thanks = {
  eyebrow: 'Pedido confirmado',
  title: ['Pronto. Seu dia 1', 'começa hoje', '.'],
  body: 'Enviamos o acesso para o seu e-mail. Pegue um lápis e comece pelo exercício do dia 1 (20 minutos).',
  order: (ref: string) => `Pedido ${ref}`,
  cta: 'Abrir minha biblioteca',
  note: 'pegue um lápis.',
  // Sem a referência devolvida pelo provedor não há como afirmar que houve pagamento (mesma regra do gta-vi).
  none: {
    eyebrow: 'Pedido não encontrado',
    title: 'Não achamos esse pedido.',
    body: 'Se você acabou de pagar, confira o recibo no seu e-mail — ou abra a biblioteca com o e-mail usado na compra.',
    cta: 'Voltar para o método',
  },
};

export type LibraryItem = { title: string; sub: string; format: string; action: 'baixar' | 'ouvir' | 'assistir' };

export const access = {
  eyebrow: 'Sua biblioteca',
  signIn: {
    title: 'Entre com o e-mail da compra.',
    label: 'E-mail',
    placeholder: 'voce@exemplo.com',
    submit: 'Enviar link de acesso',
    sending: 'Enviando…',
    error: 'Digite o e-mail usado na compra.',
    note: 'Enviamos um link que vale por 15 minutos. Não usamos senha.',
  },
  // Mensagem genérica após o envio: nunca revela se um e-mail comprou.
  sent: {
    title: 'Confira sua caixa de entrada.',
    body: (email: string) =>
      `Se ${email} tiver uma compra, o link de acesso já está a caminho. Abra neste aparelho para ver a biblioteca.`,
    demo: 'Abrir o link de demonstração',
    other: 'Usar outro e-mail',
  },
  expired: {
    title: 'Esse link expirou.',
    body: 'Os links de acesso valem por 15 minutos. Peça um novo — leva segundos e sua compra continua garantida.',
    cta: 'Enviar um novo link',
  },
  empty: {
    title: 'Seus arquivos estão a caminho.',
    body: 'O pagamento ainda está sendo confirmado pela 2thx. Isso costuma levar poucos minutos; avisaremos por e-mail.',
    refresh: 'Atualizar',
    checking: 'Verificando…',
    support: `Se passar de 1 hora, fale com ${CONTACT}.`,
  },
  library: {
    eyebrow: 'Sua biblioteca · atualizada em 31/10/2026', // FICTÍCIO — data da versão
    title: 'Bom te ver de novo.',
    next: 'próximo passo: dia 1 → workbook, p. 3',
    signedIn: (email: string) => `Entrou como ${email}`,
    signOut: 'Sair',
    preparing: 'preparando…',
    ready: 'pronto ✓',
    failed: 'falhou — tentar de novo',
    items: [
      { title: 'Ebook "Ler Bem"', sub: 'Comece aqui: semana 1, dia 1.', format: 'PDF · EPUB', action: 'baixar' },
      { title: 'Workbook de 30 dias', sub: 'Imprima ou preencha no computador.', format: 'PDF', action: 'baixar' },
      { title: '12 modelos de anotação', sub: 'Use a partir da semana 2.', format: 'PDF', action: 'baixar' },
      { title: 'Baralho de revisão', sub: 'Recorte no fim da semana 1.', format: 'PDF', action: 'baixar' },
      { title: '6 áudios curtos', sub: 'Ouça antes do exercício.', format: 'MP3', action: 'ouvir' },
      { title: '2 vídeos curtos', sub: 'Uma página anotada do zero.', format: 'MP4', action: 'assistir' },
      { title: 'Kit de treino', sub: 'Textos em domínio público.', format: 'PDF', action: 'baixar' },
    ] satisfies LibraryItem[],
    changelog: `Histórico — v1.0 (31/10/2026): primeira versão. Atualizações por ${UPDATE_MONTHS} meses sem custo; avisamos por e-mail.`, // FICTÍCIO
  },
};

export const notFound = {
  eyebrow: 'Erro 404',
  title: ['Essa página não', 'está no índice.'],
  body: 'Talvez o link tenha mudado. Volte para o começo ou abra sua biblioteca.',
  home: 'Voltar para o início',
  library: 'Minha biblioteca',
};

type LegalDoc = { eyebrow: string; title: string; updated: string; sections: { h: string; p: string }[] };

const UPDATED = 'Atualizado em 31 de outubro de 2026';

// FICTÍCIO — textos legais-modelo; revisão jurídica fica com o cliente.
export const legal: Record<string, LegalDoc> = {
  '/termos': {
    eyebrow: 'Termos',
    title: 'Termos de venda e uso',
    updated: UPDATED,
    sections: [
      {
        h: 'O que você está comprando',
        p: `${PRODUCT_TITLE} é um produto digital: ebook, workbook, modelos, baralho de revisão, áudios e vídeos, entregues na sua biblioteca online.`,
      },
      {
        h: 'Licença pessoal',
        p: 'A compra dá uma licença pessoal e intransferível. Você pode imprimir para uso próprio; não pode revender nem redistribuir o material.',
      },
      {
        h: 'Sem promessa de resultado',
        p: 'O método é educativo. Não prometemos aprovação em concurso, nota ou velocidade de leitura — o resultado depende da prática de cada pessoa.',
      },
      {
        h: 'Pagamento',
        p: 'Pagamentos processados pela 2thx em dólares americanos, só com cartão. Não recebemos nem guardamos o número do seu cartão. O IOF é cobrado pelo seu banco.',
      },
      { h: 'Contato', p: `Dúvidas sobre estes termos: ${CONTACT}.` },
    ],
  },
  '/privacidade': {
    eyebrow: 'Privacidade',
    title: 'Política de privacidade (LGPD)',
    updated: UPDATED,
    sections: [
      {
        h: 'O que coletamos',
        p: 'Seu nome e e-mail, para entregar o produto e enviar o recibo. Os dados do cartão ficam só com o processador de pagamento, a 2thx.',
      },
      {
        h: 'Sem cookies de terceiros',
        p: 'Medimos visitas com uma ferramenta de análise sem cookies. Não usamos pixel de anúncios.',
      },
      {
        h: 'E-mails',
        p: 'Enviamos links de acesso, o recibo e avisos de atualização. Nada de newsletter sem você pedir.',
      },
      {
        h: 'Seus direitos',
        p: `Pela LGPD, você pode pedir acesso, correção ou exclusão dos seus dados a qualquer momento: ${CONTACT}.`,
      },
    ],
  },
  '/reembolso': {
    eyebrow: 'Reembolso',
    title: `Reembolso em ${REFUND_DAYS} dias, sem perguntas`,
    updated: UPDATED,
    sections: [
      {
        h: 'Como funciona',
        p: `Se o método não for para você, escreva para ${CONTACT} em até ${REFUND_DAYS} dias da compra, com o e-mail usado no pagamento.`,
      },
      { h: 'Sem formulário', p: 'Não perguntamos o motivo. A confirmação chega em até dois dias úteis.' },
      {
        h: 'Volta para o cartão',
        p: 'O estorno vai para o mesmo cartão e pode levar de 5 a 10 dias úteis para aparecer, conforme o banco.',
      },
      { h: 'Acesso depois do reembolso', p: 'A biblioteca é encerrada quando o reembolso é processado.' },
    ],
  },
};
