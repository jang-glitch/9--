import { GAME_CONFIG } from './config.js';
import { RECIPES } from './game-data.js';
import { getMoodOrderRecipeKey } from './moodOrders.js';
import { getRegularVisit } from './regulars.js';
import { STAGE_DATA } from './stageData.js';

// spec.md '레벨 만드는 방식'의 값이다(작업 29-2에서 어렵게 조정한 처음 값). 플레이 테스트로 조정한다.
// 레벨 1~3은 stageData.js를 그대로 쓰고, 레벨 4부터 계산식으로 만든다.
export const LAST_LEVEL_ID = 15;
const MENU_ROTATION = ['brownSugar', 'milkTea', 'mangoTea'];
const TIME_ROUNDING_SECONDS = 5;
// 기준 페이스 P: 숙련자가 한 잔을 만드는 시간(초). 레벨 6(65초, 7건)을 실수 없이 34초 남기고 성공 → 31 ÷ 7.
const STANDARD_PACE_SECONDS = 4.4;
// 레벨 4~5는 손님이 다 오는 시각 + 여유, 레벨 6부터는 '성공 주문 수 × P + 여유'로 제한 시간을 정한다.
const arrivalBasedTime = (extraSeconds) => ({ intervalSeconds, customerCount }) =>
  Math.round((intervalSeconds * (customerCount - 1) + extraSeconds) / TIME_ROUNDING_SECONDS) * TIME_ROUNDING_SECONDS;
// 손님이 실제로 주문하는 메뉴: 단골이면 단골 메뉴, 기분 주문이면 그 정답 메뉴, 아니면 돌아가며 배정한 메뉴.
// game.js도 이 함수로 주문을 만들어, 제한 시간 계산과 실제 주문이 어긋나지 않게 한다.
export function getOrderRecipeKey(levelId, customerIndex, rotationRecipeKey) {
  const visit = getRegularVisit(levelId, customerIndex);
  if (visit) return visit.regular.recipeKey;
  return getMoodOrderRecipeKey(levelId, customerIndex) ?? rotationRecipeKey;
}

function isHiddenOrder(levelId, customerIndex) {
  const visit = getRegularVisit(levelId, customerIndex);
  return visit ? visit.usualOrder : getMoodOrderRecipeKey(levelId, customerIndex) !== null;
}

// 레벨 11~15: 목표 안 재료 수 × 1.2초 + 숨김 주문 수 × 3초 + 여유(19 − n).
const SECONDS_PER_STEP = 1.2;
const SECONDS_PER_HIDDEN_ORDER = 3;
const workloadBasedTime = ({ id, successOrders, recipeKeys }) => {
  let steps = 0;
  let hiddenOrders = 0;
  for (let index = 0; index < successOrders; index += 1) {
    steps += RECIPES[getOrderRecipeKey(id, index, recipeKeys[index])].steps.length;
    if (isHiddenOrder(id, index)) hiddenOrders += 1;
  }
  return Math.round(steps * SECONDS_PER_STEP + hiddenOrders * SECONDS_PER_HIDDEN_ORDER + (19 - id));
};

// extraSeconds는 레벨 번호를 받아 여유 시간(초)을 돌려준다.
const paceBasedTime = (extraSeconds) => ({ id, successOrders }) => Math.round(successOrders * STANDARD_PACE_SECONDS + extraSeconds(id));
const FORMULA_SEGMENTS = [
  { from: 4, to: 5, customerCount: (n) => n + 2, intervalSeconds: () => 8, successPercent: 100, timeLimit: arrivalBasedTime(20) },
  // 등장 간격은 P보다 짧게 해서 대기열이 쌓이게 한다.
  { from: 6, to: 10, customerCount: (n) => n + 2, intervalSeconds: () => 4, successPercent: 100, timeLimit: paceBasedTime(() => 8) },
  // 레벨 11~15는 레벨마다 메뉴 구성과 숨김 주문 수가 달라서, 실제로 할 일로 제한 시간을 정한다.
  { from: 11, to: 15, customerCount: (n) => n + 2, intervalSeconds: (n) => 4 - Math.floor((n - 11) / 3), successPercent: 90, timeLimit: workloadBasedTime },
];

// 레벨 6부터 난이도를 높인다: 대기열이 비어도 다음 손님이 바로 오지 않고, 실수하면 시간도 줄어든다.
const HARD_RULES_FIRST_LEVEL_ID = 6;
const MISTAKE_TIME_PENALTY_SECONDS = 5;

// 대기열이 비었을 때 다음 손님을 바로 부르는지(레벨 1~5만).
export function callsNextCustomerEarly(levelId) {
  return levelId < HARD_RULES_FIRST_LEVEL_ID;
}

export function getMistakeTimePenaltySeconds(levelId) {
  return levelId >= HARD_RULES_FIRST_LEVEL_ID ? MISTAKE_TIME_PENALTY_SECONDS : 0;
}

// 대기 손님(지금 만들고 있는 손님 제외)의 만족도가 1 줄어드는 간격(초). 레벨 1~3에도 쓴다.
const WAITING_SATISFACTION_INTERVALS = [
  { lastLevelId: 5, seconds: 15 },
  { lastLevelId: 10, seconds: 12 },
  { lastLevelId: LAST_LEVEL_ID, seconds: 8 },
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
  const recipeKeys = Array.from({ length: customerCount }, (_, index) => MENU_ROTATION[index % MENU_ROTATION.length]);
  return {
    id,
    timeLimitSeconds: segment.timeLimit({ id, intervalSeconds, customerCount, successOrders, recipeKeys }),
    targetSales: successOrders * GAME_CONFIG.rewards.orderPrice,
    customerCount,
    recipeKeys,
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
