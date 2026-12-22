// Fonte única do currículo. WordPad, Meu Computador, Prompt de Comando e
// a versão de celular leem daqui; mudou o currículo, muda só este arquivo.

export const profile = {
  name: 'Maria Eduarda Silva Viana',
  shortName: 'Maria Eduarda',
  nick: 'Madu',
  role: 'Engenheira de Software',
  headline: 'Java, Angular e React',
  city: 'Goiânia - GO',
  phone: '(62) 99240-7797',
  phoneIntl: '+5562992407797',
  email: 'softwaremadu@gmail.com',
  site: 'maduviana.com.br',
  github: 'github.com/maduafk',
  linkedin: 'linkedin.com/in/madu-viana',
  summary:
    'Engenheira de Software formada em 2026, com quase 2 anos de estágio em desenvolvimento na OOBJ e na ' +
    'Avalara, no back-end com Java e no front-end com Angular, e passagem anterior por infraestrutura de TI. ' +
    'Trabalhei na manutenção e evolução de sistemas fiscais de grande volume: novas funcionalidades, correção ' +
    'de bugs, análise de incidentes, integrações e otimização de consultas SQL em Oracle e PostgreSQL. Nos ' +
    'projetos, uso também React, TypeScript, Node.js, Kotlin e ASP.NET Core. Disponibilidade imediata.',
};

export const experience = [
  {
    company: 'Avalara',
    role: 'Estagiária em Engenharia de Software',
    start: 'dez 2024',
    end: 'mai 2026',
    place: 'Remoto',
    items: [
      'Desenvolvi e mantive APIs REST e microsserviços em Java 8 e 17 com Spring Boot, em sistemas que processam milhões de documentos fiscais por dia.',
      'Criei interfaces web e melhorias de front-end com Angular e JavaScript.',
      'Investiguei e corrigi incidentes em produção, com análise de logs, reprodução em Docker e busca da causa raiz.',
      'Implementei integrações com serviços externos e mensageria com Kafka e RabbitMQ.',
      'Escrevi consultas em PostgreSQL, usei Redis em buscas rápidas e criei testes com JUnit.',
      'Usei IA generativa (Cursor e Claude) como apoio no desenvolvimento, revisando e testando o resultado.',
      'Participei de refinamentos e da documentação das entregas em squad ágil.',
    ],
    short: [
      'APIs REST e microsserviços em Java e Spring Boot',
      'Milhões de documentos fiscais por dia',
      'Telas e melhorias com Angular e JavaScript',
      'Incidentes em produção: logs, Docker e causa raiz',
      'Kafka, RabbitMQ, PostgreSQL, Redis e JUnit',
    ],
  },
  {
    company: 'OOBJ',
    note: 'adquirida pela Avalara',
    role: 'Estagiária em Engenharia de Software',
    start: 'jul 2024',
    end: 'dez 2024',
    place: 'Remoto',
    items: [
      'Desenvolvi e mantive sistemas de emissão fiscal (NF-e, NFC-e, CT-e e MDF-e) em Java, com APIs REST.',
      'Analisei falhas em produção, corrigi bugs e otimizei consultas SQL em Oracle e PostgreSQL.',
    ],
    short: [
      'Emissão fiscal: NF-e, NFC-e, CT-e e MDF-e',
      'Java e APIs REST',
      'Falhas em produção e SQL em Oracle e PostgreSQL',
    ],
  },
  {
    company: 'SIGEP',
    role: 'Estagiária em Infraestrutura de TI',
    start: 'jan 2024',
    end: 'jul 2024',
    place: 'Presencial',
    items: [
      'Prestei suporte a servidores e redes e monitorei a segurança do ambiente.',
      'Fiz backup e manutenção de bancos de dados.',
    ],
    short: ['Suporte a servidores e redes', 'Backup e manutenção de bancos', 'Monitoramento de segurança'],
  },
];

export const projects = [
  {
    name: 'Compensa',
    stack: 'Java 17, Spring Boot, RabbitMQ, Angular, PostgreSQL e Docker',
    text: 'Simulador de transferências entre cooperativas, com dois serviços que conversam por fila, painel web e testes automatizados.',
    link: 'github.com/maduafk/compensa',
  },
  {
    name: 'Portfólio interativo',
    stack: 'React, JavaScript e Vite',
    text: 'Site inspirado no Windows XP, com gerenciamento de janelas, Context API e custom hooks.',
    link: 'maduviana.com.br',
  },
  {
    name: 'API de Produtos e Usuários',
    stack: 'Node.js, TypeScript, Express e MySQL',
    text: 'Login com JWT, recuperação de senha por e-mail, validação e paginação.',
    link: 'github.com/maduafk/WebProgramming2',
  },
  {
    name: 'Ivalid',
    note: 'TCC, equipe de 4 pessoas',
    stack: 'ASP.NET Core, PostgreSQL e Flutter',
    text: 'Plataforma contra o desperdício de alimentos no varejo, com apps, painel da loja e 120 testes automatizados.',
  },
  {
    name: 'FacoolApp',
    stack: 'Kotlin, Jetpack Compose e Firebase',
    text: 'App Android de organização acadêmica que funciona offline e sincroniza na nuvem.',
    link: 'github.com/maduafk/FacoolApp',
  },
];

export const techSummary = [
  { label: 'Linguagens', items: 'Java (8 e 17), JavaScript, TypeScript, SQL, Kotlin' },
  { label: 'Back-end', items: 'Spring Boot, JPA/Hibernate, APIs REST, microsserviços, Kafka, RabbitMQ, Node.js, Express, ASP.NET Core' },
  { label: 'Front-end e mobile', items: 'Angular, React, HTML, CSS, Jetpack Compose' },
  { label: 'Bancos de dados', items: 'Oracle, PostgreSQL, MySQL, Redis, Firebase' },
  { label: 'Testes e ferramentas', items: 'JUnit, SonarQube, Git, Maven, Docker, Jira' },
  { label: 'Infraestrutura', items: 'suporte a servidores e redes, backup, monitoramento' },
];

export const education = {
  degree: 'Bacharelado em Engenharia de Software',
  school: 'Centro Universitário Alfredo Nasser (UNIFAN)',
  period: '2023 – 2026',
};

export const english = {
  level: 'Inglês intermediário-avançado (leitura técnica e comunicação)',
  school: 'Highway Idiomas, 2018 – 2020',
};

export const certifications = [
  'Java: fundamentos, java.io e JDBC',
  'Git: controle de versão',
  'Lógica de programação',
];

export const period = (job) => `${job.start} – ${job.end}`;
