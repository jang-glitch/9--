// 작업 29-7 '손님 모습' — 이미지 파일 없이 Phaser Graphics로 손님을 사람처럼 그린다(design.md '손님 그림').
// 시안 기록: customer-test.html. 달걀형 얼굴 + 귀 + 짧은 목 + 비스듬한 어깨 + 얼굴을 감싸는 머리카락.

const FACE = { rx: 25, ry: 29, lineWidth: 3 };
// 얼굴 가운데에서 몸 아래 끝까지(이름 줄 바로 위).
const BODY_BOTTOM_FROM_CENTER = 61;
const INK = 0x3a2630;
const BLUSH = 0xff7f9f;
const TONGUE = 0xe8607a;
const SWEAT = 0x8fd3ff;
const HAIRPIN = 0xd98aa8;

const SKIN = [
  { base: 0xf6d2b4, shade: 0xe3b493 },
  { base: 0xe0ac85, shade: 0xc98f68 },
  { base: 0xa8724f, shade: 0x8d5c3e },
];
const HAIR = { black: 0x2a2230, brown: 0x6b4230, light: 0xc9a26b, gray: 0x9a9eab };

// 일반 손님 6가지. 손님 번호 순서로 돌아가며 나온다.
const GENERIC_LOOKS = [
  { hair: 'short', hairColor: HAIR.black, skin: SKIN[0], clothes: 0xd9825b },
  { hair: 'bob', hairColor: HAIR.brown, skin: SKIN[1], clothes: 0x5f8f7a },
  { hair: 'long', hairColor: HAIR.light, skin: SKIN[0], clothes: 0xc76b8a },
  { hair: 'bun', hairColor: HAIR.black, skin: SKIN[2], clothes: 0xd1b36a },
  { hair: 'buzz', hairColor: HAIR.gray, skin: SKIN[1], clothes: 0x6c8fb3 },
  { hair: 'wavy', hairColor: HAIR.brown, skin: SKIN[2], clothes: 0xa89f91 },
];
// 단골 외형. 옷 색 표시(대기열 카드 색 점)는 regulars.js의 clothesColor와 맞춘다.
const REGULAR_LOOKS = {
  민수: { hair: 'sidepart', hairColor: HAIR.black, skin: SKIN[0], clothes: 0x2f3a5c, outfit: 'suit', accent: 0x4fd8ff, glasses: true },
  지은: { hair: 'ponytail', hairColor: HAIR.brown, skin: SKIN[1], clothes: 0x9cbf86, hoodRim: 0x7a9e68, outfit: 'hoodie', accent: 0xf2f3f8 },
};

/*
 * 머리 모양: 얼굴 윤곽 바깥(pad)을 따라 머리 위를 덮고, 옆머리는 sideDrop 높이까지 내려온다(thick = 옆머리 두께).
 * fringe는 이마 쪽 안쪽 경계(왼쪽→오른쪽, 얼굴 비율 좌표). 모두 눈썹(−0.2)보다 위에서 끝난다.
 * back: 얼굴 뒤에 깔리는 머리(숫자는 내려오는 높이, 'long'은 어깨까지).
 */
