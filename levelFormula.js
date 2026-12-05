import { GAME_CONFIG } from './config.js';
import { STAGE_DATA } from './stageData.js';

// spec.md '레벨 만드는 방식'의 값이다(작업 29-2에서 어렵게 조정한 처음 값). 플레이 테스트로 조정한다.
// 레벨 1~3은 stageData.js를 그대로 쓰고, 레벨 4부터 계산식으로 만든다.
export const LAST_LEVEL_ID = 15;
const MENU_ROTATION = ['brownSugar', 'milkTea', 'mangoTea'];
const TIME_ROUNDING_SECONDS = 5;
const FORMULA_SEGMENTS = [
  { from: 4, to: 5, customerCount: (n) => n + 2, intervalSeconds: () => 8, successPercent: 100, extraSeconds: 20 },
  { from: 6, to: 10, customerCount: (n) => n + 2, intervalSeconds: (n) => 7 - Math.floor((n - 6) / 2), successPercent: 85, extraSeconds: 15 },
  { from: 11, to: 15, customerCount: (n) => n + 2, intervalSeconds: (n) => 5 - Math.floor((n - 11) / 3), successPercent: 85, extraSeconds: 20 },
];

// 대기 손님(지금 만들고 있는 손님 제외)의 만족도가 1 줄어드는 간격(초). 레벨 1~3에도 쓴다.
const WAITING_SATISFACTION_INTERVALS = [
  { lastLevelId: 5, seconds: 15 },
  { lastLevelId: 10, seconds: 12 },
  { lastLevelId: LAST_LEVEL_ID, seconds: 10 },
];

export function getWaitingSatisfactionIntervalSeconds(levelId) {
  return WAITING_SATISFACTION_INTERVALS.find((item) => levelId <= item.lastLevelId).seconds;
}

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
