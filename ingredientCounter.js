// 작업 28-1 '안 3: 바 카운터 진열' — 재료를 선반(병 5개)과 카운터(통·그릇·팩·셰이커 5개)에 놓고, 물건을 눌러 고른다.
// 그림은 이미지 파일 없이 Phaser 3 Graphics 도형으로 그린다. 색은 design.md '재료와 음료의 색'을 따른다.

// 화면 좌표(960×600). '선택한 재료' 줄(y 450, 13px) 아래부터 화면 끝까지 쓴다.
export const COUNTER_LAYOUT = {
  wallTop: 467, wallRight: 648, shelfY: 518, plankHeight: 16, counterY: 582, counterTopHeight: 3, tagHeight: 15,
  rowCenters: [493, 559], firstX: 70, gapX: 126, hitWidth: 116, hitHeight: 52, itemSizes: [50, 48],
};
const SCENE_COLORS = { wall: 0x1b1f2f, ledge: 0x4a5378, counterFront: 0x363d58, neonEdge: 0x4fd8ff, tag: 0x141726 };
const PRESS_LIFT = 4;
const HOVER_LIFT = 1;
const PRESS_BOUNCE_MS = 220;
const GLOW_FADE_MS = 300;
const DISABLED_ALPHA = 0.45;
const GRAY = { metal: 0x8a93a8, metalLight: 0xc3cad8, metalDark: 0x6e7790, bowl: 0x4a5170, bowlRim: 0x6a7396 };

// ---- 그림: 모두 (cx, 바닥 y) 위에 높이 s로 놓인다.
function bottle(g, cx, baseY, s, bodyWidth, color) {
  const top = baseY - s;
  const neckW = s * 0.2;
  const neckH = s * 0.28;
  g.fillStyle(GRAY.metal).fillRect(cx - neckW / 2 - 1, top, neckW + 2, s * 0.08);
  g.fillStyle(color).fillRect(cx - neckW / 2, top + s * 0.08, neckW, neckH);
  g.fillRoundedRect(cx - bodyWidth / 2, top + neckH, bodyWidth, s - neckH, Math.min(4, s * 0.15));
  return { left: cx - bodyWidth / 2, top: top + neckH, width: bodyWidth, height: s - neckH };
}

function drawGalaxyBottle(g, cx, baseY, s, color) {
  const body = bottle(g, cx, baseY, s, s * 0.5, color);
  g.fillStyle(0xffffff);
  g.fillCircle(body.left + body.width * 0.3, body.top + body.height * 0.35, s * 0.04);
  g.fillCircle(body.left + body.width * 0.65, body.top + body.height * 0.6, s * 0.05);
  g.fillCircle(body.left + body.width * 0.4, body.top + body.height * 0.8, s * 0.03);
}

function drawNebulaFlask(g, cx, baseY, s, color) {
  const top = baseY - s;
  const r = s * 0.33;
  const ballY = baseY - r;
  g.fillStyle(GRAY.metal).fillRect(cx - s * 0.12, top, s * 0.24, s * 0.08);
  g.fillStyle(color).fillRect(cx - s * 0.1, top + s * 0.08, s * 0.2, ballY - top - s * 0.08);
  g.fillCircle(cx, ballY, r);
  g.lineStyle(s * 0.06, 0xffffff).beginPath().arc(cx, ballY, r * 0.5, Math.PI * 0.9, Math.PI * 2.1).strokePath();
}

function drawTonic(g, cx, baseY, s, color) {
  const body = bottle(g, cx, baseY, s, s * 0.36, color);
  g.fillStyle(0xc9c46a).fillRect(body.left, body.top + body.height * 0.35, body.width, body.height * 0.28);
}

function drawSoda(g, cx, baseY, s, color) {
  const body = bottle(g, cx, baseY, s, s * 0.46, color);
  g.lineStyle(1, 0xffffff);
  [[0.35, 0.3, 0.07], [0.62, 0.55, 0.09], [0.38, 0.75, 0.06]].forEach(([fx, fy, fr]) => {
    g.strokeCircle(body.left + body.width * fx, body.top + body.height * fy, s * fr);
  });
}

