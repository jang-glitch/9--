import { GAME_CONFIG } from './config.js';
import { STAGE_DATA } from './stageData.js';

// spec.md '레벨 만드는 방식'의 처음 값이다. 플레이 테스트로 조정한다.
// 레벨 1~3은 stageData.js를 그대로 쓰고, 레벨 4부터 계산식으로 만든다.
export const LAST_LEVEL_ID = 15;
const MENU_ROTATION = ['brownSugar', 'milkTea', 'mangoTea'];
const TIME_ROUNDING_SECONDS = 5;
const FORMULA_SEGMENTS = [
  { from: 4, to: 5, customerCount: (n) => n + 2, intervalSeconds: (n) => 15 - n, successPercent: 100, extraSeconds: 40 },
  { from: 6, to: 10, customerCount: (n) => n + 1, intervalSeconds: (n) => 11 - Math.floor((n - 6) / 2), successPercent: 80, extraSeconds: 45 },
  { from: 11, to: 15, customerCount: (n) => n, intervalSeconds: (n) => 9 - Math.floor((n - 11) / 2), successPercent: 90, extraSeconds: 40 },
];

function createFormulaLevel(id) {
  const segment = FORMULA_SEGMENTS.find((item) => id >= item.from && id <= item.to);
  if (!segment) return undefined;
  const customerCount = segment.customerCount(id);
  const intervalSeconds = segment.intervalSeconds(id);
  const successOrders = Math.ceil((customerCount * segment.successPercent) / 100);
  const rawTimeSeconds = intervalSeconds * (customerCount - 1) + segment.extraSeconds;
  return {
    id,
    timeLimitSeconds: Math.round(rawTimeSeconds / TIME_ROUNDING_SECONDS) * TIME_ROUNDING_SECONDS,
    targetSales: successOrders * GAME_CONFIG.rewards.orderPrice,
    customerCount,
    recipeKeys: Array.from({ length: customerCount }, (_, index) => MENU_ROTATION[index % MENU_ROTATION.length]),
    customerAppearAtSeconds: Array.from({ length: customerCount }, (_, index) => index * intervalSeconds),
  };
}

// spec.md '직급과 레벨': 레벨 5·10을 성공하면 다음 직급으로 승진한다.
const RANKS = [
  { lastLevelId: 5, name: '견습 바텐더' },
  { lastLevelId: 10, name: '바텐더' },
  { lastLevelId: LAST_LEVEL_ID, name: '헤드 바텐더' },
];

export function getRankName(levelId) {
  return RANKS.find((rank) => levelId <= rank.lastLevelId).name;
}

// 이 레벨을 성공하면 오르는 직급. 승진하지 않는 레벨이면 null.
export function getPromotionRankName(levelId) {
  if (levelId >= LAST_LEVEL_ID) return null;
  const nextRankName = getRankName(levelId + 1);
  return nextRankName === getRankName(levelId) ? null : nextRankName;
}

// 레벨 번호 = levelIndex + 1
export function getLevel(levelIndex) {
  return STAGE_DATA[levelIndex] ?? createFormulaLevel(levelIndex + 1);
}
