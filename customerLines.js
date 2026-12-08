// spec.md '손님 말풍선과 대사' — 작업 29-4에서 고른 문구.
// 손님은 평범한 사람이고, 대사는 일상적인 말로 쓴다.

// 일반 손님 주문 대사: 메뉴마다 한 줄을 골라 말한다.
const ORDER_LINES = {
  brownSugar: ['은하 토닉 한 잔 주세요.', '시원하게 은하 토닉 하나요!', '퇴근길엔 역시 은하 토닉이죠.'],
  milkTea: ['오로라 스파클 주세요!', '상큼한 걸로… 오로라 스파클이요.', '친구 기다리는 동안 오로라 스파클 하나요.'],
  mangoTea: ['성운 셰이크 하나 부탁해요.', '달달한 성운 셰이크 마시고 싶어요.', '늘 궁금했는데, 성운 셰이크 주세요.'],
};

export const USUAL_ORDER_LINE = '늘 마시던 걸로';

const SUCCESS_LINES = ['고마워요, 덕분에 기운 나요.', '오늘 하루 버틴 보람이 있네요.', '잘 마실게요!'];
const MISTAKE_LINES = ['어? 그건 아닌 것 같은데…', '괜찮아요, 천천히 해 주세요.', '앗, 그 재료는 아니에요!'];
// 단골이 "늘 마시던 걸로" 주문에 성공했을 때만 쓰는 전용 반응.
const REGULAR_USUAL_SUCCESS_LINES = {
  민수: '역시 기억하시네요. 오늘도 고마워요.',
  지은: '제 취향 기억해 주셨네요!',
};
// 기분 주문 손님에게 전달에 성공했을 때 쓰는 전용 반응(작업 29-13). 키는 메뉴의 어울리는 기분(game-data.js의 mood).
const MOOD_SUCCESS_LINES = {
  '기분 전환': ['이제 좀 정신이 드네요.', '머리가 좀 맑아지네요.'],
  축하: ['합격 기념으로 딱이네요!', '오늘은 이걸로 자축할게요.'],
  위로: ['좀 살 것 같네요.', '고마워요. 내일은 좀 낫겠죠.'],
};

function pickOne(lines) {
  return lines[Math.floor(Math.random() * lines.length)];
}

export function pickOrderLine(recipeKey) {
  return pickOne(ORDER_LINES[recipeKey]);
}

export function pickSuccessLine(order) {
  if (order.usualOrder && REGULAR_USUAL_SUCCESS_LINES[order.regularName]) return REGULAR_USUAL_SUCCESS_LINES[order.regularName];
  if (order.moodLine && MOOD_SUCCESS_LINES[order.mood]) return pickOne(MOOD_SUCCESS_LINES[order.mood]);
  return pickOne(SUCCESS_LINES);
}

export function pickMistakeLine() {
  return pickOne(MISTAKE_LINES);
}
