import { useEffect, useRef, useState } from 'react';
import styles from './RetroPhone.module.css';
import PixelIcon from './PixelIcon';
import { beep } from './beep';
import { useClock } from './useClock';
import { usePhone, usePhoneKeys, openLink } from './keys';
import { about, experience, projects, contacts } from './content';
import { skillCategories } from '../../data/skills';

/* ---------- moldura do visor: sinal, título, bateria e rótulos das teclas ---------- */

function Signal() {
  return (
    <span className={styles.signal} aria-hidden="true">
      <i /><i /><i /><i />
    </span>
  );
}

function Battery() {
  return (
    <span className={styles.battery} aria-hidden="true">
      <i /><i /><i />
    </span>
  );
}

export function Frame({ title, left, center, right, children }) {
  const { press } = usePhone();
  return (
    <>
      <div className={styles.status}>
        <Signal />
        <span className={styles.statusTitle}>{title}</span>
        <Battery />
      </div>
      <div className={styles.content}>{children}</div>
      <div className={styles.softbar}>
        <span onClick={() => left && press('softL')}>{left}</span>
        <span onClick={() => center && press('ok')}>{center}</span>
        <span onClick={() => right && press('softR')}>{right}</span>
      </div>
    </>
  );
}

/* ---------- lista com destaque, como os menus antigos ---------- */

