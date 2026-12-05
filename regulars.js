// spec.md '단골 손님': 이름과 옷 색으로 구분한다.
// 옷 색은 design.md 팔레트(최대 5가지) 안의 네온 하늘색·네온 연두를 쓴다.
export const REGULARS = {
  minsu: { name: '민수', job: '회사원', recipeKey: 'brownSugar', clothesColor: 0x4fd8ff },
  jieun: { name: '지은', job: '대학생', recipeKey: 'milkTea', clothesColor: 0x7cff6b },
};

// 레벨별 첫 손님으로 오는 단골. 같은 레벨 재방문과 레벨 7 이후는 작업 26·27에서 더한다.
const FIRST_CUSTOMER_REGULAR_IDS = { 6: 'minsu' };

export function getRegularForSlot(levelId, customerIndex) {
  if (customerIndex !== 0) return null;
  return REGULARS[FIRST_CUSTOMER_REGULAR_IDS[levelId]] ?? null;
}
