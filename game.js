import { GAME_CONFIG } from './config.js';
import { ACTIONS, RECIPES } from './game-data.js';
import { buyUpgrade, getMaxSatisfaction, getWageBonus, loadProgress, resetProgress, saveProgress } from './progress.js';
import { callsNextCustomerEarly, getLevel, getOrderRecipeKey, getMistakeTimePenaltySeconds, getPromotionRankName, getRankName, getWaitingSatisfactionIntervalSeconds, LAST_LEVEL_ID } from './levelFormula.js';
import { drawMenuBoard, MENU_BOARD_FIRST_LEVEL_ID } from './menuBoard.js';
import { getRegularVisit } from './regulars.js';
import { drawIngredientCounter, playPressEffect, PRESS_EFFECT_MS } from './ingredientCounter.js';
import { drawGlass } from './glass.js';
import { getMoodOrderRecipeKey, MOOD_LINES } from './moodOrders.js';
import { pickMistakeLine, pickOrderLine, pickSuccessLine, USUAL_ORDER_LINE } from './customerLines.js';
import { drawSpeechBubble } from './speechBubble.js';
import { drawCustomerFigure, getCustomerLook, getGenericLookCount } from './customerFigure.js';
import { COUNTER_TOP_Y, drawBarBack, drawBarCounter } from './barBackground.js';
import { playClick, playMistake, playSuccess } from './sfx.js';
import { playServeEffect, SERVE_EFFECT_MS } from './serveEffect.js';
import { drawTitleScreen } from './titleScreen.js';
import { ENTER_MS, playCustomerEnter, playCustomerLeave } from './customerMotion.js';

const NEON = { background: 0x1e2233, panel: 0x2a2f45, player: 0x4fd8ff, waiting: 0xb57cff, good: 0x7cff6b, bad: 0xff5a36 };
const PLAY_TEXT = { light: '#f2f3f8', dark: '#1e2233', player: '#4fd8ff', good: '#7cff6b', bad: '#ff5a36' };
const PLAY_FONT = { family: 'Pretendard, "Malgun Gothic", sans-serif', big: 32, body: 18, small: 13 };
const MUTED_ALPHA = 0.65;
const LAST_LEVEL_INDEX = LAST_LEVEL_ID - 1;
// spec.md '승진 화면': 승진하는 레벨을 성공했을 때 다음 구간에 새로 나오는 것.
const PROMOTION_NOTES = {
  // 우주 토핑은 작업 30-3에서 적용할 때 이 문구에 다시 넣는다.
  5: '이제 단골손님과 메뉴판이 등장합니다',
  10: '이제 기분 주문 손님이 두 명씩 옵니다',
};
const ENDING_TEXT = {
  title: '축하합니다! 바 오너가 되었습니다',
  // 뜻이 끊기지 않게 정한 자리에서 줄을 바꾼다.
  message: '이제 말해바는 누구든, 언제든\n위로받으러 올 수 있는 모두의 힐링 공간입니다.',
  nextGoal: '다음 목표: 말해바 2호점 오픈!',
};
const SMALL_SIGN_FONT_SIZE = 24;
// HUD(아래 끝 70)와 손님 패널·주문 카드(위 끝 166) 사이, 대기열 카드(왼쪽 끝 675) 왼쪽
const MENU_BOARD_AREA = { left: 172, top: 76, width: 492, height: 86 };
const USUAL_ORDER_TITLE = '"늘 마시던 걸로"';
const MOOD_ORDER_TITLE = '기분 주문';
// 기분 주문 대사: 손님 말풍선에 보여 주고, 대기열 카드에서는 카드 폭에 맞춰 자른다.
const QUEUE_TITLE_MAX_WIDTH = 250;
// 이름표·안내 판 색(design.md '손님 그림' 이름표)
const NAME_CHIP_COLOR = 0x141726;
// 손님 자리(x 51~297, y 168~352, 테두리 없음) 안 배치: 맨 위 반응 말풍선, 왼쪽 카운터 너머 손님과 이름표, 오른쪽 주문 말풍선.
// 손님은 1.4배로 그리고 몸은 카운터 끝선까지 이어 카운터에 가려지게 한다(design.md '손님 그림', 작업 29-8).
const CUSTOMER_LAYOUT = {
  reactionArea: { left: 59, top: 174, width: 230 },
  orderBubbleArea: { left: 150, top: 228, width: 139 },
  figureX: 104, faceY: 262, figureScale: 1.4, nameChipY: 336,
  waitingText: { x: 174, y: 284 },
};
// 전달 성공 반응은 받은 손님만 보이는 짧은 장면이라 1.5초, 틀린 재료 반응은 2초.
const SUCCESS_REACTION_SHOW_MS = 1500;
const MISTAKE_REACTION_SHOW_MS = 2000;
// 화면 전환(design.md '화면 전환', 작업 29-12): 검정에서 0.3초 동안 밝아진다.
const SCREEN_FADE_MS = 300;

