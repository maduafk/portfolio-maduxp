// Ícones dos programas do desktop. Ficam fora do registry para o Fast Refresh funcionar.
export const ChromeIcon = () => (
  <img src="/assets/chrome.png" alt="Chrome" width="32" height="32" style={{ objectFit: 'contain' }} draggable={false} />
);

export const MSNIcon = () => (
  <img src="/assets/msn-logo.png" alt="MSN" width="32" height="32" style={{ objectFit: 'contain' }} draggable={false} />
);

const pngIcon = {
  width: 32,
  height: 32,
  objectFit: 'contain',
};

function AppIcon({ src, alt }) {
  return <img src={src} alt={alt} width={32} height={32} draggable={false} style={pngIcon} />;
}

export const MediaPlayerIcon = () => <AppIcon src="/assets/media-player.png" alt="Windows Media Player" />;
export const CalculatorIcon = () => <AppIcon src="/assets/calculator.png" alt="Calculadora" />;
export const MinesweeperIcon = () => <AppIcon src="/assets/minesweeper.png" alt="Campo Minado" />;
export const LimeWireIcon = () => <AppIcon src="/assets/limewire.png" alt="LimeWire" />;
export const WordPadIcon = () => <AppIcon src="/assets/wordpad.png" alt="WordPad" />;

export const ExplorerIcon = () => (
  <img src="/assets/win-explorer.png" alt="Explorer" width="32" height="32" style={{ objectFit: 'contain', transform: 'scale(1.4)' }} draggable={false} />
);

export const NotepadIcon = () => (
  <img src="/assets/bloco de notas.png" alt="Bloco de Notas" width="32" height="32" style={{ objectFit: 'contain' }} draggable={false} />
);

export const PaintIcon = () => (
  <img src="/assets/pant-icon.png" alt="Paint" width="32" height="32" style={{ objectFit: 'contain' }} draggable={false} />
);

export const ControlPanelIcon = () => (
  <img src="/assets/painel-controle.png" alt="Painel de Controle" width="32" height="32" style={{ objectFit: 'contain' }} draggable={false} />
);

export const RecycleBinIcon = () => (
  <img src="/assets/recycle-bin.png" alt="Lixeira" width="32" height="32" style={{ objectFit: 'contain' }} draggable={false} />
);

export const DoomIcon = () => <AppIcon src="/assets/doom.png" alt="DOOM" />;
export const VirusBatIcon = () => <AppIcon src="/assets/setup.png" alt="Instalador do Minecraft" />;
