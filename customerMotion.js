// 손님 움직임(design.md '손님 움직임', 작업 29-11): 새 손님은 카운터 아래에서 올라오고, 전달한 손님은 반응 끝에 흐려진다.
// render()가 다시 그리면 움직임이 멈추므로, 전달 효과처럼 흐른 시간부터 이어 그린다.
export const ENTER_MS = 300;
const ENTER_RISE = 20;
const LEAVE_MS = 300;

const easeOut = (t) => 1 - (1 - t) ** 3;

// figure: 손님 그림(그래픽 한 장). elapsedMs: 손님이 보이기 시작한 뒤 흐른 시간(ENTER_MS보다 작다)
export function playCustomerEnter(scene, figure, elapsedMs) {
  const update = (ms) => {
    const t = easeOut(Math.min(1, ms / ENTER_MS));
    figure.y = ENTER_RISE * (1 - t);
    figure.setAlpha(t);
  };
  update(elapsedMs);
  scene.tweens.addCounter({ from: elapsedMs, to: ENTER_MS, duration: ENTER_MS - elapsedMs, onUpdate: (tween) => update(tween.getValue()) });
}

// parts: 함께 흐려질 손님 그림·이름표. elapsedMs: 반응이 시작된 뒤 흐른 시간, showMs: 반응 전체 시간
export function playCustomerLeave(scene, parts, elapsedMs, showMs) {
  const fadeStart = showMs - LEAVE_MS;
  const update = (ms) => {
    const alpha = ms <= fadeStart ? 1 : Math.max(0, (showMs - ms) / LEAVE_MS);
    parts.forEach((part) => part.setAlpha(alpha));
  };
  update(elapsedMs);
  if (elapsedMs < showMs) {
    scene.tweens.addCounter({ from: elapsedMs, to: showMs, duration: showMs - elapsedMs, onUpdate: (tween) => update(tween.getValue()) });
  }
}