// "늘 마시던 걸로"와 기분 주문은 메뉴 이름을 보여 주지 않는다.
function getOrderTitle(order) {
  if (order.usualOrder) return USUAL_ORDER_TITLE;
  if (order.moodLine) return MOOD_ORDER_TITLE;
  return order.name;
}

function isEndingQuery() {
  return new URLSearchParams(window.location.search).get(GAME_CONFIG.startup.endingQueryParameter) === '1';
}

function getQueryStageIndex() {
  const id = Number(new URLSearchParams(window.location.search).get(GAME_CONFIG.startup.stageQueryParameter));
  const index = id - 1;
  return Number.isInteger(id) && getLevel(index) ? index : null;
}

class BubbleTeaScene extends Phaser.Scene {
  create() {
    this.progress = loadProgress();
    this.queryStageIndex = getQueryStageIndex();
    if (isEndingQuery()) {
      // 저장을 바꾸지 않고 엔딩만 보여 준다. "처음부터"를 누를 때만 지금처럼 초기화한다.
      this.showGameComplete();
      return;
    }
    if (this.progress.gameCompleted && this.progress.currentStageIndex < LAST_LEVEL_INDEX) {
      // 레벨 3이 마지막이던 MVP 때 완료한 저장은 레벨 4부터 이어서 한다.
      this.progress.gameCompleted = false;
      this.progress.currentStageIndex += 1;
      saveProgress(this.progress);
    }
    // ?stage=N으로 열면 첫 화면을 건너뛴다.
    if (this.queryStageIndex !== null) {
      this.startLevel(this.queryStageIndex);
      return;
    }
    this.showTitle();
  }

  // 첫 화면(작업 29-10): 시간이 흐르지 않고, '영업 시작'을 누르면 저장된 레벨(다 깬 저장이면 엔딩)로 간다.
  showTitle() {
    if (this.clock) this.clock.remove(false);
    this.clearReaction();
    this.tweens.killAll();
    this.children.removeAll(true);
    drawTitleScreen(this, {
      layout: CUSTOMER_LAYOUT,
      colors: NEON,
      font: PLAY_FONT,
      textColors: PLAY_TEXT,
      mutedAlpha: MUTED_ALPHA,
      statusLine: this.getTitleStatusLine(),
      onStart: () => {
        if (this.progress.gameCompleted) this.showGameComplete();
        else this.startLevel(this.progress.currentStageIndex);
      },
    });
    this.fadeInScreen();
  }

  // 화면 전체(카메라) 효과라 1초마다 다시 그려도 끊기지 않고, 입력을 막지 않는다.
  fadeInScreen() {
    this.cameras.main.fadeIn(SCREEN_FADE_MS, 0, 0, 0);
  }

  // spec.md '첫 화면' 이어서 할 레벨. 레벨 1이고 모은 돈이 없으면 처음으로 본다.
  getTitleStatusLine() {
    const { coins, currentStageIndex, gameCompleted } = this.progress;
    if (gameCompleted) return `바 오너 달성! · 보유 돈 ${coins}코인`;
    const levelId = currentStageIndex + 1;
    if (currentStageIndex === GAME_CONFIG.player.initialStageIndex && coins === GAME_CONFIG.player.initialCoins) {
      return `레벨 ${levelId} · ${getRankName(levelId)}부터 시작합니다`;
    }
    return `레벨 ${levelId} · ${getRankName(levelId)} · 보유 돈 ${coins}코인`;
  }

  showGameComplete() {
    this.levelIndex = LAST_LEVEL_INDEX;
    this.level = getLevel(this.levelIndex);
    this.remainingTime = 0;
    this.sales = this.level.targetSales;
    this.selectedSteps = [];
    this.orders = [];
    this.selectedOrderId = null;
    this.finished = true;
    this.result = { success: true, message: ENDING_TEXT.title };
    this.render();
    this.fadeInScreen();
  }

