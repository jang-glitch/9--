// 작업 29-8 '바 배경' — 바텐더가 카운터 너머 손님을 보는 우주 정거장 칵테일 바 풍경(design.md '바 배경').
// 시안 기록: background-test.html(안 1). 이미지 파일 없이 Phaser Graphics로 그린다.
// 1초마다 화면을 다시 그리므로, 배경은 처음 한 번만 텍스처로 만들어 두고 다시 그릴 때는 이미지 한 장만 놓는다.

const WIDTH = 960;
const HEIGHT = 600;
const HUD_BOTTOM = 70;
// 손님 쪽 카운터 끝선. 손님 몸은 여기까지 그리고 카운터에 가려진다.
export const COUNTER_TOP_Y = 352;
const NEAR_COUNTER_TOP = COUNTER_TOP_Y + 10;
const NEAR_EDGE_Y = 584;

const COLORS = {
  base: 0x1e2233, wall: 0x191d2d, wallSeam: 0x262b40, rail: 0x2e3450,
  windowRing: 0x4a5378, windowInner: 0x6a7396, windowRivet: 0x8a93a8, space: 0x080b18,
  planet: 0xd99a6c, planetShade: 0xa86a48, planetRing: 0xf0cfa0, moon: 0xb9bfd0,
  shelf: 0x3a4160, lamp: 0x3a4160, lampLight: 0xffe2b0,
  counterLip: 0x5a6488, counterTop: 0x2b3047, counterNear: 0x22263a,
  neonPurple: 0xb57cff, neonCyan: 0x4fd8ff,
};
// 가상 술병 실루엣 색(라벨·상표 없음)
const BOTTLE_COLORS = [0x6fa8c9, 0xc98f5a, 0x8fbf7a, 0xc97a9a, 0xd8c27a, 0x8a8fd0, 0x5fb5a8];
const WINDOW = { x: 150, y: 262, r: 92 };
const LAMP_XS = [345, 615, 830];
const BOTTLE_SHELF = { left: 30, plankY: 150, width: 270 };

const BACK_KEYS = { withShelf: 'bar-back-shelf', plain: 'bar-back-plain' };
const COUNTER_KEY = 'bar-counter';

/** 바 뒤쪽(벽·네온 띠·창문·조명, 레벨 1~5는 술병 선반). 간판·메뉴판·손님보다 먼저 놓는다. */
export function drawBarBack(scene, withBottleShelf) {
  const key = withBottleShelf ? BACK_KEYS.withShelf : BACK_KEYS.plain;
  ensureTexture(scene, key, (g) => paintBack(g, withBottleShelf));
  return scene.add.image(0, 0, key).setOrigin(0);
}

/** 카운터(손님 쪽 끝선과 바텐더 쪽 윗면). 손님 그림 다음, 이름표·말풍선·주문서보다 먼저 놓는다. */
export function drawBarCounter(scene) {
  ensureTexture(scene, COUNTER_KEY, paintCounter);
  return scene.add.image(0, 0, COUNTER_KEY).setOrigin(0);
}

function ensureTexture(scene, key, paint) {
  if (scene.textures.exists(key)) return;
  const g = scene.make.graphics({ x: 0, y: 0 }, false);
  paint(g);
  g.generateTexture(key, WIDTH, HEIGHT);
  g.destroy();
}

function paintBack(g, withBottleShelf) {
  g.fillStyle(COLORS.base).fillRect(0, 0, WIDTH, HEIGHT);
  g.fillStyle(COLORS.wall).fillRect(0, HUD_BOTTOM, WIDTH, COUNTER_TOP_Y - HUD_BOTTOM);
  g.lineStyle(2, COLORS.wallSeam, 0.8);
  for (let x = 60; x < WIDTH; x += 150) g.lineBetween(x, 90, x, COUNTER_TOP_Y);
  g.fillStyle(COLORS.rail).fillRect(0, 168, WIDTH, 6);
  // 천장 네온 띠: HUD 바로 아래 가장자리. '대기열' 글자(y 80부터)와 겹치지 않는다.
  g.fillStyle(COLORS.neonPurple, 0.12).fillRect(0, HUD_BOTTOM, WIDTH, 6);
  g.fillStyle(COLORS.neonPurple, 0.9).fillRect(0, HUD_BOTTOM, WIDTH, 2);
  paintWindow(g, WINDOW);
  if (withBottleShelf) paintBottleShelf(g, BOTTLE_SHELF);
  LAMP_XS.forEach((x) => paintLamp(g, x));
}

