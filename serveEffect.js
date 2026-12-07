// 전달 효과(design.md '전달 효과', 작업 29-9): 잔 자리에서 '+판매가'가 떠올라 HUD 매출 쪽으로 날아가고,
// 도착할 무렵 매출 숫자가 잠깐 커졌다 돌아온다.
// render()가 다시 그리면 움직임이 멈추므로, 재료 누름 효과처럼 흐른 시간부터 이어 그린다.
const FLY_MS = 600;
const FADE_FROM = 0.7;
const POP_START_MS = 450;
const POP_MS = 250;
const POP_SCALE = 0.2;
export const SERVE_EFFECT_MS = POP_START_MS + POP_MS;

const easeOut = (t) => 1 - (1 - t) ** 3;

// from·to: 글자가 날아가는 시작·끝 좌표, salesText: HUD 매출 숫자, elapsedMs: 전달한 뒤 흐른 시간(SERVE_EFFECT_MS보다 작다)
export function playServeEffect(scene, { from, to, label, textStyle, salesText, elapsedMs }) {
  const coinText = scene.add.text(from.x, from.y, label, textStyle).setOrigin(0.5);
  const update = (ms) => {
    const fly = Math.min(1, ms / FLY_MS);
    const moved = easeOut(fly);
    coinText.setPosition(from.x + (to.x - from.x) * moved, from.y + (to.y - from.y) * moved);
    coinText.setAlpha(fly < FADE_FROM ? 1 : (1 - fly) / (1 - FADE_FROM));
    const pop = (ms - POP_START_MS) / POP_MS;
    salesText.setScale(pop > 0 && pop < 1 ? 1 + POP_SCALE * Math.sin(pop * Math.PI) : 1);
  };
  update(elapsedMs);
  scene.tweens.addCounter({
    from: elapsedMs, to: SERVE_EFFECT_MS, duration: SERVE_EFFECT_MS - elapsedMs,
    onUpdate: (tween) => update(tween.getValue()),
  });
}
