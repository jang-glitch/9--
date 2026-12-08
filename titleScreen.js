// 첫 화면(작업 29-10, design.md '첫 화면' 손님 장면형).
// 게임 화면과 같은 바 풍경 위에 단골 민수와 제목 묶음을 놓는다. 시간은 흐르지 않는다.
import { COUNTER_TOP_Y, drawBarBack, drawBarCounter } from './barBackground.js';
import { drawCustomerFigure, getCustomerLook } from './customerFigure.js';
import { drawSpeechBubble } from './speechBubble.js';
import { REGULARS } from './regulars.js';

export const TITLE_TEXT = {
  title: '말해바(Bar)',
  subtitle: '누구든, 언제든 한 잔의 위로가 있는 곳',
  greeting: '오늘도 한 잔 부탁해요!',
  hint: '주문서 순서대로 재료를 눌러 칵테일을 만드세요',
  start: '영업 시작',
};

const TITLE_X = 630;
const TITLE_FONT_SIZE = 56;

/**
 * scene: 게임 장면(playText, playButton, drawNameChip을 그대로 쓴다).
 * layout: 게임의 손님 자리 좌표(CUSTOMER_LAYOUT). colors: { panel, waiting }. statusLine: 이어서 할 레벨 문구.
 */
export function drawTitleScreen(scene, { layout, colors, font, textColors, mutedAlpha, statusLine, onStart }) {
  drawBarBack(scene, true);
  // HUD는 그리지 않고 HUD 판과 같은 색의 띠만 둔다.
  scene.add.rectangle(480, 35, 960, 70, colors.panel);

  // 왼쪽 손님 장면: 게임의 손님 자리와 같은 좌표에 기쁜 표정의 민수.
  const minsu = REGULARS.minsu;
  drawCustomerFigure(scene, layout.figureX, layout.faceY, getCustomerLook({ regularName: minsu.name }), 'happy', { scale: layout.figureScale, bodyBottomY: COUNTER_TOP_Y });
  drawBarCounter(scene);
  scene.drawNameChip({ customerName: `${minsu.job} ${minsu.name}` }, false);
  drawSpeechBubble(scene, { area: layout.orderBubbleArea, text: TITLE_TEXT.greeting, textStyle: scene.playText(font.small), borderColor: colors.waiting, tail: 'left' });

  // 오른쪽 제목 묶음
  scene.add.text(TITLE_X, 190, TITLE_TEXT.title, scene.playText(TITLE_FONT_SIZE, textColors.player, true))
    .setOrigin(0.5).setShadow(0, 0, textColors.player, 14, false, true);
  scene.add.text(TITLE_X, 250, TITLE_TEXT.subtitle, scene.playText(font.body)).setOrigin(0.5);
  scene.add.text(TITLE_X, 290, statusLine, scene.playText(font.small)).setOrigin(0.5).setAlpha(mutedAlpha);
  scene.playButton(TITLE_X, 430, 200, 56, TITLE_TEXT.start, onStart, false, true);
  scene.add.text(TITLE_X, 482, TITLE_TEXT.hint, scene.playText(font.small)).setOrigin(0.5).setAlpha(mutedAlpha);
}
