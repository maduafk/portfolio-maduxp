import { useRef, useMemo, useState, useLayoutEffect } from 'react';
import styles from './WordPad.module.css';
import { profile, experience, projects, techSummary, education, english, period } from '../../data/resume';

function buildInitialCvHtml(s) {
  const jobs = experience.map((job) => `
  <div class="${s.cvEntry}">
    <strong>${job.company}</strong>${job.note ? ` (${job.note})` : ''} <span class="${s.cvDate}">${period(job)}</span>
    <p class="${s.cvRole}">${job.role} · ${job.place}</p>
    <ul>${job.items.map((item) => `<li>${item}</li>`).join('')}</ul>
  </div>`).join('');

  const work = projects.map((p) => `
  <div class="${s.cvEntry}">
    <strong>${p.name}</strong>${p.note ? ` (${p.note})` : ''} <span class="${s.cvDate}">${p.link ?? ''}</span>
    <p>${p.text} <em>${p.stack}.</em></p>
  </div>`).join('');

  return `
<div class="${s.cvHeader}">
  <h1>${profile.name}</h1>
  <p>${profile.role} | ${profile.headline}</p>
  <p>${profile.city} · ${profile.phone} · ${profile.email}</p>
  <p>${profile.linkedin} · ${profile.github} · ${profile.site}</p>
</div>

<div class="${s.cvSection}">
  <h2>Resumo</h2>
  <p>${profile.summary}</p>
</div>

<div class="${s.cvSection}">
  <h2>Experiência Profissional</h2>${jobs}
</div>

<div class="${s.cvSection}">
  <h2>Competências Técnicas</h2>
  ${techSummary.map((t) => `<p><strong>${t.label}:</strong> ${t.items}</p>`).join('\n  ')}
</div>

<div class="${s.cvSection}">
  <h2>Projetos</h2>${work}
</div>

<div class="${s.cvSection}">
  <h2>Formação e Idiomas</h2>
  <div class="${s.cvEntry}">
    <strong>${education.degree}</strong> <span class="${s.cvDate}">${education.period}</span>
    <p>${education.school}</p>
  </div>
  <p><strong>Inglês:</strong> ${english.level.replace('Inglês ', '')} · ${english.school}</p>
</div>
`.trim();
}

export default function WordPad() {
  const initialHtml = useMemo(() => buildInitialCvHtml(styles), []);
  const editorRef = useRef(null);
  const didInitHtml = useRef(false);
  const [fontFamily, setFontFamily] = useState('Arial');
  const [fontSize, setFontSize] = useState('12');

  useLayoutEffect(() => {
    const el = editorRef.current;
    if (el && !didInitHtml.current) {
      el.innerHTML = initialHtml;
      didInitHtml.current = true;
    }
  }, [initialHtml]);

  const focusEditor = () => {
    editorRef.current?.focus();
  };

  const handleNew = () => {
    const el = editorRef.current;
    if (el) {
      el.innerHTML = '';
      didInitHtml.current = true;
    }
    focusEditor();
  };

  const handleSave = () => {
    const el = editorRef.current;
    if (!el) return;
    const blob = new Blob([el.innerText || ''], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'documento-wordpad.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const runFormat = (command) => {
    focusEditor();
    document.execCommand(command, false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.menuBar}>
        <span className={styles.menuItem}>Arquivo</span>
        <span className={styles.menuItem}>Editar</span>
        <span className={styles.menuItem}>Exibir</span>
        <span className={styles.menuItem}>Inserir</span>
        <span className={styles.menuItem}>Formato</span>
        <span className={styles.menuItem}>Ajuda</span>
      </div>
      <div className={styles.toolbar}>
        <span className={styles.toolIcon} onClick={handleNew} title="Novo">
          📄
        </span>
        <span className={styles.toolIcon}>📂</span>
        <span className={styles.toolIcon} onClick={handleSave} title="Salvar">
          💾
        </span>
        <span className={styles.toolIcon} onClick={handlePrint} title="Imprimir">
          🖨️
        </span>
        <span className={styles.toolSep} />
        <span className={styles.toolIcon}>↩</span>
        <select
          className={styles.fontSelect}
          value={fontFamily}
          onChange={(e) => setFontFamily(e.target.value)}
        >
          <option value="Arial">Arial</option>
          <option value="Times New Roman">Times New Roman</option>
        </select>
        <select
          className={styles.sizeSelect}
          value={fontSize}
          onChange={(e) => setFontSize(e.target.value)}
        >
          <option value="12">12</option>
          <option value="14">14</option>
          <option value="16">16</option>
        </select>
        <span className={styles.toolBtn} onClick={() => runFormat('bold')}>
          <strong>B</strong>
        </span>
        <span className={styles.toolBtn} onClick={() => runFormat('italic')}>
          <em>I</em>
        </span>
        <span className={styles.toolBtn} onClick={() => runFormat('underline')}>
          <u>S</u>
        </span>
      </div>
      <div
        ref={editorRef}
        className={styles.content}
        contentEditable
        suppressContentEditableWarning
        style={{ fontFamily, fontSize: `${fontSize}px` }}
      />
      <div className={styles.statusBar}>
        <span>Para obter Ajuda, pressione F1</span>
        <span>Página 1</span>
      </div>
    </div>
  );
}
