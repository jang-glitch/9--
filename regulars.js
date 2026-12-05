// spec.md '단골 손님': 이름과 옷 색으로 구분한다.
// 옷 색은 design.md '손님 그림' 색이다(민수는 넥타이 하늘색, 지은은 후드티 차분한 연두). 대기열 카드 색 점에 쓴다.
export const REGULARS = {
  minsu: { name: '민수', job: '회사원', recipeKey: 'brownSugar', clothesColor: 0x4fd8ff },
  jieun: { name: '지은', job: '대학생', recipeKey: 'milkTea', clothesColor: 0x9cbf86 },
};

// 레벨별 단골 자리. customerNumber는 1부터 센 손님 순서다.
// 목표 매출에 도달하면 레벨이 바로 끝나므로 "늘 마시던 걸로"(usualOrder) 자리는 목표 주문 수 안쪽에 둔다.
const REGULAR_VISITS = {
  6: [
    { customerNumber: 1, regularId: 'minsu', usualOrder: false },
    { customerNumber: 6, regularId: 'minsu', usualOrder: true },
  ],
  7: [
    { customerNumber: 1, regularId: 'jieun', usualOrder: false },
    { customerNumber: 5, regularId: 'minsu', usualOrder: true },
    { customerNumber: 7, regularId: 'jieun', usualOrder: true },
  ],
};

// 레벨 8부터: 짝수 레벨은 민수, 홀수 레벨은 지은이 한 번 "늘 마시던 걸로"로 온다.
// 값은 손님 순서이며, 목표 주문 수의 약 2/3 지점(목표보다 3~5건 앞)이다.
const ALTERNATING_USUAL_ORDER_NUMBERS = { 8: 5, 9: 5, 10: 6, 11: 6, 12: 7, 13: 8, 14: 8, 15: 9 };

function getVisits(levelId) {
  const customerNumber = ALTERNATING_USUAL_ORDER_NUMBERS[levelId];
  if (!customerNumber) return REGULAR_VISITS[levelId] ?? [];
  return [{ customerNumber, regularId: levelId % 2 === 0 ? 'minsu' : 'jieun', usualOrder: true }];
}

// 이 자리에 오는 단골과 "늘 마시던 걸로" 여부. 단골 자리가 아니면 null.
export function getRegularVisit(levelId, customerIndex) {
  const visit = getVisits(levelId).find((item) => item.customerNumber === customerIndex + 1);
  return visit ? { regular: REGULARS[visit.regularId], usualOrder: visit.usualOrder } : null;
}