  startLevel(levelIndex) {
    if (this.clock) this.clock.remove(false);
    this.levelIndex = levelIndex;
    this.level = getLevel(levelIndex);
    this.remainingTime = this.level.timeLimitSeconds;
    // 손님 등장 시각은 실제로 흐른 시간으로 잰다(실수 시간 벌칙이 등장을 앞당기지 않게).
    this.elapsedSeconds = 0;
    this.sales = GAME_CONFIG.player.initialSales;
    this.selectedSteps = [];
    this.feedback = '주문 순서대로 재료를 선택하세요.';
    this.finished = false;
    this.result = null;
    this.lastServeTime = undefined;
    // 손님 칸에 보이는 손님(바뀌면 올라오며 나타난다, 작업 29-11). 주문 번호가 레벨마다 0부터라 레벨을 시작할 때 비운다.
    this.shownCustomerId = null;
    this.clearReaction();
    this.orders = this.level.recipeKeys.map((recipeKey, index) => {
      const visit = getRegularVisit(this.level.id, index);
      const regular = visit?.regular;
      const moodRecipeKey = regular ? null : getMoodOrderRecipeKey(this.level.id, index);
      const orderRecipeKey = getOrderRecipeKey(this.level.id, index, recipeKey);
      const usualOrder = visit?.usualOrder ?? false;
      const moodLine = moodRecipeKey ? MOOD_LINES[moodRecipeKey] : null;
      return {
        id: index,
        ...RECIPES[orderRecipeKey],
        customerName: regular ? `${regular.job} ${regular.name}` : `손님 ${index + 1}`,
        regularName: regular?.name ?? null,
        clothesColor: regular?.clothesColor ?? null,
        // 일반 손님 생김새: 손님 번호 순서로 돌아가며 정한다(단골은 단골 외형).
        lookId: index % getGenericLookCount(),
        usualOrder,
        moodLine,
        // 말풍선 대사는 주문을 만들 때 한 번 골라 둔다(다시 그려도 바뀌지 않게).
        orderLine: usualOrder ? USUAL_ORDER_LINE : moodLine ?? pickOrderLine(orderRecipeKey),
        appearAtSeconds: this.level.customerAppearAtSeconds[index],
        appeared: false,
        served: false,
        waitSeconds: 0,
        maxSatisfaction: getMaxSatisfaction(this.progress),
        satisfaction: getMaxSatisfaction(this.progress),
      };
    });
    this.selectedOrderId = null;
    this.revealDueOrders();
    this.selectFirstAvailableOrder();
    this.render();
    this.clock = this.time.addEvent({ delay: GAME_CONFIG.clock.tickMilliseconds, loop: true, callback: () => this.tick() });
    this.fadeInScreen();
  }

  tick() {
    this.remainingTime -= 1;
    this.elapsedSeconds += 1;
    this.revealDueOrders();
    // 레벨 6부터는 손님이 없는 동안 새 손님이 오면 그 손님을 바로 고른다(레벨 1~5는 원래 바로 불러서 고른다).
    if (!this.isManufacturingLocked()) this.selectFirstAvailableOrder();
    this.updateWaitingSatisfaction();
    if (this.finished) return;
    if (this.remainingTime <= 0) {
      this.remainingTime = 0;
      this.finishLevel(false, '시간이 초과되었습니다.');
      return;
    }
    this.render();
  }

  revealDueOrders() {
    const elapsed = this.elapsedSeconds;
    // 대기열이 꽉 차면 등장 시점이 지난 손님도 자리가 날 때까지 기다린다.
    this.orders.filter((order) => !order.appeared && order.appearAtSeconds <= elapsed)
      .forEach((order) => {
        if (this.getAvailableOrders().length < GAME_CONFIG.customer.maxQueueSize) order.appeared = true;
      });
  }

  revealNextOrder() {
    const next = this.orders.find((order) => !order.appeared);
    if (next) next.appeared = true;
  }

  updateWaitingSatisfaction() {
    const active = this.getSelectedOrder();
    this.getAvailableOrders().forEach((order) => {
      if (order.id === active?.id) return;
      order.waitSeconds += 1;
      if (order.waitSeconds % getWaitingSatisfactionIntervalSeconds(this.level.id) === 0) {
        order.satisfaction -= 1;
        if (order.satisfaction === GAME_CONFIG.customer.failureSatisfaction) {
          this.finishLevel(false, `${order.customerName}의 만족도가 소진되었습니다.`);
        }
      }
    });
  }

  getAvailableOrders() { return this.orders.filter((order) => order.appeared && !order.served); }
  getSelectedOrder() { return this.orders.find((order) => order.id === this.selectedOrderId && !order.served); }
  isManufacturingLocked() { return this.selectedSteps.length > 0; }

  selectFirstAvailableOrder() {
    if (!this.getSelectedOrder()) this.selectedOrderId = this.getAvailableOrders()[0]?.id ?? null;
  }

  selectOrder(orderId) {
    if (this.finished || this.isManufacturingLocked()) return;
    this.selectedOrderId = orderId;
    this.render();
  }

  render() {
    this.tweens.killAll();
    this.children.removeAll(true);
    // 바 뒤쪽 풍경(design.md '바 배경'). 처음 한 번 만든 그림을 놓기만 한다. 카운터는 drawCustomer()에서 손님 다음에 놓는다.
    drawBarBack(this, this.level.id < MENU_BOARD_FIRST_LEVEL_ID);
    this.add.rectangle(480, 35, GAME_CONFIG.canvas.width, 70, NEON.panel);
    this.drawHud();
    this.drawSign();
    this.drawCustomer();
    this.drawOrderCard();
    this.drawQueue();
    this.drawStation();
    this.drawServeEffect();
    if (this.finished) this.drawResult();
  }