function drawSyrup(g, cx, baseY, s, color) {
  const top = baseY - s;
  g.fillStyle(GRAY.metal).fillRect(cx - s * 0.05, top, s * 0.1, s * 0.22).fillRect(cx - s * 0.05, top, s * 0.28, s * 0.08);
  g.fillStyle(color).fillRoundedRect(cx - s * 0.3, top + s * 0.25, s * 0.6, s * 0.75, Math.min(5, s * 0.18));
  g.fillStyle(0xffe0b0).fillCircle(cx, top + s * 0.65, s * 0.1);
}

function drawIceBucket(g, cx, baseY, s, color) {
  const rimY = baseY - s * 0.6;
  const size = s * 0.3;
  [[-0.24, 0.02], [0.02, -0.08], [0.26, 0.04]].forEach(([dx, dy]) => {
    const x = cx + dx * s - size / 2;
    const y = rimY + dy * s - size * 0.75;
    g.fillStyle(color).fillRoundedRect(x, y, size, size, 2);
    g.lineStyle(1, 0x8fd3ff).strokeRoundedRect(x, y, size, size, 2);
  });
  g.fillStyle(GRAY.metal).fillPoints([
    { x: cx - s * 0.55, y: rimY }, { x: cx + s * 0.55, y: rimY }, { x: cx + s * 0.42, y: baseY }, { x: cx - s * 0.42, y: baseY },
  ], true);
  g.fillStyle(GRAY.metalLight).fillRect(cx - s * 0.57, rimY - 1, s * 1.14, 3);
  g.fillStyle(GRAY.metalDark).fillRect(cx - s * 0.3, rimY + s * 0.22, s * 0.6, 2);
}

function lowerHalfEllipsePoints(cx, cy, rx, ry, segments = 16) {
  return Array.from({ length: segments + 1 }, (_, i) => {
    const angle = (Math.PI * i) / segments;
    return { x: cx + Math.cos(angle) * rx, y: cy + Math.sin(angle) * ry };
  });
}

function drawLimeBowl(g, cx, baseY, s, color) {
  const rimY = baseY - s * 0.4;
  [[-0.3, 0], [0.3, 0], [0, -0.12]].forEach(([dx, dy]) => {
    g.fillStyle(color).fillCircle(cx + dx * s, rimY + dy * s, s * 0.22);
    g.fillStyle(0xe3f59a).fillCircle(cx + dx * s, rimY + dy * s, s * 0.15);
  });
  g.fillStyle(GRAY.bowl).fillPoints(lowerHalfEllipsePoints(cx, rimY, s * 0.62, s * 0.4), true);
  g.fillStyle(GRAY.bowlRim).fillRect(cx - s * 0.62, rimY - 1, s * 1.24, 3);
}

// Graphics는 회전한 타원을 바로 그리지 못하므로 점으로 만든다.
function rotatedEllipsePoints(cx, cy, rx, ry, rotation, segments = 20) {
  return Array.from({ length: segments }, (_, i) => {
    const angle = (Math.PI * 2 * i) / segments;
    const x = Math.cos(angle) * rx;
    const y = Math.sin(angle) * ry;
    return { x: cx + x * Math.cos(rotation) - y * Math.sin(rotation), y: cy + x * Math.sin(rotation) + y * Math.cos(rotation) };
  });
}

function drawMintJar(g, cx, baseY, s, color) {
  const jarTop = baseY - s * 0.6;
  g.fillStyle(color);
  [[-0.5, -0.12], [0.45, 0.12], [-0.1, -0.02], [0.2, 0.06]].forEach(([rotation, dx]) => {
    g.fillPoints(rotatedEllipsePoints(cx + dx * s, jarTop - s * 0.12, s * 0.11, s * 0.24, rotation), true);
  });
  g.lineStyle(1.5, 0x1e8c6e);
  g.lineBetween(cx - s * 0.05, jarTop, cx - s * 0.05, baseY - 4);
  g.lineBetween(cx + s * 0.08, jarTop, cx + s * 0.08, baseY - 4);
  g.fillStyle(0xbfe8ff, 0.22).fillRoundedRect(cx - s * 0.3, jarTop, s * 0.6, s * 0.6, 4);
  g.lineStyle(1.5, 0xbfe8ff, 0.8).strokeRoundedRect(cx - s * 0.3, jarTop, s * 0.6, s * 0.6, 4);
}

