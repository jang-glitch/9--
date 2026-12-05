export const GAME_CONFIG = {
  canvas: {
    width: 960,
    height: 600,
  },
  clock: {
    tickMilliseconds: 1000,
  },
  player: {
    initialStageIndex: 0,
    initialCoins: 0,
    initialExperience: 0,
    initialSales: 0,
  },
  startup: {
    stageQueryParameter: 'stage',
    // 디버그·시연용: ?ending=1이면 레벨 없이 바로 엔딩 화면을 보여 준다(저장은 바꾸지 않음).
    endingQueryParameter: 'ending',
  },
  customer: {
    initialSatisfaction: 3,
    failureSatisfaction: 0,
    waitingSatisfactionIntervalSeconds: 20,
    maxQueueSize: 5,
  },
  rewards: {
    orderPrice: 10,
    experiencePerOrder: 5,
    initialWageBonus: 1,
  },
  storage: {
    progressKey: 'bubble-tea-store-progress',
  },
  upgrades: [
    { id: 'teaBase', name: '프리미엄 셰이커', cost: 15, wageBonus: 1 },
    { id: 'seating', name: '바 좌석 확장', cost: 30, satisfactionBonus: 1 },
    { id: 'renewal', name: '바 리뉴얼', cost: 50, wageBonus: 2 },
  ],
};