  // 전달 효과(작업 29-9): 잔 가운데(drawGlass 자리)에서 HUD 매출 숫자 쪽으로 '+판매가'가 날아간다.
  drawServeEffect() {
    const elapsedMs = this.lastServeTime === undefined ? Infinity : this.time.now - this.lastServeTime;
    if (elapsedMs >= SERVE_EFFECT_MS) return;
    playServeEffect(this, {
      from: { x: 585, y: 290 },
      to: { x: 250, y: 40 },
      label: `+${GAME_CONFIG.rewards.orderPrice}`,
      textStyle: this.playText(PLAY_FONT.body, PLAY_TEXT.good, true),
      salesText: this.salesText,
      elapsedMs,
    });
  }

  drawHud() {
    const label = (x, text) => this.add.text(x, 8, text, this.playText(PLAY_FONT.small)).setAlpha(MUTED_ALPHA);
    label(28, `레벨 ${this.level.id} · ${getRankName(this.level.id)}`);
    this.add.text(28, 24, `${this.remainingTime}초`, this.playText(PLAY_FONT.big, this.remainingTime <= 10 ? PLAY_TEXT.bad : PLAY_TEXT.light, true));
    label(220, '매출 / 목표 (코인)');
    this.salesText = this.add.text(220, 22, `${this.sales} / ${this.level.targetSales}`,this.playText(PLAY_FONT.big, PLAY_TEXT.light, true));
    const salesRatio = Math.min(1, this.sales / this.level.targetSales);
    this.add.rectangle(220, 63, 180, 4, NEON.background).setOrigin(0, 0.5);
    if (salesRatio > 0) this.add.rectangle(220, 63, 180 * salesRatio, 4, NEON.good).setOrigin(0, 0.5);
    label(480, '보유 돈');
    this.add.text(480, 32, `${this.progress.coins} 코인`, this.playText(PLAY_FONT.body, PLAY_TEXT.light, true));
    label(640, '경험치');
    this.add.text(640, 32, `${this.progress.experience}`, this.playText(PLAY_FONT.body, PLAY_TEXT.light, true));
    label(790, '시급 보너스');
    this.add.text(790, 32, `+${getWageBonus(this.progress)}코인`, this.playText(PLAY_FONT.body, PLAY_TEXT.good, true));
  }

  drawSign() {
    if (this.level.id >= MENU_BOARD_FIRST_LEVEL_ID) {
      // 레벨 6부터는 간판을 왼쪽 위로 줄여 옮기고, 간판 오른쪽 가로 띠에 메뉴판을 둔다.
      this.add.text(28, 119, '말해바(Bar)', this.playText(SMALL_SIGN_FONT_SIZE, PLAY_TEXT.player, true))
        .setOrigin(0, 0.5).setShadow(0, 0, PLAY_TEXT.player, 10, false, true);
      drawMenuBoard(this, MENU_BOARD_AREA, {
        panelColor: NEON.panel,
        title: this.playText(PLAY_FONT.small, PLAY_TEXT.light, true),
        steps: this.playText(PLAY_FONT.small),
        stepsAlpha: MUTED_ALPHA,
      });
      return;
    }
    this.add.text(480, 116, '말해바(Bar)', this.playText(PLAY_FONT.big, PLAY_TEXT.player, true))
      .setOrigin(0.5).setShadow(0, 0, PLAY_TEXT.player, 14, false, true);
  }

  drawCustomer() {
    const order = this.getSelectedOrder();
    const L = CUSTOMER_LAYOUT;
    // 그리는 순서: 손님 → 카운터(손님 몸을 가림) → 이름표·말풍선. 반응 말풍선은 맨 나중에 그려 머리 위쪽에 닿아도 위에 보이게 한다.
    // 전달 성공 반응 중에는 방금 받은 손님의 그림·이름·반응만 보인다. 주문서와 제조대는 이미 다음 손님 것이다.
    const servedOrder = this.reaction?.success ? this.reaction.order : null;
    if (servedOrder) {
      this.shownCustomerId = servedOrder.id;
      const figure = this.drawCustomerFigure(servedOrder, 'happy');
      drawBarCounter(this);
      const nameChip = this.drawNameChip(servedOrder, false);
      // 반응 마지막 0.3초 동안 손님 그림과 이름표가 흐려진다. 반응 말풍선은 끝까지 선명하다.
      playCustomerLeave(this, [figure, ...nameChip], this.time.now - this.reaction.time, SUCCESS_REACTION_SHOW_MS);
      this.drawReaction();
      return;
    }
    if (!order) {
      this.shownCustomerId = null;
      drawBarCounter(this);
      this.drawReaction();
      this.drawWaitingText();
      return;
    }
    // 틀린 재료 반응은 틀린 그 손님에게만 실망 표정을 보인다(다른 손님 카드를 골랐으면 기본 표정).
    const mistakeReaction = this.reaction && !this.reaction.success && this.reaction.order.id === order.id;
    const figure = this.drawCustomerFigure(order, mistakeReaction ? 'sad' : 'neutral');
    // 보이는 손님이 바뀌면 손님 그림만 카운터 아래에서 올라온다. 이름표·주문 말풍선은 바로 보인다.
    if (this.shownCustomerId !== order.id) {
      this.shownCustomerId = order.id;
      this.customerEnterTime = this.time.now;
    }
    const enterElapsed = this.time.now - this.customerEnterTime;
    if (enterElapsed < ENTER_MS) playCustomerEnter(this, figure, enterElapsed);
    drawBarCounter(this);
    this.drawNameChip(order, true);
    // 오른쪽 칸: 지금 손님의 주문 말풍선(손님이 지금 손님인 동안 계속 보인다)
    drawSpeechBubble(this, { area: L.orderBubbleArea, text: order.orderLine, textStyle: this.playText(PLAY_FONT.small), borderColor: NEON.waiting, tail: 'left' });
    this.drawReaction();
  }