function drawJuiceCarton(g, cx, baseY, s, color) {
  const width = s * 0.52;
  const bodyTop = baseY - s * 0.72;
  g.fillStyle(color).fillRect(cx - width / 2, bodyTop, width, s * 0.72);
  g.fillStyle(0xa81e48).fillTriangle(cx - width / 2, bodyTop, cx, bodyTop - s * 0.2, cx + width / 2, bodyTop);
  g.fillStyle(color).fillRect(cx - s * 0.08, bodyTop - s * 0.27, s * 0.16, s * 0.08);
  g.fillStyle(0xffffff).fillRoundedRect(cx - width * 0.36, bodyTop + s * 0.16, width * 0.72, s * 0.34, 2);
  g.fillStyle(color).fillCircle(cx - s * 0.05, bodyTop + s * 0.33, s * 0.07).fillCircle(cx + s * 0.07, bodyTop + s * 0.3, s * 0.06);
}

function drawShaker(g, cx, baseY, s, color) {
  const top = baseY - s;
  g.fillStyle(color).fillRoundedRect(cx - s * 0.1, top, s * 0.2, s * 0.12, 1.5);
  g.fillPoints([
    { x: cx - s * 0.24, y: top + s * 0.14 }, { x: cx + s * 0.24, y: top + s * 0.14 },
    { x: cx + s * 0.28, y: top + s * 0.32 }, { x: cx - s * 0.28, y: top + s * 0.32 },
  ], true);
  g.fillPoints([
    { x: cx - s * 0.3, y: top + s * 0.35 }, { x: cx + s * 0.3, y: top + s * 0.35 },
    { x: cx + s * 0.22, y: baseY }, { x: cx - s * 0.22, y: baseY },
  ], true);
  g.fillStyle(0xe4e9f2).fillRect(cx - s * 0.18, top + s * 0.42, s * 0.06, s * 0.45);
}

// 재료 이름 → 색·그림·빛 여부. 우주 재료만 누를 때 빛난다(design.md '그래픽 스타일' 예외).
const INGREDIENT_ART = {
  '은하수 원액': { color: 0x3d6bff, draw: drawGalaxyBottle, glows: true },
  '성운 원액': { color: 0xff4fb8, draw: drawNebulaFlask, glows: true },
  '토닉워터': { color: 0xf4f1a6, draw: drawTonic },
  '탄산수': { color: 0xbfe8ff, draw: drawSoda },
  '설탕 시럽': { color: 0xffb347, draw: drawSyrup },
  '얼음': { color: 0xeaf8ff, draw: drawIceBucket },
  '라임': { color: 0xc4e83a, draw: drawLimeBowl },
  '민트': { color: 0x3ddcb0, draw: drawMintJar },
  '크랜베리 주스': { color: 0xd62a5e, draw: drawJuiceCarton },
  '셰이크': { color: 0xa9b4c8, draw: drawShaker },
};

// 잔에 쌓이는 층도 같은 색을 쓴다(glass.js).
export function getIngredientArt(name) {
  return INGREDIENT_ART[name];
}

function drawBackdrop(scene) {
  const L = COUNTER_LAYOUT;
  const counterFrontTop = L.counterY + L.counterTopHeight;
  const g = scene.add.graphics();
  g.fillStyle(SCENE_COLORS.wall).fillRect(0, L.wallTop, L.wallRight, L.counterY - L.wallTop);
  g.fillStyle(SCENE_COLORS.ledge).fillRect(4, L.shelfY, L.wallRight - 8, L.plankHeight);
  g.fillStyle(SCENE_COLORS.neonEdge, 0.9).fillRect(4, L.shelfY, L.wallRight - 8, 2);
  g.fillStyle(SCENE_COLORS.ledge).fillRect(0, L.counterY, 960, L.counterTopHeight);
  g.fillStyle(SCENE_COLORS.counterFront).fillRect(0, counterFrontTop, 960, 600 - counterFrontTop);
  g.fillStyle(SCENE_COLORS.neonEdge, 0.9).fillRect(0, L.counterY, 960, 2);
}