const HAIR_STYLES = {
  short: { pad: 3, sideDrop: -0.05, thick: 5, fringe: [[-0.8, -0.38], [-0.45, -0.5], [-0.15, -0.42], [0.2, -0.52], [0.55, -0.44], [0.8, -0.38]] },
  sidepart: { pad: 3, sideDrop: 0.0, thick: 4, fringe: [[-0.82, -0.36], [-0.55, -0.4], [-0.25, -0.5], [0.05, -0.68], [0.3, -0.6], [0.6, -0.52], [0.82, -0.42]] },
  bob: { pad: 5, sideDrop: 0.55, thick: 7, back: 0.7, fringe: [[-0.8, -0.36], [-0.5, -0.4], [-0.2, -0.38], [0.15, -0.4], [0.5, -0.38], [0.8, -0.36]] },
  long: { pad: 5, sideDrop: 0.5, thick: 7, back: 'long', fringe: [[-0.82, -0.15], [-0.6, -0.45], [-0.3, -0.66], [0, -0.74], [0.3, -0.66], [0.6, -0.45], [0.82, -0.15]] },
  bun: { pad: 2, sideDrop: -0.2, thick: 4, bun: true, fringe: [[-0.82, -0.4], [-0.45, -0.62], [0, -0.7], [0.45, -0.62], [0.82, -0.4]] },
  buzz: { pad: 1.5, sideDrop: -0.3, thick: 3, fringe: [[-0.84, -0.48], [-0.35, -0.66], [0.35, -0.66], [0.84, -0.48]] },
  wavy: { pad: 6, sideDrop: 0.25, thick: 6, back: 0.35, fringe: [[-0.82, -0.4], [-0.6, -0.6], [-0.35, -0.5], [-0.1, -0.64], [0.15, -0.52], [0.4, -0.64], [0.65, -0.5], [0.82, -0.4]] },
  ponytail: { pad: 3, sideDrop: 0.1, thick: 5, ponytail: true, fringe: [[-0.82, -0.3], [-0.6, -0.42], [-0.3, -0.48], [0.05, -0.58], [0.4, -0.64], [0.82, -0.42]] },
};
// 긴 머리 오른쪽 윤곽(위→아래→안쪽). 양쪽 어깨 위로 내려와 끝이 둥글다.
const LONG_HAIR_RIGHT = [[1.22, 0.5], [1.25, 1.1], [1.22, 1.55], [1.1, 1.85], [0.9, 1.97], [0.68, 1.9], [0.55, 1.6], [0.45, 1.2], [0.3, 1.0], [0, 0.95]];
const PONYTAIL = [[0.85, -0.55], [1.35, -0.1], [1.45, 0.5], [1.2, 0.95], [1.0, 0.4], [0.9, -0.1]];
// 어깨 반쪽: [가운데에서 거리, 턱에서 아래로]. 목 아래에서 비스듬히 내려와 팔 윗부분에서 둥글게 꺾인다.
const SHOULDER_HALF = [[8, 3], [16, 8], [27, 13], [37, 18], [43, 23]];

export function getCustomerLook(order) {
  return REGULAR_LOOKS[order.regularName] ?? GENERIC_LOOKS[order.lookId % GENERIC_LOOKS.length];
}

export function getGenericLookCount() {
  return GENERIC_LOOKS.length;
}

/**
 * cx, cy: 얼굴 가운데(화면 좌표). expression: 'neutral' | 'happy' | 'sad'
 * scale: 키워 그리는 배율. bodyBottomY: 몸 아래 끝(화면 좌표). 주면 어깨선이 그 높이까지 곧게 내려와
 * 카운터에 가려지는 몸이 된다(작업 29-8). 둘 다 안 주면 기본 크기·기본 몸 길이로 그린다.
 */
export function drawCustomerFigure(scene, cx, cy, look, expression, { scale = 1, bodyBottomY = null } = {}) {
  const g = scene.add.graphics();
  // 기본 크기 좌표로 그린 뒤 그림 전체를 scale배 한다(원점 기준이라 좌표를 미리 나눈다).
  const f = makeFrame(cx / scale, cy / scale, bodyBottomY === null ? null : bodyBottomY / scale);
  drawBody(g, f, look);
  drawBackHair(g, f, look);
  drawNeck(g, f, look);
  drawOutfit(g, f, look);
  drawEars(g, f, look);
  g.fillStyle(look.skin.base).fillPoints(f.eggArc(0, Math.PI * 2, 0, 48), true);
  drawFrontHair(g, f, look);
  drawFace(g, f, look, expression);
  return g.setScale(scale);
}

function makeFrame(cx, cy, bodyBottom) {
  // 달걀형 윤곽 위의 점. t는 각도(0 = 오른쪽, π/2 = 아래). 아래쪽일수록 폭이 좁다. pad만큼 밖(+)·안(−)으로 민다.
  const egg = (t, pad = 0) => {
    const narrow = 1 - 0.17 * Math.max(0, Math.sin(t));
    return { x: cx + (FACE.rx + pad) * Math.cos(t) * narrow, y: cy + (FACE.ry + pad) * Math.sin(t) };
  };
  return {
    cx, cy,
    chin: cy + FACE.ry,
    bottom: bodyBottom ?? cy + BODY_BOTTOM_FROM_CENTER,
    egg,
    eggArc: (from, to, pad, steps = 24) => Array.from({ length: steps + 1 }, (_, i) => egg(from + ((to - from) * i) / steps, pad)),
    rel: (fx, fy) => ({ x: cx + fx * FACE.rx, y: cy + fy * FACE.ry }),
  };
}