  // 왼쪽 칸: 카운터 너머 손님(design.md '손님 그림'). expression: 'neutral' | 'happy' | 'sad'
  drawCustomerFigure(order, expression) {
    const L = CUSTOMER_LAYOUT;
    return drawCustomerFigure(this, L.figureX, L.faceY, getCustomerLook(order), expression, { scale: L.figureScale, bodyBottomY: COUNTER_TOP_Y });
  }

  // 손님 가슴 높이의 이름표: "이름 ♥♥♡" 한 줄. 전달 성공 반응 중에는 하트를 뺀다. 판과 글자를 돌려준다(퇴장 때 함께 흐려진다).
  drawNameChip(order, showHearts) {
    const { figureX: x, nameChipY: y } = CUSTOMER_LAYOUT;
    const name = this.add.text(0, y, order.customerName, this.playText(PLAY_FONT.small, PLAY_TEXT.light, true)).setOrigin(0, 0.5);
    const hearts = showHearts
      ? this.add.text(0, y, `${'♥'.repeat(order.satisfaction)}${'♡'.repeat(order.maxSatisfaction - order.satisfaction)}`, this.playText(16, order.satisfaction <= 1 ? PLAY_TEXT.bad : PLAY_TEXT.light)).setOrigin(0, 0.5)
      : null;
    const width = name.width + (hearts ? hearts.width + 8 : 0) + 16;
    const chip = this.add.graphics()
      .fillStyle(NAME_CHIP_COLOR, 0.9).fillRoundedRect(x - width / 2, y - 12, width, 24, 12)
      .lineStyle(1, 0xf2f3f8, 0.25).strokeRoundedRect(x - width / 2, y - 12, width, 24, 12);
    name.setX(x - width / 2 + 8);
    this.children.bringToTop(name);
    if (hearts) {
      hearts.setX(name.x + name.width + 8);
      this.children.bringToTop(hearts);
    }
    return hearts ? [chip, name, hearts] : [chip, name];
  }

  // 손님이 없을 때 안내. 창문 위에서도 읽히게 어두운 판 위에 쓴다.
  drawWaitingText() {
    const { x, y } = CUSTOMER_LAYOUT.waitingText;
    const label = this.add.text(x, y, '다음 손님을\n기다리는 중입니다.', this.playText(PLAY_FONT.body, PLAY_TEXT.light, true)).setOrigin(0.5).setAlign('center');
    this.add.graphics().fillStyle(NAME_CHIP_COLOR, 0.9)
      .fillRoundedRect(x - label.width / 2 - 12, y - label.height / 2 - 8, label.width + 24, label.height + 16, 8);
    this.children.bringToTop(label);
  }

  // 반응 말풍선: 패널 맨 위 칸에 성공 1.5초, 틀림 2초 동안. 게임을 멈추지 않고, 그동안에도 다음 음료를 바로 만들 수 있다.
  drawReaction() {
    if (!this.reaction) return;
    const { speaker, line, success } = this.reaction;
    drawSpeechBubble(this, {
      area: CUSTOMER_LAYOUT.reactionArea, text: `${speaker}: ${line}`, textStyle: this.playText(PLAY_FONT.small),
      borderColor: success ? NEON.good : NEON.bad, tail: 'none',
    });
  }

  // order: 반응하는 손님. 전달 성공이면 반응 동안 그 손님을 손님 패널에 기쁜 표정으로 보여 주고,
  // 틀린 재료면 그 손님이 지금 손님으로 보일 때 실망 표정을 보인다.
  showReaction(order, line, success) {
    this.reactionTimer?.remove(false);
    this.reaction = { speaker: order.customerName, line, success, order, time: this.time.now };
    this.reactionTimer = this.time.delayedCall(success ? SUCCESS_REACTION_SHOW_MS : MISTAKE_REACTION_SHOW_MS, () => {
      this.reaction = null;
      if (!this.finished) this.render();
    });
  }

  clearReaction() {
    this.reactionTimer?.remove(false);
    this.reactionTimer = null;
    this.reaction = null;
  }

