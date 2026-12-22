import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import '@fontsource/vt323';
import styles from './RetroPhone.module.css';
import { PhoneContext, usePhone } from './keys';
import { beep } from './beep';
import { useClock } from './useClock';
import PixelIcon from './PixelIcon';
import Snake from './Snake';
import {
  BootScreen,
  WelcomeScreen,
  HomeScreen,
  ListScreen,
  AboutScreen,
  ExperienceScreen,
  SkillsScreen,
  ProjectsScreen,
  ContactScreen,
  XpConfirmScreen,
} from './screens';

const MENU = [
  { id: 'about', label: 'Sobre mim', icon: 'person' },
  { id: 'exp', label: 'Experiência', icon: 'briefcase' },
  { id: 'skills', label: 'Habilidades', icon: 'star' },
  { id: 'projects', label: 'Projetos', icon: 'folder' },
  { id: 'contact', label: 'Contato', icon: 'envelope' },
  { id: 'snake', label: 'Cobrinha', icon: 'snake' },
  { id: 'theme', label: 'Trocar capinha', icon: 'phone' },
  { id: 'xp', label: 'Windows XP', icon: 'window' },
];

// Capinhas do aparelho. As cores ficam no CSS, em [data-capa].
const THEMES = [
  { id: 'azul', label: 'azul' },
  { id: 'rosa', label: 'rosa' },
  { id: 'prata', label: 'prata' },
  { id: 'preto', label: 'preta' },
];
const THEME_KEY = 'madu-capinha';

const NUM_KEYS = [
  ['1', ''], ['2', 'abc'], ['3', 'def'],
  ['4', 'ghi'], ['5', 'jkl'], ['6', 'mno'],
  ['7', 'pqrs'], ['8', 'tuv'], ['9', 'wxyz'],
  ['*', 'capa'], ['0', '+'], ['#', 'som'],
];

const KEYBOARD = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  Enter: 'ok',
  ' ': 'ok',
  Escape: 'softR',
  Backspace: 'softR',
  '*': '*',
  '#': '#',
};

const FLIP_MS = 650;

// Teclas mais apertadas (menu e cobrinha) aparecem gastas.
const WORN_KEYS = new Set(['2', '4', '5', '6', '8']);

function readTheme() {
  try {
    const i = THEMES.findIndex((t) => t.id === localStorage.getItem(THEME_KEY));
    return i >= 0 ? i : 0;
  } catch {
    return 0;
  }
}

function Handset() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"
      />
    </svg>
  );
}

function Key({ k, label, className = '', children }) {
  const { press } = usePhone();
  return (
    <div
      role="button"
      aria-label={label ?? k}
      className={`${styles.key} ${className}`}
      onPointerDown={(e) => {
        e.preventDefault();
        press(k);
      }}
    >
      {children}
    </div>
  );
}

