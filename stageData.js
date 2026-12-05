export const STAGE_DATA = [
  {
    id: 1,
    timeLimitSeconds: 60,
    targetSales: 10,
    customerCount: 1,
    recipeKeys: ['brownSugar'],
    customerAppearAtSeconds: [0],
  },
  {
    id: 2,
    timeLimitSeconds: 60,
    targetSales: 20,
    customerCount: 2,
    recipeKeys: ['brownSugar', 'milkTea'],
    customerAppearAtSeconds: [0, 15],
  },
  {
    id: 3,
    timeLimitSeconds: 70,
    targetSales: 50,
    customerCount: 5,
    recipeKeys: ['brownSugar', 'milkTea', 'mangoTea', 'brownSugar', 'milkTea'],
    customerAppearAtSeconds: [0, 10, 20, 30, 40],
  },
];