  drawOrderCard() {
    const order = this.getSelectedOrder();
    this.roundedPanel(480, 266, 324, 200, NEON.player);
    if (!order) {
      this.add.text(480, 266, '다음 주문 대기 중', this.playText(PLAY_FONT.body, PLAY_TEXT.light, true)).setOrigin(0.5).setAlpha(MUTED_ALPHA);
      return;
    }
    this.add.text(336, 176, '현재 주문', this.playText(PLAY_FONT.small)).setAlpha(MUTED_ALPHA);
    this.add.text(628, 176, `판매가 ${GAME_CONFIG.rewards.orderPrice}코인`, this.playText(PLAY_FONT.small, PLAY_TEXT.good)).setOrigin(1, 0);
    this.add.text(336, 194, getOrderTitle(order), this.playText(PLAY_FONT.body, PLAY_TEXT.light, true));
    // "늘 마시던 걸로"와 기분 주문은 제조 순서를 보여 주지 않는다.
    if (!order.usualOrder && !order.moodLine) order.steps.forEach((step, index) => {
      const done = index < this.selectedSteps.length;
      const current = index === this.selectedSteps.length;
      const color = done ? PLAY_TEXT.good : current ? PLAY_TEXT.player : PLAY_TEXT.light;
      const text = this.add.text(336, 224 + index * 26, `${index + 1}. ${step}${done ? ' ✓' : ''}`, this.playText(PLAY_FONT.body, color, current));
      if (!done && !current) text.setAlpha(MUTED_ALPHA);
    });
    drawGlass(this, 585, this.selectedSteps, order);
  }


  drawQueue() {
    this.add.text(700, 80, '대기열', this.playText(PLAY_FONT.body, PLAY_TEXT.light, true));
    this.getAvailableOrders().forEach((order, index) => {
      const selected = order.id === this.selectedOrderId;
      const y = 140 + index * 78;
      this.roundedPanel(810, y, 270, 66, selected ? NEON.player : NEON.waiting, selected ? 3 : 2);
      const titleStyle = this.playText(PLAY_FONT.body, PLAY_TEXT.light, selected);
      if (order.moodLine) this.addTruncatedQuote(684, y - 24, order.moodLine, titleStyle, QUEUE_TITLE_MAX_WIDTH);
      else this.add.text(684, y - 24, getOrderTitle(order), titleStyle);
      const lowSatisfaction = order.satisfaction <= 1;
      const status = this.add.text(684, y + 6, `${order.customerName} · ♥ ${order.satisfaction}/${order.maxSatisfaction} · 대기 ${order.waitSeconds}초`, this.playText(PLAY_FONT.small, lowSatisfaction ? PLAY_TEXT.bad : PLAY_TEXT.light));
      if (!lowSatisfaction) status.setAlpha(MUTED_ALPHA);
      // 단골 손님은 카드 오른쪽 위에 옷 색을 작게 보여 준다.
      if (order.clothesColor) this.add.circle(926, y - 16, 8, order.clothesColor);
      if (!this.isManufacturingLocked()) {
        this.add.rectangle(810, y, 270, 66, 0x000000, 0).setInteractive({ useHandCursor: true }).on('pointerdown', () => this.selectOrder(order.id));
      }
    });
  }

  drawStation() {
    const order = this.getSelectedOrder();
    const feedback = this.feedback ?? '주문 순서대로 재료를 선택하세요.';
    this.add.text(32, 386, '제조대', this.playText(PLAY_FONT.body, PLAY_TEXT.light, true));
    this.add.text(32, 416, feedback, this.playText(PLAY_FONT.body, feedback.includes('틀') ? PLAY_TEXT.bad : PLAY_TEXT.good));
    this.add.text(32, 450, `선택한 재료: ${this.selectedSteps.length ? this.selectedSteps.join(' → ') : '아직 없음'}`, this.playText(PLAY_FONT.small)).setAlpha(MUTED_ALPHA);
    const counter = drawIngredientCounter(this, {
      actions: ACTIONS,
      disabled: this.finished || !order || this.isDrinkReady(),
      hoveredAction: this.hoveredAction,
      labelStyle: this.playText(PLAY_FONT.small),
      onChoose: (action) => this.chooseStep(action),
      onHover: (action) => { this.hoveredAction = action; },
    });
    const pressElapsed = this.lastPress ? this.time.now - this.lastPress.time : Infinity;
    if (pressElapsed < PRESS_EFFECT_MS) playPressEffect(this, counter.get(this.lastPress.action), pressElapsed);
    this.playButton(755, 530, 160, 54, this.isDrinkReady() ? '손님에게 전달' : '제조 중', () => this.serveOrder(), !this.isDrinkReady() || this.finished, true);
  }