// 얼굴 높이 비율 fy(−1 위 ~ 1 아래)에 해당하는 오른쪽 각도
const sideAngle = (fy) => Math.asin(Math.max(-1, Math.min(1, fy)));

function drawBody(g, f, look) {
  const half = [...SHOULDER_HALF.map(([dx, dy]) => [dx, f.chin + dy]), [46, f.bottom - 2], [46, f.bottom]];
  const points = [...half.map(([dx, y]) => ({ x: f.cx - dx, y })).reverse(), ...half.map(([dx, y]) => ({ x: f.cx + dx, y }))];
  g.fillStyle(look.clothes).fillPoints(points, true);
}

function drawBackHair(g, f, look) {
  const s = HAIR_STYLES[look.hair];
  g.fillStyle(look.hairColor);
  if (s.back === 'long') {
    const left = LONG_HAIR_RIGHT.slice(0, -1).reverse().map(([fx, fy]) => [-fx, fy]);
    g.fillPoints([...f.eggArc(-Math.PI, 0, s.pad + 1), ...[...LONG_HAIR_RIGHT, ...left].map(([fx, fy]) => f.rel(fx, fy))], true);
  } else if (typeof s.back === 'number') {
    const a = sideAngle(s.back);
    g.fillPoints(f.eggArc(a, -Math.PI - a, s.pad + 1), true);
  }
  if (s.bun) g.fillCircle(f.cx, f.cy - FACE.ry - 6, 9);
  if (s.ponytail) {
    g.fillPoints(PONYTAIL.map(([fx, fy]) => f.rel(fx, fy)), true);
    const top = f.rel(PONYTAIL[0][0], PONYTAIL[0][1]);
    g.fillStyle(HAIRPIN).fillCircle(top.x + 2, top.y + 3, 3.5);
  }
}

// 목은 옷 윗선 바로 아래까지만 그리고, 턱 아래 그림자가 옷까지 이어지게 해 밝은 줄이 생기지 않게 한다.
function drawNeck(g, f, look) {
  g.fillStyle(look.skin.base).fillRect(f.cx - 7, f.chin - 8, 14, 9);
  g.fillStyle(look.skin.shade).fillRect(f.cx - 7, f.chin - 1, 14, 5);
}

function drawOutfit(g, f, look) {
  const x = f.cx;
  const top = f.chin + 4;
  if (look.outfit === 'suit') {
    // 흰 셔츠 V 깃 + 하늘색 넥타이 + 양복 깃 선
    g.fillStyle(0xf2f3f8).fillTriangle(x - 9, top - 2, x + 9, top - 2, x, top + 14);
    g.fillStyle(look.accent).fillPoints([
      { x: x - 3, y: top + 3 }, { x: x + 3, y: top + 3 }, { x: x + 4, y: f.bottom - 4 }, { x, y: f.bottom }, { x: x - 4, y: f.bottom - 4 },
    ], true);
    g.lineStyle(2, 0x1f2740).lineBetween(x - 9, top - 2, x - 4, f.bottom).lineBetween(x + 9, top - 2, x + 4, f.bottom);
  } else if (look.outfit === 'hoodie') {
    // 목둘레 후드 테두리 + 흰 끈
    g.lineStyle(4, look.hoodRim).beginPath().arc(x, top - 4, 13, 0.05 * Math.PI, 0.95 * Math.PI).strokePath();
    g.lineStyle(2, look.accent).lineBetween(x - 5, top + 8, x - 6, top + 20).lineBetween(x + 5, top + 8, x + 6, top + 20);
  } else {
    // 둥근 목둘레 그림자
    g.fillStyle(0x000000, 0.2).slice(x, top - 2, 9, 0, Math.PI).fillPath();
  }
}

