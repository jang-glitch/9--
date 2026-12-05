// 손님 말풍선(design.md '말풍선'): 둥근 사각형 + 말하는 손님 쪽 꼬리. 버튼이 아니라서 입력을 막지 않는다.

const PADDING = 7;
const RADIUS = 8;
const TAIL_SIZE = 7;
const FILL_COLOR = 0x2a2f45;

/**
 * area: { left, top, width } 말풍선 바깥 크기. 글자는 폭에 맞춰 줄을 바꾸고, 높이는 글자에 맞춘다.
 * tail: 'left'(왼쪽 손님 쪽으로 꼬리) 또는 'none'(꼬리 없음).
 * 반환값은 말풍선 높이.
 */
export function drawSpeechBubble(scene, { area, text, textStyle, borderColor, tail = 'left' }) {
  const label = scene.add.text(area.left + PADDING, area.top + PADDING, text, {
    ...textStyle, wordWrap: { width: area.width - PADDING * 2, useAdvancedWrap: true },
  });
  const height = label.height + PADDING * 2;
  const bubble = scene.add.graphics();
  bubble.fillStyle(FILL_COLOR).fillRoundedRect(area.left, area.top, area.width, height, RADIUS);
  bubble.lineStyle(2, borderColor).strokeRoundedRect(area.left, area.top, area.width, height, RADIUS);
  if (tail === 'left') {
    const top = { x: area.left + 1, y: area.top + 16 };
    const tip = { x: area.left - TAIL_SIZE, y: area.top + 22 };
    const bottom = { x: area.left + 1, y: area.top + 28 };
    bubble.fillStyle(FILL_COLOR).fillTriangle(top.x, top.y, tip.x, tip.y, bottom.x, bottom.y);
    bubble.lineStyle(2, borderColor).lineBetween(top.x, top.y, tip.x, tip.y).lineBetween(tip.x, tip.y, bottom.x, bottom.y);
  }
  // 글자를 먼저 만들어 높이를 쟀으므로, 말풍선 위로 올린다.
  scene.children.bringToTop(label);
  return height;
}