export function ListScreen({
  title,
  items,
  initialIndex = 0,
  onIndexChange,
  onSelect,
  onKey,
  left = 'Abrir',
  right = 'Voltar',
}) {
  const [index, setIndex] = useState(initialIndex);
  const listRef = useRef(null);

  const move = (next) => {
    setIndex(next);
    onIndexChange?.(next);
  };

  useEffect(() => {
    const box = listRef.current;
    const el = box?.children[index];
    if (!el) return;
    if (el.offsetTop < box.scrollTop) {
      box.scrollTop = el.offsetTop;
    } else if (el.offsetTop + el.offsetHeight > box.scrollTop + box.clientHeight) {
      box.scrollTop = el.offsetTop + el.offsetHeight - box.clientHeight;
    }
  }, [index]);

  usePhoneKeys((key) => {
    if (onKey?.(key, items[index])) return true;
    if (key === 'up') { move((index - 1 + items.length) % items.length); return true; }
    if (key === 'down') { move((index + 1) % items.length); return true; }
    if (key === 'ok' || key === 'softL' || key === 'right') { onSelect(items[index], index); return true; }
    const n = Number(key);
    if (n >= 1 && n <= items.length) {
      move(n - 1);
      onSelect(items[n - 1], n - 1);
      return true;
    }
    return false;
  });

  return (
    <Frame title={title} left={left} right={right}>
      <ul className={styles.list} ref={listRef}>
        {items.map((item, i) => (
          <li
            key={item.id ?? item.label}
            className={`${styles.item} ${i === index ? styles.itemActive : ''}`}
            onClick={() => { move(i); onSelect(item, i); }}
          >
            <span className={styles.itemNum}>{i + 1}</span>
            {item.icon && <PixelIcon name={item.icon} />}
            <span className={styles.itemText}>
              {item.label}
              {item.hint && i === index && <small className={styles.hint}>{item.hint}</small>}
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

/* ---------- texto que rola com as setas ---------- */

export function ScrollScreen({ title, left, onSoftL, right = 'Voltar', children }) {
  const ref = useRef(null);

  usePhoneKeys((key) => {
    const box = ref.current;
    if (!box) return false;
    if (key === 'up' || key === '2') { box.scrollBy({ top: -48, behavior: 'smooth' }); return true; }
    if (key === 'down' || key === '8') { box.scrollBy({ top: 48, behavior: 'smooth' }); return true; }
    if ((key === 'softL' || key === 'ok') && onSoftL) { onSoftL(); return true; }
    return false;
  });

  return (
    <Frame title={title} left={left} right={right}>
      <div className={styles.scroll} ref={ref}>{children}</div>
    </Frame>
  );
}

/* ---------- telas ---------- */

export function BootScreen({ onDone, soundOn }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2000);
    return () => clearTimeout(t);
  }, [onDone]);

  usePhoneKeys(() => {
    onDone();
    return true;
  });

  useEffect(() => {
    if (!soundOn) return undefined;
    // Jingle de 3 notas ao ligar.
    const timers = [523, 784, 1047].map((f, i) => setTimeout(() => beep(f, 110), 250 + i * 150));
    return () => timers.forEach(clearTimeout);
  }, [soundOn]);

  return (
    <div className={styles.boot}>
      <div className={`${styles.inkDrawing} ${styles.bootLogo}`} role="img" aria-label="Madu" />
      <div className={`${styles.inkDrawing} ${styles.bootSub}`} role="img" aria-label="Hello, World!" />
      <div className={styles.bootDots} aria-hidden="true"><i /><i /><i /></div>
    </div>
  );
}

export function HomeScreen({ onMenu, onContact, onShortcut, menuSize }) {
  const now = useClock();
  const time = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const date = now.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' });

  usePhoneKeys((key) => {
    if (key === 'softL' || key === 'ok') { onMenu(); return true; }
    if (key === 'softR' || key === 'call') { onContact(); return true; }
    const n = Number(key);
    if (n >= 1 && n <= menuSize) { onShortcut(n - 1); return true; }
    return false;
  });

  return (
    <Frame title="MADU NET" left="Menu" right="Contato">
      <div className={styles.home}>
        <div className={styles.clock}>{time}</div>
        <div className={styles.date}>{date}</div>
        <div className={styles.homeName}>Maria Eduarda</div>
        <div className={styles.homeRole}>eng. de software</div>
      </div>
    </Frame>
  );
}

export function WelcomeScreen({ onMenu }) {
  return (
    <ScrollScreen title="1 mensagem nova" left="Menu" onSoftL={onMenu} right="Início">
      <div className={styles.msgFrom}>
        <PixelIcon name="envelope" />
        <span>De: Madu</span>
      </div>
      <p className={styles.para}>Oi! Que bom que você abriu.</p>
      <p className={styles.para}>
        Aqui dentro tem meu currículo, meus projetos e uma cobrinha pra passar o tempo.
      </p>
      <p className={styles.para}>Aperta Menu pra começar. A tecla * troca a capinha.</p>
      <p className={`${styles.para} ${styles.muted}`}>
        Pra fechar o celular, aperta a tecla vermelha na tela inicial.
      </p>
    </ScrollScreen>
  );
}

export function AboutScreen() {
  return (
    <ScrollScreen title="Sobre mim">
      <div className={styles.profile}>
        <img src="/assets/user-photo.png" alt="" className={styles.avatar} draggable={false} />
        <div>
          <div className={styles.big}>{about.name}</div>
          <div>{about.role}</div>
          <div className={styles.muted}>{about.city}</div>
        </div>
      </div>
      <p className={styles.para}>{about.bio}</p>
      <div className={styles.label}>Formação</div>
      <p className={styles.para}>{about.education}</p>
      <div className={styles.label}>Idiomas</div>
      <p className={styles.para}>{about.languages}</p>
      <div className={styles.label}>Certificações</div>
      <ul className={styles.bullets}>
        {about.certifications.map((c) => <li key={c}>{c}</li>)}
      </ul>
    </ScrollScreen>
  );
}

export function ExperienceScreen() {
  return (
    <ScrollScreen title="Experiência">
      {experience.map((job) => (
        <section key={job.company} className={styles.block}>
          <div className={styles.label}>{job.company}</div>
          <div>{job.role}</div>
          <div className={styles.muted}>{job.period} · {job.place}</div>
          <ul className={styles.bullets}>
            {job.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      ))}
    </ScrollScreen>
  );
}

function Bar({ level }) {
  const filled = Math.round(level / 10);
  return (
    <span className={styles.bar} aria-label={`${level}%`}>
      {Array.from({ length: 10 }, (_, i) => <i key={i} className={i < filled ? styles.on : ''} />)}
    </span>
  );
}

export function SkillsScreen() {
  return (
    <ScrollScreen title="Habilidades">
      {skillCategories.map((cat) => (
        <section key={cat.category} className={styles.block}>
          <div className={styles.label}>{cat.category}</div>
          {cat.skills.map((s) => (
            <div key={s.name} className={styles.skillRow}>
              <span className={styles.skillName}>{s.name}</span>
              <Bar level={s.level} />
            </div>
          ))}
        </section>
      ))}
    </ScrollScreen>
  );
}

export function ProjectsScreen() {
  return (
    <ScrollScreen title="Projetos">
      {projects.map((p) => (
        <section key={p.name} className={styles.block}>
          <div className={styles.label}>{p.name}</div>
          <div className={styles.muted}>{p.tag}</div>
          <p className={styles.para}>{p.text}</p>
          <div className={styles.muted}>{p.stack}</div>
        </section>
      ))}
    </ScrollScreen>
  );
}

export function ContactScreen() {
  const items = contacts.map((c) => ({ ...c, hint: c.value }));
  return (
    <ListScreen
      title="Contato"
      items={items}
      onSelect={(item) => openLink(item.href)}
      onKey={(key) => {
        if (key !== 'call') return false;
        openLink(contacts.find((c) => c.label === 'WhatsApp').href);
        return true;
      }}
    />
  );
}

export function XpConfirmScreen({ onYes }) {
  return (
    <ScrollScreen title="Windows XP" left="Sim" onSoftL={onYes} right="Não">
      <div className={styles.confirm}>
        <PixelIcon name="window" size={36} />
        <p className={styles.para}>Abrir a versão de computador?</p>
        <p className={`${styles.para} ${styles.muted}`}>
          É o portfólio original: BIOS, login e janelas. Deite o celular para caber.
        </p>
      </div>
    </ScrollScreen>
  );
}