// Visor de fora, aceso com o celular fechado.
function OuterDisplay({ unread }) {
  const now = useClock();
  return (
    <div className={styles.outerDisplay}>
      <div className={styles.outerTime}>
        {now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
      </div>
      <div className={styles.outerDate}>
        {now.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' })}
      </div>
      {unread ? (
        <div className={`${styles.outerMsg} ${styles.blink}`}>
          <PixelIcon name="envelope" size={14} />
          <span>1 nova</span>
        </div>
      ) : (
        <div className={styles.outerMsg}>MADU NET</div>
      )}
    </div>
  );
}

// Chaveirinho pendurado na dobradiça.
function Charm() {
  return (
    <span className={styles.charm} aria-hidden="true">
      <span className={styles.strap} />
      <span className={styles.bead} />
      <span className={`${styles.bead} ${styles.bead2}`} />
      <svg className={styles.charmStar} viewBox="0 0 24 24">
        <path d="M12 1.8l3 6.4 7 .8-5.2 4.8 1.4 6.9L12 17.2l-6.2 3.5 1.4-6.9L2 9l7-.8z" />
      </svg>
    </span>
  );
}

export default function RetroPhone({ onOpenXp }) {
  const [open, setOpen] = useState(false);
  const [route, setRoute] = useState('off');
  const [unread, setUnread] = useState(true);
  const [menuIndex, setMenuIndex] = useState(0);
  const [soundOn, setSoundOn] = useState(true);
  const [theme, setTheme] = useState(readTheme);
  const [toast, setToast] = useState(null);
  const handlerRef = useRef(null);

  const setHandler = useCallback((fn) => {
    handlerRef.current = fn;
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, THEMES[theme].id);
    } catch {
      // Sem armazenamento: a capinha volta para a padrão na próxima visita.
    }
  }, [theme]);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 1400);
    return () => clearTimeout(t);
  }, [toast]);

  // Liga o visor quando a tampa termina de abrir pela primeira vez.
  useEffect(() => {
    if (!open || route !== 'off') return undefined;
    const t = setTimeout(() => setRoute('boot'), FLIP_MS - 100);
    return () => clearTimeout(t);
  }, [open, route]);

  const openPhone = useCallback(() => {
    setOpen(true);
    if (soundOn) {
      beep(240, 35);
      setTimeout(() => beep(420, 45), 110);
    }
  }, [soundOn]);

  const closePhone = useCallback(() => {
    setOpen(false);
    if (soundOn) {
      beep(420, 35);
      setTimeout(() => beep(200, 60), FLIP_MS - 120);
    }
  }, [soundOn]);

  const cycleTheme = useCallback(() => {
    const next = (theme + 1) % THEMES.length;
    setTheme(next);
    setToast(`Capinha ${THEMES[next].label}`);
  }, [theme]);

  const back = useCallback(() => {
    setRoute((r) => {
      if (r === 'menu' || r === 'welcome') return 'home';
      if (r === 'home' || r === 'boot' || r === 'off') return r;
      return 'menu';
    });
  }, []);

  const press = useCallback(
    (key) => {
      if (!open) {
        openPhone();
        return;
      }
      if (key === '#') {
        const next = !soundOn;
        setSoundOn(next);
        if (next) beep();
        setToast(next ? 'Som ligado' : 'Som desligado');
        return;
      }
      if (soundOn) beep(key === 'end' ? 520 : 880);
      navigator.vibrate?.(8);
      if (key === '*' && route !== 'off' && route !== 'boot') {
        cycleTheme();
        return;
      }
      if (key === 'end') {
        if (route === 'home') closePhone();
        else if (route !== 'off' && route !== 'boot') setRoute('home');
        return;
      }
      if (handlerRef.current?.(key)) return;
      if (key === 'softR' || key === 'left') back();
    },
    [open, soundOn, route, openPhone, closePhone, cycleTheme, back]
  );

  // Teclado do computador também funciona: setas, Enter, Esc e números.
  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const key = KEYBOARD[e.key] ?? (/^[0-9]$/.test(e.key) ? e.key : null);
      if (!key) return;
      e.preventDefault();
      press(key);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [press]);

  const ctx = useMemo(() => ({ press, setHandler }), [press, setHandler]);

  const finishBoot = useCallback(() => {
    setRoute(unread ? 'welcome' : 'home');
    setUnread(false);
  }, [unread]);

  const openItem = (item, i) => {
    setMenuIndex(i);
    if (item.id === 'theme') cycleTheme();
    else setRoute(item.id);
  };

  const renderScreen = () => {
    switch (route) {
      case 'boot':
        return <BootScreen onDone={finishBoot} soundOn={soundOn} />;
      case 'welcome':
        return <WelcomeScreen onMenu={() => setRoute('menu')} />;
      case 'home':
        return (
          <HomeScreen
            onMenu={() => setRoute('menu')}
            onContact={() => setRoute('contact')}
            onShortcut={(i) => openItem(MENU[i], i)}
            menuSize={MENU.length}
          />
        );
      case 'menu':
        return (
          <ListScreen
            title="Menu"
            items={MENU}
            initialIndex={menuIndex}
            onIndexChange={setMenuIndex}
            onSelect={openItem}
          />
        );
      case 'about':
        return <AboutScreen />;
      case 'exp':
        return <ExperienceScreen />;
      case 'skills':
        return <SkillsScreen />;
      case 'projects':
        return <ProjectsScreen />;
      case 'contact':
        return <ContactScreen />;
      case 'snake':
        return <Snake soundOn={soundOn} />;
      case 'xp':
        return <XpConfirmScreen onYes={onOpenXp} />;
      default:
        return null;
    }
  };

  return (
    <PhoneContext.Provider value={ctx}>
      <div className={styles.stage} data-capa={THEMES[theme].id}>
        <div
          className={`${styles.flip} ${open ? styles.isOpen : styles.isClosed}`}
          onClick={open ? undefined : openPhone}
          role={open ? undefined : 'button'}
          aria-label={open ? undefined : 'Abrir o celular'}
        >
          <div className={styles.lid}>
            <div className={styles.lidFront}>
              <div className={styles.earpiece} />
              <div className={styles.bezel}>
                <div className={`${styles.lcd} ${route === 'off' ? styles.lcdOff : ''}`}>
                  {route !== 'off' && (
                    <div key={route} className={styles.screen}>{renderScreen()}</div>
                  )}
                  {toast && <div className={styles.toast} role="status">{toast}</div>}
                </div>
              </div>
              <div className={styles.brand}>MADU</div>
            </div>

            <div className={styles.lidBack}>
              <div className={styles.lensRow}>
                <span className={styles.lens} />
                <span className={`${styles.led} ${unread ? styles.ledBlink : ''}`} />
              </div>
              <OuterDisplay unread={unread} />
              {/* adesivos desenhados pela Madu */}
              <span className={`${styles.sticker} ${styles.stBorboleta}`}>
                <img src="/assets/stickers/borboleta.png" alt="" draggable={false} />
              </span>
              <span className={`${styles.sticker} ${styles.stControle}`}>
                <img src="/assets/stickers/controle.png" alt="" draggable={false} />
              </span>
              <span className={`${styles.sticker} ${styles.stXbox}`}>
                <img src="/assets/stickers/xbox.png" alt="" draggable={false} />
              </span>
              <span className={styles.nameLabel}>
                <img src="/assets/stickers/madu.png" alt="Madu" draggable={false} />
              </span>
            </div>
          </div>

          <div
            className={styles.hinge}
            onClick={open ? closePhone : undefined}
            role={open ? 'button' : undefined}
            aria-label={open ? 'Fechar o celular' : undefined}
          >
            <span className={styles.knuckle} />
            <span className={styles.barrel} />
            <span className={styles.knuckle} />
            <Charm />
          </div>

          <div className={styles.base}>
            <span className={styles.volume} aria-hidden="true" />
            <div className={styles.navRow}>
              <div className={styles.sideCol}>
                <Key k="softL" label="Tecla esquerda" className={styles.soft} />
                <Key k="call" label="Ligar" className={styles.callKey}><Handset /></Key>
              </div>
              <div className={styles.dpad}>
                <Key k="up" label="Cima" className={`${styles.arrow} ${styles.dUp}`} />
                <Key k="left" label="Esquerda" className={`${styles.arrow} ${styles.dLeft}`} />
                <Key k="ok" label="OK" className={`${styles.dOk} ${styles.worn}`}>OK</Key>
                <Key k="right" label="Direita" className={`${styles.arrow} ${styles.dRight}`} />
                <Key k="down" label="Baixo" className={`${styles.arrow} ${styles.dDown}`} />
              </div>
              <div className={styles.sideCol}>
                <Key k="softR" label="Tecla direita" className={styles.soft} />
                <Key k="end" label="Desligar, voltar ao início ou fechar" className={styles.endKey}><Handset /></Key>
              </div>
            </div>

            <div className={styles.numpad}>
              {NUM_KEYS.map(([k, letters]) => (
                <Key key={k} k={k} label={k === '#' ? '# liga e desliga o som' : k === '*' ? '* troca a capinha' : k} className={`${styles.num} ${WORN_KEYS.has(k) ? styles.worn : ''}`}>
                  <span className={styles.digit}>{k}</span>
                  <span className={styles.letters}>{letters}</span>
                </Key>
              ))}
            </div>
            <span className={styles.mic} aria-hidden="true" />
          </div>
        </div>

        {!open && <div className={styles.openHint}>toque para abrir</div>}

        <div role="button" className={styles.xpLink} onClick={onOpenXp}>
          Abrir a versão Windows XP ›
        </div>
      </div>
    </PhoneContext.Provider>
  );
}