function drawEars(g, f, look) {
  [-1, 1].forEach((s) => {
    const p = f.egg(s > 0 ? 0.05 : Math.PI - 0.05, -1);
    g.fillStyle(look.skin.base).fillEllipse(p.x, p.y + 2, 9, 13);
    g.fillStyle(look.skin.shade).fillEllipse(p.x + s * 1.5, p.y + 2, 4, 7);
  });
}

function drawFrontHair(g, f, look) {
  const s = HAIR_STYLES[look.hair];
  const a = sideAngle(s.sideDrop);
  const temple = sideAngle(-0.3);
  const outer = f.eggArc(a, -Math.PI - a, s.pad);
  const leftLock = [f.egg(-Math.PI - a, -s.thick), f.egg(-Math.PI - temple, -s.thick)];
  const fringe = s.fringe.map(([fx, fy]) => f.rel(fx, fy));
  const rightLock = [f.egg(temple, -s.thick), f.egg(a, -s.thick)];
  // 옆머리가 관자놀이보다 위에서 끝나면 안쪽 경계를 앞머리로 바로 잇는다.
  const inner = s.sideDrop > -0.3 ? [...leftLock, ...fringe, ...rightLock] : fringe;
  g.fillStyle(look.hairColor).fillPoints([...outer, ...inner], true);
  if (look.hair === 'ponytail') {
    const p = f.rel(-0.55, -0.52);
    g.lineStyle(3, HAIRPIN).lineBetween(p.x - 5, p.y + 2, p.x + 5, p.y - 3);
  }
}

function drawFace(g, f, look, expression) {
  const { cx: x, cy: y } = f;
  const { rx, ry, lineWidth } = FACE;
  const ex = rx * 0.4;
  const ey = y + ry * 0.06;
  const browY = y - ry * 0.2;
  g.lineStyle(lineWidth, INK);
  if (expression === 'happy') {
    // 웃는 눈 ∩, 올라간 눈썹, 볼 홍조, 크게 벌린 반달 입
    [-1, 1].forEach((s) => {
      g.beginPath().arc(x + s * ex, ey + 2, 4, Math.PI, Math.PI * 2).strokePath();
      g.lineBetween(x + s * ex - 4.5, browY - 2, x + s * ex + 4.5, browY - 2);
      g.fillStyle(BLUSH, 0.5).fillCircle(x + s * rx * 0.6, y + ry * 0.3, 4);
    });
    g.fillStyle(INK).slice(x, y + ry * 0.3, 7, 0, Math.PI).fillPath();
    g.fillStyle(TONGUE).fillCircle(x, y + ry * 0.3 + 4, 3);
  } else if (expression === 'sad') {
    // 작은 눈, 안쪽이 올라간 八자 눈썹, 처진 입, 땀방울
    [-1, 1].forEach((s) => {
      g.fillStyle(INK).fillCircle(x + s * ex, ey + 1, 2.7);
      g.lineBetween(x + s * (ex + 5), browY + 1, x + s * (ex - 4), browY - 3);
    });
    g.beginPath().arc(x, y + ry * 0.55, 5, Math.PI * 1.2, Math.PI * 1.8).strokePath();
    const sx = x + rx * 0.95;
    const sy = y - ry * 0.05;
    g.fillStyle(SWEAT).fillTriangle(sx, sy - 8, sx - 3.5, sy, sx + 3.5, sy).fillCircle(sx, sy, 3.5);
  } else {
    // 기본: 동그란 눈, 평평한 눈썹, 작은 미소
    [-1, 1].forEach((s) => {
      g.fillStyle(INK).fillCircle(x + s * ex, ey, 3.2);
      g.lineBetween(x + s * ex - 4.5, browY, x + s * ex + 4.5, browY);
    });
    g.beginPath().arc(x, y + ry * 0.36, 5, Math.PI * 0.2, Math.PI * 0.8).strokePath();
  }
  if (look.glasses) {
    g.lineStyle(2, 0x1e2233);
    [-1, 1].forEach((s) => g.strokeCircle(x + s * ex, ey, 6.5));
    g.lineBetween(x - ex + 6.5, ey, x + ex - 6.5, ey);
  }
}
