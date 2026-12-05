// spec.md '기분 주문': 손님이 메뉴 이름 대신 기분이나 오늘 있었던 일을 말한다.
// 대사는 메뉴마다 1줄이며, 메뉴의 어울리는 기분(game-data.js의 mood)과 짝을 이룬다.
export const MOOD_LINES = {
  brownSugar: '하루 종일 회의만 했더니 머리가 멍해. 뭔가 확 바뀌는 게 필요해.',
  milkTea: '나 오늘 드디어 합격했어!',
  mangoTea: '오늘 진짜 되는 일이 하나도 없었어… 좀 위로받고 싶어.',
};

// 레벨별 기분 주문 자리: { 손님 순서(1부터): 정답 메뉴 }.
// 레벨 8~10은 1명, 11~15는 2명. 목표 주문 수 안쪽에 두고 단골 자리(regulars.js)와 겹치지 않게 한다.
const MOOD_ORDER_VISITS = {
  8: { 3: 'brownSugar' },
  9: { 3: 'milkTea' },
  10: { 3: 'mangoTea' },
  11: { 3: 'milkTea', 7: 'mangoTea' },
  12: { 3: 'brownSugar', 8: 'mangoTea' },
  13: { 3: 'mangoTea', 9: 'milkTea' },
  14: { 3: 'milkTea', 10: 'brownSugar' },
  15: { 3: 'mangoTea', 11: 'brownSugar' },
};

// 이 자리가 기분 주문이면 정답 메뉴 키, 아니면 null.
export function getMoodOrderRecipeKey(levelId, customerIndex) {
  return MOOD_ORDER_VISITS[levelId]?.[customerIndex + 1] ?? null;
}
