import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './RetroPhone.module.css';
import { Frame } from './screens';
import { usePhoneKeys } from './keys';
import { beep } from './beep';

const COLS = 18;
const ROWS = 13;
const INK = '#1e2a14';
const BEST_KEY = 'madu-cobrinha-recorde';

const DIRS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};
const OPPOSITE = { up: 'down', down: 'up', left: 'right', right: 'left' };
const KEY_DIR = {
  up: 'up', 2: 'up',
  down: 'down', 8: 'down',
  left: 'left', 4: 'left',
  right: 'right', 6: 'right',
};

function spawnFood(snake) {
  const free = [];
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      if (!snake.some((s) => s.x === x && s.y === y)) free.push({ x, y });
    }
  }
  return free[Math.floor(Math.random() * free.length)];
}

function newGame() {
  const snake = [{ x: 6, y: 6 }, { x: 5, y: 6 }, { x: 4, y: 6 }];
  return { snake, dir: 'right', queue: [], food: spawnFood(snake), score: 0 };
}

// Começa devagar e acelera a cada fruta, até um limite.
function speed(score) {
  return Math.max(70, 170 - score * 5);
}

function readBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

export default function Snake({ soundOn }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const pointerRef = useRef(null);
  const [firstGame] = useState(newGame);
  const gameRef = useRef(firstGame);
  const [phase, setPhase] = useState('ready'); // ready | playing | paused | over
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(readBest);
  const [newRecord, setNewRecord] = useState(false);
  const bestRef = useRef(best);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.width) return;
    const ctx = canvas.getContext('2d');
    const { width: w, height: h } = canvas;
    const g = gameRef.current;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = INK;

    const cell = Math.floor(Math.min(w / (COLS + 1), h / (ROWS + 1)));
    const bw = cell * COLS;
    const bh = cell * ROWS;
    const ox = Math.floor((w - bw) / 2);
    const oy = Math.floor((h - bh) / 2);
    const line = Math.max(1, Math.floor(cell / 6));
    const pad = line * 2;

    // Borda do campo.
    ctx.fillRect(ox - pad, oy - pad, bw + pad * 2, line);
    ctx.fillRect(ox - pad, oy + bh + pad - line, bw + pad * 2, line);
    ctx.fillRect(ox - pad, oy - pad, line, bh + pad * 2);
    ctx.fillRect(ox + bw + pad - line, oy - pad, line, bh + pad * 2);

    // Corpo em blocos separados por um vão, como nas telas de cristal líquido.
    const gap = Math.max(1, Math.floor(cell / 7));
    g.snake.forEach((s) => {
      ctx.fillRect(ox + s.x * cell + gap, oy + s.y * cell + gap, cell - gap * 2, cell - gap * 2);
    });

    // Fruta em forma de cruz.
    if (g.food) {
      const f = Math.max(1, Math.floor(cell / 3));
      const fx = ox + g.food.x * cell + Math.floor((cell - f * 3) / 2);
      const fy = oy + g.food.y * cell + Math.floor((cell - f * 3) / 2);
      ctx.fillRect(fx + f, fy, f, f * 3);
      ctx.fillRect(fx, fy + f, f * 3, f);
    }
  }, []);

  // O canvas acompanha o tamanho do visor.
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const fit = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(wrap.clientWidth * dpr);
      canvas.height = Math.round(wrap.clientHeight * dpr);
      draw();
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [draw]);

  // Pausa sozinho quando a aba some.
  useEffect(() => {
    const onHide = () => {
      if (document.hidden) setPhase((p) => (p === 'playing' ? 'paused' : p));
    };
    document.addEventListener('visibilitychange', onHide);
    return () => document.removeEventListener('visibilitychange', onHide);
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return undefined;
    let timer;

    const step = () => {
      const g = gameRef.current;
      if (g.queue.length) g.dir = g.queue.shift();
      const d = DIRS[g.dir];
      const head = { x: g.snake[0].x + d.x, y: g.snake[0].y + d.y };
      const eating = head.x === g.food.x && head.y === g.food.y;
      const body = eating ? g.snake : g.snake.slice(0, -1);
      const hit =
        head.x < 0 || head.y < 0 || head.x >= COLS || head.y >= ROWS ||
        body.some((s) => s.x === head.x && s.y === head.y);

      if (hit) {
        if (soundOn) beep(180, 260);
        navigator.vibrate?.(120);
        if (g.score > bestRef.current) {
          bestRef.current = g.score;
          setBest(g.score);
          setNewRecord(true);
          try { localStorage.setItem(BEST_KEY, String(g.score)); } catch { /* sem armazenamento */ }
        }
        setPhase('over');
        return;
      }

      g.snake.unshift(head);
      if (eating) {
        g.score += 1;
        setScore(g.score);
        g.food = spawnFood(g.snake);
        if (soundOn) beep(1320, 35);
        if (!g.food) { setPhase('over'); draw(); return; }
      } else {
        g.snake.pop();
      }
      draw();
      timer = setTimeout(step, speed(g.score));
    };

    timer = setTimeout(step, speed(gameRef.current.score));
    return () => clearTimeout(timer);
  }, [phase, draw, soundOn]);

  const start = () => {
    gameRef.current = newGame();
    setScore(0);
    setNewRecord(false);
    setPhase('playing');
    draw();
  };

  const turn = (dir) => {
    const g = gameRef.current;
    const last = g.queue.length ? g.queue[g.queue.length - 1] : g.dir;
    if (dir === last || dir === OPPOSITE[last] || g.queue.length >= 3) return;
    g.queue.push(dir);
  };

  const steer = (dir) => {
    if (phase === 'ready' || phase === 'over') start();
    else if (phase === 'paused') setPhase('playing');
    turn(dir);
  };

  const toggle = () => {
    if (phase === 'ready' || phase === 'over') start();
    else setPhase(phase === 'playing' ? 'paused' : 'playing');
  };

  usePhoneKeys((key) => {
    const dir = KEY_DIR[key];
    if (dir) { steer(dir); return true; }
    if (key === 'ok' || key === '5' || key === 'softL') { toggle(); return true; }
    return false;
  });

  // Deslizar o dedo no visor vira a cobrinha; um toque começa o jogo.
  const onPointerDown = (e) => {
    pointerRef.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e) => {
    const from = pointerRef.current;
    pointerRef.current = null;
    if (!from) return;
    const dx = e.clientX - from.x;
    const dy = e.clientY - from.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) {
      if (phase !== 'playing') toggle();
      return;
    }
    steer(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
  };

  const leftLabel = { ready: 'Jogar', playing: 'Pausar', paused: 'Seguir', over: 'De novo' }[phase];

  return (
    <Frame title="Cobrinha" left={leftLabel} right="Sair">
      <div className={styles.scoreRow}>
        <span>Pontos {String(score).padStart(3, '0')}</span>
        <span>Recorde {String(best).padStart(3, '0')}</span>
      </div>
      <div
        ref={wrapRef}
        className={styles.snakeField}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { pointerRef.current = null; }}
      >
        <canvas ref={canvasRef} className={styles.snakeCanvas} />
        {phase !== 'playing' && (
          <div className={styles.snakeOverlay}>
            {phase === 'ready' && (
              <>
                <strong>COBRINHA</strong>
                <span>OK para jogar</span>
                <small>setas, 2 4 6 8 ou deslize</small>
              </>
            )}
            {phase === 'paused' && (
              <>
                <strong>Pausado</strong>
                <span>OK continua</span>
              </>
            )}
            {phase === 'over' && (
              <>
                <strong>Fim de jogo</strong>
                <span>{score} {score === 1 ? 'ponto' : 'pontos'}</span>
                {newRecord && <span>Novo recorde!</span>}
                <small>OK joga de novo</small>
              </>
            )}
          </div>
        )}
      </div>
    </Frame>
  );
}
