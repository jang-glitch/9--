import { RECIPES } from './game-data.js';

// spec.md '메뉴판': 레벨 6부터 메뉴 이름·어울리는 기분·제조 순서를 작게 보여 준다.
export const MENU_BOARD_FIRST_LEVEL_ID = 6;

const PADDING = 8;
const LINE_SPACING = 2;
const NO_BREAK_SPACE = ' ';

// 재료 이름 중간에서는 줄을 바꾸지 않고, 화살표 뒤에서만 줄을 바꾼다.
function formatSteps(steps) {
  return steps.map((step) => step.replaceAll(' ', NO_BREAK_SPACE)).join(`${NO_BREAK_SPACE}→ `);
}

export function drawMenuBoard(scene, area, styles) {
  const { left, top, width, height } = area;
  scene.add.graphics().fillStyle(styles.panelColor).fillRoundedRect(left, top, width, height, 8);
  const recipes = Object.values(RECIPES);
  const columnWidth = (width - PADDING) / recipes.length;
  recipes.forEach((recipe, index) => {
    const x = left + PADDING + index * columnWidth;
    const title = scene.add.text(x, top + PADDING, `${recipe.name} · ${recipe.mood}`, styles.title);
    scene.add.text(x, title.y + title.height + LINE_SPACING, formatSteps(recipe.steps), {
      ...styles.steps,
      wordWrap: { width: columnWidth - PADDING },
      lineSpacing: LINE_SPACING,
    }).setAlpha(styles.stepsAlpha);
  });
}
