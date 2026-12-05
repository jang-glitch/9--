export const ACTIONS = [
  '은하수 원액', '성운 원액', '얼음', '토닉워터', '탄산수',
  '라임', '민트', '설탕 시럽', '크랜베리 주스', '셰이크',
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
    steps: ['얼음', '성운 원액', '크랜베리 주스', '라임', '셰이크'],
  },
};
