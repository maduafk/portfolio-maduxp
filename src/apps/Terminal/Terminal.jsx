import { useState, useRef, useEffect } from 'react';
import styles from './Terminal.module.css';
import { profile, experience, projects, education, period } from '../../data/resume';
import { skillCategories } from '../../data/skills';

function boxed(title, rows) {
  const width = Math.max(title.length, ...rows.map((r) => r.length)) + 4;
  const line = (text) => `║  ${text.padEnd(width - 2)}║`;
  return [
    '',
    `╔${'═'.repeat(width)}╗`,
    line(title),
    `╠${'═'.repeat(width)}╣`,
    ...rows.map(line),
    `╚${'═'.repeat(width)}╝`,
  ].join('\n');
}

function bar(level) {
  const filled = Math.round(level / 10);
  return '█'.repeat(filled) + '░'.repeat(10 - filled);
}

function projectDetails(n) {
  const p = projects[n - 1];
  const title = `[Projeto ${n}] ${p.name}${p.note ? ` (${p.note})` : ''}`;
  return [
    '',
    title,
    '━'.repeat(title.length),
    `Stack:     ${p.stack}`,
    `Descrição: ${p.text}`,
    p.link ? `Link:      ${p.link}` : null,
  ].filter(Boolean).join('\n');
}

const COMMANDS = {
  help: () => `
Comandos disponíveis:
  help        - Mostra esta lista de comandos
  about       - Informações sobre mim
  skills      - Minhas habilidades técnicas
  projects    - Lista de projetos
  contact     - Informações de contato
  social      - Links para redes sociais
  exp         - Experiência profissional
  cls         - Limpa a tela
  date        - Data e hora atuais
  echo [msg]  - Repete a mensagem
  ver         - Versão do sistema`,

  about: () => boxed('SOBRE MIM', [
    `Nome:      ${profile.name}`,
    'Nick:      madugamer0412',
    `Cargo:     ${profile.role}`,
    `Foco:      ${profile.headline}`,
    `Local:     ${profile.city}, Brasil`,
    `Formação:  Eng. de Software (${education.period})`,
    'Faculdade: UNIFAN',
    'Idiomas:   PT (nativo), EN (int-avanç.)',
  ]),

  skills: () => [
    '',
    '[HABILIDADES TÉCNICAS]',
    '━━━━━━━━━━━━━━━━━━━━━━',
    ...skillCategories.flatMap((cat) => [
      `${cat.category}:`,
      ...cat.skills.map((sk) => `  ${sk.name.padEnd(22)}${bar(sk.level)} ${sk.level}%`),
    ]),
  ].join('\n'),

  projects: () => [
    '',
    '[PROJETOS]',
    '━━━━━━━━━━',
    ...projects.flatMap((p, i) => [`${i + 1}. ${p.name}`, `   ${p.stack}`]),
    '',
    'Use "start [número]" para mais detalhes.',
  ].join('\n'),

  contact: () => `
[CONTATO]
━━━━━━━━
Email:    softwaremadu@gmail.com
Celular:  (62) 99240-7797
Site:     maduviana.com.br
GitHub:   github.com/maduafk
LinkedIn: linkedin.com/in/madu-viana

Fique à vontade para entrar em contato! :)`,

  social: () => `
[REDES SOCIAIS]
━━━━━━━━━━━━━━
GitHub:   https://github.com/maduafk
LinkedIn: https://www.linkedin.com/in/madu-viana/`,

  exp: () => [
    '',
    '[EXPERIÊNCIA PROFISSIONAL]',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━',
    ...experience.flatMap((job) => [
      '',
      `> ${job.company}${job.note ? ` (${job.note})` : ''} | ${job.place} (${period(job)})`,
      `  ${job.role}`,
      ...job.short.map((item) => `  • ${item}`),
    ]),
  ].join('\n'),

  date: () => `Data: ${new Date().toLocaleDateString('pt-BR')} | Hora: ${new Date().toLocaleTimeString('pt-BR')}`,

  ver: () => `
MaduOS [Versão XP.2026]
(c) 2026 Maria Eduarda Silva Viana. Todos os direitos reservados.`,
};

export default function Terminal() {
  const [history, setHistory] = useState([
    'MaduOS [Versão XP.2026]',
    '(C) 2026 Maria Eduarda Silva Viana.',
    '',
    'Bem-vindo ao meu portfolio! Digite "help" para ver os comandos.',
    '',
  ]);
  const [input, setInput] = useState('');
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const processCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    const parts = trimmed.split(' ');
    const command = parts[0];
    const args = parts.slice(1).join(' ');

    if (command === 'cls') {
      setHistory([]);
      return;
    }

    if (command === 'echo') {
      setHistory(prev => [...prev, `C:\\>${cmd}`, args || '', '']);
      return;
    }

    if (command === 'start') {
      const arg = parts.slice(1).find(Boolean);
      if (arg === undefined) {
        setHistory(prev => [...prev, `C:\\>${cmd}`, 'Uso: start [número do projeto]', '']);
        return;
      }
      const n = parseInt(arg, 10);
      if (Number.isNaN(n) || n < 1 || n > projects.length) {
        setHistory(prev => [
          ...prev,
          `C:\\>${cmd}`,
          `Número inválido. Use um projeto de 1 a ${projects.length}.`,
          '',
        ]);
        return;
      }
      setHistory(prev => [...prev, `C:\\>${cmd}`, projectDetails(n), '']);
      return;
    }

    if (COMMANDS[command]) {
      const output = COMMANDS[command](args);
      setHistory(prev => [...prev, `C:\\>${cmd}`, output, '']);
    } else if (command === '') {
      setHistory(prev => [...prev, 'C:\\>', '']);
    } else {
      setHistory(prev => [
        ...prev,
        `C:\\>${cmd}`,
        `'${command}' não é reconhecido como um comando interno.`,
        'Digite "help" para ver os comandos disponíveis.',
        '',
      ]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      processCommand(input);
      setCommandHistory(prev => [input, ...prev]);
      setHistoryIndex(-1);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      } else {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  return (
    <div className={styles.container} onClick={() => inputRef.current?.focus()}>
      <div className={styles.output}>
        {history.map((line, i) => (
          <div key={i} className={styles.line}>{line}</div>
        ))}
        <div className={styles.inputLine}>
          <span className={styles.prompt}>C:\&gt;</span>
          <input
            ref={inputRef}
            className={styles.input}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            spellCheck={false}
          />
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
