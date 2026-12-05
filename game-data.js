// 제조대 진열 순서: 앞 5개는 뒤쪽 선반의 병, 뒤 5개는 앞쪽 카운터의 물건(ingredientCounter.js).
export const ACTIONS = [
  '은하수 원액', '성운 원액', '토닉워터', '탄산수', '설탕 시럽',
  '얼음', '라임', '민트', '크랜베리 주스', '셰이크',
];

export const RECIPES = {
  brownSugar: {
    name: '은하 토닉',
    mood: '기분 전환',
    steps: ['은하수 원액', '얼음', '토닉워터'],
  },
  milkTea: {
    name: '오로라 스파클',
    mood: '축하',
    steps: ['라임', '민트', '설탕 시럽', '탄산수'],
  },
  mangoTea: {
    name: '성운 셰이크',
    mood: '위로',
    // 셰이크를 누르면 잔의 층이 이 한 가지 색으로 섞인다(design.md '음료 색').
    mixedColor: 0xc9479a,
    steps: ['얼음', '성운 원액', '크랜베리 주스', '라임', '셰이크'],
  },
};
