// Original pixel art, drawn as tiny character maps and rendered to crisp SVG.
// '.' = transparent; every other letter maps to a palette colour below.

const PAL = {
  k: '#1b0f10', // outline
  b: '#f2e9dc', // bone
  c: '#8a5a3c', // brown skin (Coach PAM)
  e: '#a8714b', // lighter brown highlight
  r: '#b23a3a', // crimson
  d: '#6e1f22', // deep crimson
  g: '#d9c08a', // gold
  s: '#8fb07a', // sage glow
  w: '#ffffff',
  n: '#3a2224', // shadow
};

const SPRITES = {
  pam: [
    '................',
    '.....kkkkkk.....',
    '....krrrrrrk....',
    '...krrrrrrrrkkk.',
    '...keccccccck...',
    '...kckkcckkck...',
    '...kcwkccwkck...',
    '...kcccccccck...',
    '...kcccrrccck...',
    '....kcccccck....',
    '.....kkkkkk.....',
    '....krrrrrrk....',
    '...kckrggrkck...',
    '...kckrrrrkck...',
    '....kkrkkrkk....',
    '.....kk..kk.....',
  ],
  pamBlink: [
    '................',
    '.....kkkkkk.....',
    '....krrrrrrk....',
    '...krrrrrrrrkkk.',
    '...keccccccck...',
    '...kckkcckkck...',
    '...kcccccccck...',
    '...kckkcckkck...',
    '...kcccrrccck...',
    '....kcccccck....',
    '.....kkkkkk.....',
    '....krrrrrrk....',
    '...kckrggrkck...',
    '...kckrrrrkck...',
    '....kkrkkrkk....',
    '.....kk..kk.....',
  ],
  sword: ['......kk', '.....kbk', '....kbk.', 'k..kbk..', '.kkbk...', '..gk....', '.g.kk...', 'g.......'],
  book: ['.kkkkkk.', 'kbbrbbbk', 'kbbrbbbk', 'kbbrbbbk', 'kbbrbbbk', 'kbbrbbbk', '.kkkkkk.', '........'],
  flag: ['kr......', 'krrr....', 'krrrrr..', 'krrr....', 'kr......', 'k.......', 'k.......', 'kkk.....'],
  bubble: ['.kkkkkk.', 'kbbbbbbk', 'kbrbrbrk', 'kbbbbbbk', '.kkbkkk.', '..kk....', '..k.....', '........'],
  card: ['kkkkkkkk', 'kbbbbbbk', 'kbrrbggk', 'kbrrbbbk', 'kbbbbggk', 'kbbbbbbk', 'kkkkkkkk', '........'],
  gem: ['...kk...', '..krrk..', '.krgrrk.', 'krggrrrk', 'krrrrrdk', '.krrrdk.', '..krdk..', '...kk...'],
  bolt: ['....kkk.', '...kgk..', '..kgk...', '.kggggk.', '...kgk..', '..kgk...', '.kgk....', '.kk.....'],
  window: ['kkkkkkkk', 'krrrrrrk', 'kkkkkkkk', 'kbbbbbbk', 'kbsbbbbk', 'kbbbggbk', 'kbbbbbbk', 'kkkkkkkk'],
  chart: ['k.......', 'k.....r.', 'k...g.r.', 'k...g.r.', 'k.s.g.r.', 'k.s.g.r.', 'k.s.g.r.', 'kkkkkkkk'],
  shield: ['kkkkkkkk', 'krrrbbbk', 'krrrbbbk', 'kbbbrrrk', 'kbbbrrrk', '.kbbrrk.', '..kbrk..', '...kk...'],
  clipboard: ['..kkkk..', 'kkgkkgkk', 'kbbbbbbk', 'kbrbkbbk', 'kbbrbbbk', 'kbrbkbbk', 'kbbbbbbk', 'kkkkkkkk'],
  film: ['kkkkkkkk', 'kbkbkbkk', 'kkkkkkkk', 'krrgrrrk', 'krggrrrk', 'kkkkkkkk', 'kbkbkbkk', 'kkkkkkkk'],
  whistle: ['........', '..kkkkkk', 'kkbbbbbk', 'kbbkkbbk', 'kbbkkbbk', 'kkbbbbk.', '.kkkkk..', '........'],
  trophy: ['.kkkkkk.', 'kkgwggkk', 'k.gggg.k', '.kggggk.', '..kggk..', '...kk...', '..kggk..', '.kkkkkk.'],
  ball: ['..kkkk..', '.krrrrk.', 'krrbrrrk', 'krbbbrrk', 'krrbrrrk', 'krrrrbrk', '.krrrrk.', '..kkkk..'],
  home: ['...gg...', '..gggg..', '.gggggg.', 'gggggggg', '.bbbbbb.', '.bbrrbb.', '.bbrrbb.', '.bbrrbb.'],
  medal: ['.kk..kk.', '.kr..rk.', '..krrk..', '..kkkk..', '.kxxxxk.', 'kxxwxxxk', 'kxxxxxxk', '.kkkkkk.'],
};

export default function Sprite({ name, size = 32, title, swap, className }) {
  const rows = SPRITES[name];
  const h = rows.length;
  const w = rows[0].length;
  const rects = [];
  rows.forEach((row, y) => {
    [...row].forEach((c, x) => {
      if (c === '.') return;
      const fill = c === 'x' ? swap || PAL.g : PAL[c];
      rects.push(<rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={fill} />);
    });
  });
  return (
    <svg
      className={className}
      viewBox={`0 0 ${w} ${h}`}
      width={size}
      height={(size * h) / w}
      shapeRendering="crispEdges"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      {rects}
    </svg>
  );
}