function paintWindow(g, { x, y, r }) {
  g.fillStyle(COLORS.space).fillCircle(x, y, r);
  // 별: 매번 같은 자리(고정 난수)
  let seed = 7;
  const rand = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let i = 0; i < 46; i += 1) {
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand()) * (r - 6);
    g.fillStyle(0xffffff, 0.35 + rand() * 0.6).fillCircle(x + Math.cos(a) * d, y + Math.sin(a) * d, rand() < 0.15 ? 1.6 : 0.9);
  }
  // 고리 행성은 손님 머리 뒤를 피해 창문 오른쪽 아래, 달은 오른쪽 위에 둔다.
  const px = x + r * 0.5;
  const py = y + r * 0.45;
  const pr = r * 0.2;
  g.lineStyle(3, COLORS.planetRing, 0.8).strokeEllipse(px, py, pr * 3.2, pr * 0.9);
  g.fillStyle(COLORS.planet).fillCircle(px, py, pr);
  g.fillStyle(COLORS.planetShade).slice(px, py, pr, -Math.PI * 0.1, Math.PI * 0.9).fillPath();
  g.lineStyle(3, COLORS.planetRing, 0.9).beginPath().arc(px, py, pr * 1.6, 0.15 * Math.PI, 0.85 * Math.PI).strokePath();
  g.fillStyle(COLORS.moon).fillCircle(x + r * 0.6, y - r * 0.68, r * 0.07);
  // 금속 테두리와 리벳
  g.lineStyle(12, COLORS.windowRing).strokeCircle(x, y, r + 4);
  g.lineStyle(2, COLORS.windowInner).strokeCircle(x, y, r - 2);
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    g.fillStyle(COLORS.windowRivet).fillCircle(x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4), 2);
  }
}

function paintBottleShelf(g, { left, plankY, width }) {
  const count = Math.floor(width / 26);
  for (let i = 0; i < count; i += 1) {
    const color = BOTTLE_COLORS[(i * 3 + left) % BOTTLE_COLORS.length];
    const x = left + 14 + i * 26;
    const h = 30 + ((i * 7 + left) % 3) * 6;
    g.fillStyle(color, 0.75).fillRoundedRect(x - 7, plankY - h, 14, h, 4);
    g.fillStyle(color, 0.75).fillRect(x - 3, plankY - h - 9, 6, 10);
    g.fillStyle(0xffffff, 0.25).fillRect(x - 5, plankY - h + 4, 2, h - 10);
  }
  g.fillStyle(COLORS.shelf).fillRect(left, plankY, width, 6);
}

function paintLamp(g, x) {
  g.fillStyle(COLORS.lampLight, 0.06).fillTriangle(x, 96, x - 70, 230, x + 70, 230);
  g.lineStyle(2, COLORS.lamp).lineBetween(x, 72, x, 96);
  g.fillStyle(COLORS.lamp).slice(x, 104, 12, Math.PI, Math.PI * 2).fillPath();
  g.fillStyle(COLORS.lampLight, 0.9).fillCircle(x, 105, 4);
}

function paintCounter(g) {
  // 손님 쪽 카운터 끝선: 밝은 모서리 + 아래 네온 하늘색 선
  g.fillStyle(COLORS.counterLip).fillRect(0, COUNTER_TOP_Y, WIDTH, 8);
  g.fillStyle(0xffffff, 0.18).fillRect(0, COUNTER_TOP_Y, WIDTH, 2);
  g.fillStyle(COLORS.neonCyan, 0.12).fillRect(0, COUNTER_TOP_Y + 8, WIDTH, 8);
  g.fillStyle(COLORS.neonCyan, 0.8).fillRect(0, COUNTER_TOP_Y + 8, WIDTH, 2);
  // 바텐더 쪽 카운터 윗면(제조대 자리 전체)과 가장 앞 모서리
  g.fillStyle(COLORS.counterTop).fillRect(0, NEAR_COUNTER_TOP, WIDTH, HEIGHT - NEAR_COUNTER_TOP);
  g.fillStyle(0xffffff, 0.03).fillRect(0, 470, WIDTH, 50);
  g.fillStyle(COLORS.counterNear).fillRect(0, NEAR_EDGE_Y, WIDTH, HEIGHT - NEAR_EDGE_Y);
  g.fillStyle(0xffffff, 0.15).fillRect(0, NEAR_EDGE_Y, WIDTH, 2);
}