  chooseStep(action) {
    const order = this.getSelectedOrder();
    if (this.finished || !order || this.isDrinkReady()) return;
    playClick();
    this.lastPress = { action, time: this.time.now };
    if (action !== order.steps[this.selectedSteps.length]) {
      playMistake();
      this.selectedSteps = [];
      order.satisfaction -= 1;
      this.showReaction(order, pickMistakeLine(), false);
      const timePenalty = getMistakeTimePenaltySeconds(this.level.id);
      this.remainingTime = Math.max(0, this.remainingTime - timePenalty);
      this.feedback = timePenalty
        ? `순서가 틀렸습니다. 현재 음료를 처음부터 다시 만드세요. (만족도 -1, 시간 -${timePenalty}초)`
        : '순서가 틀렸습니다. 현재 음료를 처음부터 다시 만드세요. (만족도 -1)';
      if (order.satisfaction === GAME_CONFIG.customer.failureSatisfaction) {
        this.finishLevel(false, `${order.customerName}의 만족도가 소진되었습니다.`);
        return;
      }
      if (this.remainingTime === 0) {
        this.finishLevel(false, '시간이 초과되었습니다.');
        return;
      }
    } else {
      this.selectedSteps.push(action);
      this.feedback = this.isDrinkReady() ? '음료가 완성되었습니다. 손님에게 전달하세요!' : `${action}을(를) 넣었습니다.`;
    }
    this.render();
  }

  isDrinkReady() {
    const order = this.getSelectedOrder();
    return order && this.selectedSteps.length === order.steps.length;
  }

  serveOrder() {
    const order = this.getSelectedOrder();
    if (!order || !this.isDrinkReady() || this.finished) return;
    playSuccess();
    this.lastServeTime = this.time.now;
    order.served = true;
    this.showReaction(order, pickSuccessLine(order), true);
    this.sales += GAME_CONFIG.rewards.orderPrice;
    this.progress.coins += GAME_CONFIG.rewards.orderPrice + getWageBonus(this.progress);
    this.progress.experience += GAME_CONFIG.rewards.experiencePerOrder;
    this.selectedSteps = [];
    this.revealDueOrders();
    this.feedback = `${order.customerName} 주문 완료! +${GAME_CONFIG.rewards.orderPrice}코인, 시급 +${getWageBonus(this.progress)}코인, 경험치 +${GAME_CONFIG.rewards.experiencePerOrder}`;
    if (!this.getAvailableOrders().length && callsNextCustomerEarly(this.level.id)) this.revealNextOrder();
    this.selectFirstAvailableOrder();
    saveProgress(this.progress);
    if (this.orders.every((item) => item.served)) {
      this.finishLevel(this.sales >= this.level.targetSales, '모든 주문을 전달했습니다!');
      return;
    }
    if (this.sales >= this.level.targetSales) {
      this.finishLevel(true, '목표 매출을 달성했습니다!');
      return;
    }
    this.render();
  }

  finishLevel(success, message) {
    if (this.finished) return;
    this.finished = true;
    if (this.clock) this.clock.remove(false);
    this.result = { success, message };
    // 승진하는 레벨(5·10)을 성공하면 결과 화면 전에 승진 화면을 먼저 보여 준다.
    this.showingPromotion = success && getPromotionRankName(this.level.id) !== null;
    if (this.queryStageIndex === null && success) {
      this.progress.currentStageIndex = Math.min(this.levelIndex + 1, LAST_LEVEL_INDEX);
      if (this.levelIndex === LAST_LEVEL_INDEX) this.progress.gameCompleted = true;
    }
    if (this.queryStageIndex === null && !success) this.progress.currentStageIndex = this.levelIndex;
    saveProgress(this.progress);
    this.render();
    // 승진 화면과 엔딩만 페이드로 나온다(일반 결과 화면은 그대로).
    if (this.showingPromotion || (success && this.levelIndex === LAST_LEVEL_INDEX)) this.fadeInScreen();
  }

  drawResult() {
    const { success, message } = this.result;
    if (success && this.levelIndex === LAST_LEVEL_INDEX) {
      this.drawEnding();
      return;
    }
    if (this.showingPromotion) {
      this.drawPromotion();
      return;
    }
    // 승진·엔딩 화면처럼 뒤 게임 화면을 거의 다 가리고, 가운데 결과 창 안에 모든 글자와 버튼을 둔다.
    this.add.rectangle(480, 300, 960, 600, NEON.background, 0.98);
    this.roundedPanel(480, 300, 520, 440, success ? NEON.good : NEON.bad);
    this.add.text(480, 125, success ? '레벨 성공!' : '레벨 실패', this.playText(PLAY_FONT.big, success ? PLAY_TEXT.good : PLAY_TEXT.bad, true)).setOrigin(0.5);
    this.add.text(480, 170, message, this.playText(PLAY_FONT.body)).setOrigin(0.5);
    this.add.text(480, 203, `보유 돈 ${this.progress.coins} · 경험치 ${this.progress.experience}`, this.playText(PLAY_FONT.body)).setOrigin(0.5).setAlpha(MUTED_ALPHA);
    this.add.text(480, 250, '바 업그레이드', this.playText(PLAY_FONT.body, PLAY_TEXT.light, true)).setOrigin(0.5);
    GAME_CONFIG.upgrades.forEach((upgrade, index) => {
      const purchased = this.progress.purchasedUpgradeIds.includes(upgrade.id);
      const label = purchased ? `${upgrade.name} · 구매 완료` : `${upgrade.name} · ${upgrade.cost}코인`;
      this.playButton(480, 292 + index * 46, 300, 38, label, () => this.purchaseUpgrade(upgrade.id), purchased || this.progress.coins < upgrade.cost, false);
    });
    const isLast = this.levelIndex === LAST_LEVEL_INDEX;
    const nextLabel = success && !isLast ? '다음 레벨' : success ? '새 게임' : '다시 도전';
    this.playButton(480, 462, 220, 54, nextLabel, () => this.continueFromResult(success, isLast), false, true);
  }