function drawNameTag(scene, cx, top, name, style, alpha) {
  const text = scene.add.text(cx, top + COUNTER_LAYOUT.tagHeight / 2, name, style).setOrigin(0.5);
  const width = text.width + 10;
  const tag = scene.add.graphics();
  tag.fillStyle(SCENE_COLORS.tag, 0.92).fillRoundedRect(cx - width / 2, top, width, COUNTER_LAYOUT.tagHeight, 4);
  tag.lineStyle(1, 0xf2f3f8, 0.25).strokeRoundedRect(cx - width / 2, top, width, COUNTER_LAYOUT.tagHeight, 4);
  // 글자 폭을 재려고 글자를 먼저 만들었으므로, 이름표 판 위로 올린다.
  scene.children.bringToTop(text);
  text.setAlpha(alpha);
  tag.setAlpha(alpha);
}

// 우주 재료가 누를 때 내는 빛. Canvas 렌더러에서도 보이도록 재료 색 타원을 겹쳐 그린다.
function drawGlowHalo(scene, cx, baseY, s, color) {
  const halo = scene.add.graphics();
  [[1.5, 0.12], [1.15, 0.18], [0.85, 0.22]].forEach(([scale, alpha]) => {
    halo.fillStyle(color, alpha).fillEllipse(cx, baseY - s / 2, s * scale, s * scale * 1.2);
  });
  return halo.setAlpha(0);
}

/**
 * 선반·카운터와 재료 10개를 그린다.
 * actions: 재료 이름 목록(앞 5개는 선반, 뒤 5개는 카운터). 반환값은 재료 이름 → { container, halo }.
 */
export function drawIngredientCounter(scene, { actions, disabled, hoveredAction, labelStyle, onChoose, onHover }) {
  const L = COUNTER_LAYOUT;
  drawBackdrop(scene);
  const entries = new Map();
  actions.forEach((action, index) => {
    const art = INGREDIENT_ART[action];
    const row = index < 5 ? 0 : 1;
    const x = L.firstX + (index % 5) * L.gapX;
    const size = L.itemSizes[row];
    const baseY = row === 0 ? L.shelfY : L.counterY;
    const halo = art.glows ? drawGlowHalo(scene, x, baseY, size, art.color) : null;
    const item = scene.add.graphics();
    art.draw(item, x, baseY, size, art.color);
    const container = scene.add.container(0, 0, halo ? [halo, item] : [item]).setAlpha(disabled ? DISABLED_ALPHA : 1);
    if (!disabled && action === hoveredAction) container.y = -HOVER_LIFT;
    const tagTop = row === 0 ? L.shelfY + (L.plankHeight - L.tagHeight) / 2 : L.counterY + L.counterTopHeight;
    drawNameTag(scene, x, tagTop, action, labelStyle, disabled ? DISABLED_ALPHA : 1);
    entries.set(action, { container, halo });
    if (disabled) return;
    scene.add.rectangle(x, L.rowCenters[row], L.hitWidth, L.hitHeight, 0x000000, 0)
      .setInteractive({ useHandCursor: true })
      .on('pointerdown', () => onChoose(action))
      .on('pointerover', () => { onHover(action); container.y = -HOVER_LIFT; })
      .on('pointerout', () => { onHover(null); container.y = 0; });
  });
  return entries;
}

// 누른 물건이 들썩이고, 우주 재료는 빛난다. 화면을 다시 그린 뒤에도 이어지도록 지난 시간(elapsedMs)부터 시작한다.
export function playPressEffect(scene, entry, elapsedMs) {
  if (elapsedMs < PRESS_BOUNCE_MS) {
    scene.tweens.addCounter({
      from: elapsedMs / PRESS_BOUNCE_MS, to: 1, duration: PRESS_BOUNCE_MS - elapsedMs,
      onUpdate: (tween) => { entry.container.y = -PRESS_LIFT * Math.sin(tween.getValue() * Math.PI); },
    });
  }
  if (entry.halo && elapsedMs < GLOW_FADE_MS) {
    scene.tweens.addCounter({
      from: 1 - elapsedMs / GLOW_FADE_MS, to: 0, duration: GLOW_FADE_MS - elapsedMs,
      onUpdate: (tween) => { entry.halo.setAlpha(tween.getValue()); },
    });
  }
}

export const PRESS_EFFECT_MS = Math.max(PRESS_BOUNCE_MS, GLOW_FADE_MS);
