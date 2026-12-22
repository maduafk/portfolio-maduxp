import styles from './MobileGate.module.css';

export function ModeChooser({ onChoose }) {
  return (
    <div className={styles.overlay}>
      <div className={styles.window} role="dialog" aria-labelledby="mode-title">
        <div className={styles.icon} aria-hidden="true">🖥️</div>
        <h2 id="mode-title" className={styles.title}>Oi! Antes de começar</h2>
        <p className={styles.text}>
          Este portfólio é um Windows XP rodando no navegador: liga na BIOS,
          faz login e abre janelas. Ele foi feito para computador.
        </p>
        <p className={styles.text}>
          No celular as janelas ficam apertadas, então fiz também um celular
          antigo de flip, de abrir e fechar, com teclinhas e jogo da cobrinha.
        </p>

        <div className={styles.choices}>
          <button type="button" className={styles.choice} onClick={() => onChoose('phone')}>
            <span className={styles.choiceIcon} aria-hidden="true">📱</span>
            <span>
              <strong>Ver no celular antigo</strong>
              <small>Feito para o toque</small>
            </span>
          </button>
          <button type="button" className={styles.choice} onClick={() => onChoose('xp')}>
            <span className={styles.choiceIcon} aria-hidden="true">🪟</span>
            <span>
              <strong>Continuar no Windows XP</strong>
              <small>A versão original, com a tela deitada</small>
            </span>
          </button>
        </div>

        <div className={styles.footer}>
          Dá para trocar depois: o celular tem um atalho para o Windows XP.
        </div>
      </div>
    </div>
  );
}

export function RotateNotice({ onBack }) {
  return (
    <div className={styles.overlay}>
      <div className={styles.window}>
        <div className={styles.icon} aria-hidden="true">📱</div>
        <h2 className={styles.title}>Deixa o celular deitado</h2>
        <p className={styles.text}>
          O Windows XP só roda com a tela na horizontal.
          Gira o aparelho e o Windows abre.
        </p>
        <button type="button" className={styles.backBtn} onClick={onBack}>
          Voltar para o celular antigo
        </button>
      </div>
    </div>
  );
}
