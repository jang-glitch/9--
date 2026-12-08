// 첫 화면(작업 29-10, design.md '첫 화면' 손님 장면형).
// 게임 화면과 같은 바 풍경 위에 단골 민수와 제목 묶음을 놓는다. 시간은 흐르지 않는다.
import { COUNTER_TOP_Y, drawBarBack, drawBarCounter } from './barBackground.js';
import { drawCustomerFigure, getCustomerLook } from './customerFigure.js';
import { drawSpeechBubble } from './speechBubble.js';
import { REGULARS } from './regulars.js';
import { RECIPES } from './game-data.js';
import { drawGlass } from './glass.js';

export const TITLE_TEXT = {
  title: '말해바(Bar)',
  subtitle: '누구든, 언제든 한 잔의 위로가 있는 곳',
  greeting: '오늘도 한 잔 부탁해요!',
  hint: '주문서 순서대로 재료를 눌러 칵테일을 만드세요',
  start: '영업 시작',
};

const TITLE_X = 630;
const TITLE_FONT_SIZE = 56;
// 왼쪽 카운터의 대표 칵테일(29-10 수정, design.md '첫 화면'): 잔 가운데 x와 메뉴
const SHOWCASE_DRINKS = [
  { x: 110, recipeKey: 'brownSugar' },
  { x: 230, recipeKey: 'milkTea' },
  { x: 350, recipeKey: 'mangoTea' },
];
const SHOWCASE = {
  glassBottomY: 520,
  coaster: { y: 521, width: 72, height: 10, color: 0x22263a },
  tag: { top: 534, height: 42, color: 0x141726, nameY: 546, moodY: 564 },
};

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

  drawShowcaseDrinks(scene, font, mutedAlpha);

  // 오른쪽 제목 묶음
  scene.add.text(TITLE_X, 190, TITLE_TEXT.title, scene.playText(TITLE_FONT_SIZE, textColors.player, true))
    .setOrigin(0.5).setShadow(0, 0, textColors.player, 14, false, true);
  scene.add.text(TITLE_X, 250, TITLE_TEXT.subtitle, scene.playText(font.body)).setOrigin(0.5);
  scene.add.text(TITLE_X, 290, statusLine, scene.playText(font.small)).setOrigin(0.5).setAlpha(mutedAlpha);
  scene.playButton(TITLE_X, 430, 200, 56, TITLE_TEXT.start, onStart, false, true);
  scene.add.text(TITLE_X, 482, TITLE_TEXT.hint, scene.playText(font.small)).setOrigin(0.5).setAlpha(mutedAlpha);
}

// 완성된 잔(게임의 잔 그림 그대로) + 잔받침 + 이름표(메뉴 이름, 어울리는 기분). 누를 수 없는 장식이다.
function drawShowcaseDrinks(scene, font, mutedAlpha) {
  const { coaster, tag } = SHOWCASE;
  SHOWCASE_DRINKS.forEach(({ x, recipeKey }) => {
    const recipe = RECIPES[recipeKey];
    scene.add.ellipse(x, coaster.y, coaster.width, coaster.height, coaster.color);
    drawGlass(scene, x, recipe.steps, recipe, { bottomY: SHOWCASE.glassBottomY });
    const name = scene.add.text(x, tag.nameY, recipe.name, scene.playText(font.small)).setOrigin(0.5);
    const mood = scene.add.text(x, tag.moodY, recipe.mood, scene.playText(font.small)).setOrigin(0.5).setAlpha(mutedAlpha);
    const width = Math.max(name.width, mood.width) + 16;
    scene.add.graphics()
      .fillStyle(tag.color, 0.92).fillRoundedRect(x - width / 2, tag.top, width, tag.height, 4)
      .lineStyle(1, 0xf2f3f8, 0.25).strokeRoundedRect(x - width / 2, tag.top, width, tag.height, 4);
    // 글자 폭을 재려고 글자를 먼저 만들었으므로, 이름표 판 위로 올린다.
    scene.children.bringToTop(name);
    scene.children.bringToTop(mood);
  });
}