  purchaseUpgrade(id) {
    if (buyUpgrade(this.progress, id)) this.render();
  }

  drawPromotion() {
    const rankChange = `${getRankName(this.level.id)} → ${getPromotionRankName(this.level.id)}`;
    this.add.rectangle(480, 300, 960, 600, NEON.background, 0.98);
    this.add.text(480, 200, '승진!', this.playText(PLAY_FONT.big, PLAY_TEXT.player, true)).setOrigin(0.5);
    this.add.text(480, 260, rankChange, this.playText(PLAY_FONT.body, PLAY_TEXT.good, true)).setOrigin(0.5);
    this.add.text(480, 310, PROMOTION_NOTES[this.level.id] ?? '', this.playText(PLAY_FONT.body)).setOrigin(0.5);
    this.playButton(480, 400, 200, 54, '계속', () => {
      this.showingPromotion = false;
      this.render();
    }, false, true);
  }

  // spec.md '엔딩': 레벨 15를 성공하면 바 오너가 되는 한 화면. "처음부터"는 저장을 초기화하고 첫 화면으로 간다.
  drawEnding() {
    // 뒤 게임 화면의 글자가 비치지 않도록 거의 불투명하게 가린다.
    this.add.rectangle(480, 300, 960, 600, NEON.background, 0.98);
    this.add.text(480, 200, ENDING_TEXT.title, this.playText(PLAY_FONT.big, PLAY_TEXT.player, true)).setOrigin(0.5);
    this.add.text(480, 275, ENDING_TEXT.message, { ...this.playText(PLAY_FONT.body), align: 'center' }).setOrigin(0.5);
    this.add.text(480, 345, ENDING_TEXT.nextGoal, this.playText(PLAY_FONT.body, PLAY_TEXT.good, true)).setOrigin(0.5);
    this.playButton(480, 430, 200, 54, '처음부터', () => this.continueFromResult(true, true), false, true);
  }

  continueFromResult(success, isLast) {
    if (success && isLast) {
      this.progress = resetProgress();
      this.queryStageIndex = null;
      this.showTitle();
      return;
    }
    this.startLevel(success ? this.levelIndex + 1 : this.levelIndex);
  }


  roundedPanel(x, y, width, height, strokeColor, strokeWidth = 2) {
    return this.add.graphics()
      .fillStyle(NEON.panel).fillRoundedRect(x - width / 2, y - height / 2, width, height, 8)
      .lineStyle(strokeWidth, strokeColor).strokeRoundedRect(x - width / 2, y - height / 2, width, height, 8);
  }

  playButton(x, y, width, height, label, handler, disabled, primary) {
    const left = x - width / 2;
    const top = y - height / 2;
    const shape = this.add.graphics();
    const filled = primary && !disabled;
    if (filled) {
      shape.fillStyle(NEON.player).fillRoundedRect(left, top, width, height, 8);
    } else {
      shape.fillStyle(NEON.background).fillRoundedRect(left, top, width, height, 8);
      shape.lineStyle(2, NEON.player, disabled ? 0.3 : 1).strokeRoundedRect(left, top, width, height, 8);
    }
    const text = this.add.text(x, y, label, this.playText(PLAY_FONT.body, filled ? PLAY_TEXT.dark : PLAY_TEXT.light, true)).setOrigin(0.5);
    text.setScale(Math.min(1, (width - 12) / text.width));
    if (disabled) {
      text.setAlpha(0.4);
      return;
    }
    this.add.rectangle(x, y, width, height, 0x000000, 0).setInteractive({ useHandCursor: true }).on('pointerdown', handler);
  }

  // 따옴표로 감싼 문장이 maxWidth를 넘으면 뒤를 잘라 "…"를 붙인다.
  addTruncatedQuote(x, y, sentence, style, maxWidth) {
    const label = this.add.text(x, y, `"${sentence}"`, style);
    for (let length = sentence.length - 1; length > 0 && label.width > maxWidth; length -= 1) {
      label.setText(`"${sentence.slice(0, length).trimEnd()}…"`);
    }
    return label;
  }

  playText(size, color = PLAY_TEXT.light, bold = false) { return { fontFamily: PLAY_FONT.family, fontSize: `${size}px`, color, fontStyle: bold ? 'bold' : 'normal' }; }
}

export const game = new Phaser.Game({ type: Phaser.CANVAS, parent: 'game', width: GAME_CONFIG.canvas.width, height: GAME_CONFIG.canvas.height, backgroundColor: '#f7f1eb', scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH }, scene: BubbleTeaScene });
