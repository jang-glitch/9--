// 작업 28-2 '잔에 재료가 쌓이는 모습' — 주문서 오른쪽 잔에 누른 재료가 층층이 쌓인다.
// 색은 진열대 그림과 같은 design.md '재료와 음료의 색'을 쓴다.
import { getIngredientArt } from './ingredientCounter.js';

const GLASS = { top: 250, bottom: 330, topHalf: 30, bottomHalf: 22 };
const GLASS_HEIGHT = GLASS.bottom - GLASS.top;
const ICE = '얼음';
const SHAKE = '셰이크';
const SODA = '탄산수';
// 얼음 조각 자리: [가운데에서 가로 거리, 바닥에서 높이 비율]
const ICE_CUBES = [[-11, 0.32], [5, 0.5], [12, 0.25]];
const ICE_CUBE_SIZE = 9;
// 우주 재료 층 안의 반짝이: [가로 비율(-1~1), 층 안 높이 비율]
const SPARKLES = [[-0.5, 0.3], [0.35, 0.65], [0.05, 0.15]];
const SPARKLE_PERIOD_MS = 1200;

function isLiquid(step) { return step !== ICE && step !== SHAKE; }

function halfWidthAt(y) {
  return GLASS.bottomHalf + (GLASS.topHalf - GLASS.bottomHalf) * ((GLASS.bottom - y) / GLASS_HEIGHT);
}

function fillBand(g, cx, yBottom, yTop, color, alpha) {
  g.fillStyle(color, alpha).fillPoints([
    { x: cx - halfWidthAt(yBottom), y: yBottom }, { x: cx + halfWidthAt(yBottom), y: yBottom },
    { x: cx + halfWidthAt(yTop), y: yTop }, { x: cx - halfWidthAt(yTop), y: yTop },
  ], true);
}

function averageColor(colors) {
  const sum = colors.reduce((total, color) => ({
    r: total.r + ((color >> 16) & 0xff), g: total.g + ((color >> 8) & 0xff), b: total.b + (color & 0xff),
  }), { r: 0, g: 0, b: 0 });
  const n = colors.length;
  return (Math.round(sum.r / n) << 16) | (Math.round(sum.g / n) << 8) | Math.round(sum.b / n);
}

// 누른 재료로 쌓인 층 목록. 셰이크를 누르면 층이 하나로 섞인다.
function buildLayers(selectedSteps, recipe) {
  const liquidCount = Math.max(1, recipe.steps.filter(isLiquid).length);
  const layerHeight = GLASS_HEIGHT / liquidCount;
  const layers = selectedSteps.filter(isLiquid).map((step) => {
    const art = getIngredientArt(step);
    return { color: art.color, glows: Boolean(art.glows), bubbles: step === SODA, height: layerHeight };
  });
  if (!selectedSteps.includes(SHAKE) || layers.length === 0) return layers;
  return [{
    color: recipe.mixedColor ?? averageColor(layers.map((layer) => layer.color)),
    glows: layers.some((layer) => layer.glows),
    bubbles: false,
    height: layers.reduce((total, layer) => total + layer.height, 0),
  }];
}

// 우주 재료 층은 반짝이가 천천히 깜빡인다. 화면을 다시 그려도 깜빡임이 이어지도록 시각으로 위상을 맞춘다.
function addSparkles(scene, cx, yBottom, yTop, offsetY) {
  const phase = (scene.time.now % SPARKLE_PERIOD_MS) / SPARKLE_PERIOD_MS;
  SPARKLES.forEach(([fx, fy], index) => {
    const y = yBottom - (yBottom - yTop) * fy;
    const sparkle = scene.add.star(cx + fx * (halfWidthAt(y) - 5), y + offsetY, 4, 1, 3.5, 0xffffff);
    const offset = index / SPARKLES.length;
    scene.tweens.addCounter({
      from: 0, to: 1, duration: SPARKLE_PERIOD_MS, repeat: -1,
      onUpdate: (tween) => { sparkle.setAlpha(0.25 + 0.75 * Math.abs(Math.sin((tween.getValue() + phase + offset) * Math.PI))); },
    });
  });
}

// bottomY: 잔 아래 끝 높이(첫 화면 대표 칵테일, 29-10 수정). 넘기지 않으면 주문서 옆 자리 그대로다.
export function drawGlass(scene, centerX, selectedSteps, recipe, { bottomY = GLASS.bottom } = {}) {
  // 잔은 주문서 옆 높이로 그리고, 그림 전체를 offsetY만큼 옮긴다.
  const offsetY = bottomY - GLASS.bottom;
  const g = scene.add.graphics().setY(offsetY);
  let yBottom = GLASS.bottom;
  const sparkleBands = [];
  buildLayers(selectedSteps, recipe).forEach((layer) => {
    const yTop = yBottom - layer.height;
    fillBand(g, centerX, yBottom, yTop, layer.color, 0.85);
    if (layer.glows) {
      // 층 윗부분을 밝게 해 은은하게 빛나 보이게 한다.
      fillBand(g, centerX, yTop + Math.min(4, layer.height), yTop, 0xffffff, 0.35);
      sparkleBands.push([yBottom, yTop]);
    }
    if (layer.bubbles) {
      g.lineStyle(1, 0xffffff, 0.8);
      [[-0.4, 0.3], [0.3, 0.6], [-0.05, 0.8]].forEach(([fx, fy]) => {
        const y = yBottom - layer.height * fy;
        g.strokeCircle(centerX + fx * halfWidthAt(y), y, 2);
      });
    }
    yBottom = yTop;
  });
  if (selectedSteps.includes(ICE)) {
    ICE_CUBES.forEach(([dx, heightRatio]) => {
      const y = GLASS.bottom - GLASS_HEIGHT * heightRatio;
      g.fillStyle(0xeaf8ff, 0.85).fillRoundedRect(centerX + dx - ICE_CUBE_SIZE / 2, y - ICE_CUBE_SIZE / 2, ICE_CUBE_SIZE, ICE_CUBE_SIZE, 2);
      g.lineStyle(1, 0x8fd3ff).strokeRoundedRect(centerX + dx - ICE_CUBE_SIZE / 2, y - ICE_CUBE_SIZE / 2, ICE_CUBE_SIZE, ICE_CUBE_SIZE, 2);
    });
  }
  sparkleBands.forEach(([bandBottom, bandTop]) => addSparkles(scene, centerX, bandBottom, bandTop, offsetY));
  scene.add.graphics().setY(offsetY).lineStyle(2, 0xf2f3f8, 0.8).strokePoints([
    { x: centerX - GLASS.topHalf, y: GLASS.top }, { x: centerX + GLASS.topHalf, y: GLASS.top },
    { x: centerX + GLASS.bottomHalf, y: GLASS.bottom }, { x: centerX - GLASS.bottomHalf, y: GLASS.bottom },
  ], true, true);
}
