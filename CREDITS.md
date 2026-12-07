# CREDITS — 말해바(Bar)

이 게임에는 외부 이미지 파일과 소리 파일이 없다. 그래픽은 모두 코드로 그리고, 효과음은 모두 코드로 합성한다.

## 그래픽

| 파일(코드 위치) | 쓰임 | 만든 방법 | 출처 | 라이선스 |
|---|---|---|---|---|
| `game.js` `render()` | 화면 그리는 순서(바 배경 → HUD 판 → 간판·손님·카운터 → 주문서·대기열·제조대) | Phaser 3 도형(rectangle)과 `barBackground.js` 그림 | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `game.js` `drawHud()` | 남은 시간·매출·돈·경험치·시급 표시, 매출 진행 막대 | Phaser 3 텍스트와 도형 | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `game.js` `drawSign()` | '말해바(Bar)' 네온 간판 | Phaser 3 텍스트 + 그림자(빛 번짐) 효과 | Claude Code와 함께 작성한 코드 (가상 브랜드명, 실제 상표 아님) | 직접 제작 |
| `game.js` `drawCustomer()`, `drawNameChip()`, `drawReaction()` | 카운터 너머 손님 자리(테두리 없음)의 손님 그림·이름표(이름과 만족도 하트)·주문·반응 말풍선 배치, 반응에 맞는 표정 고르기 | Phaser 3 그래픽·텍스트, `customerFigure.js`·`speechBubble.js`·`barBackground.js` | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `customerFigure.js` `drawCustomerFigure()` | 손님 그림(달걀형 얼굴·귀·목·어깨, 머리 모양 8종, 일반 손님 6가지와 단골 민수·지은 외형, 기본·기쁨·실망 표정) | Phaser 3 그래픽(다각형·원·타원·호·선)으로 코드에서 그림. 이미지 파일 없음 | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `customer-test.html` | 손님 모습 시안(작업 29-7) | Canvas 2D 도형으로 코드에서 그림. 이미지 파일 없음 | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `barBackground.js` `drawBarBack()`, `drawBarCounter()` | 바 배경(벽, 천장 네온 띠, 조명, 둥근 우주 창문과 별·고리 행성·달, 가상 술병 선반)과 바 카운터(손님 쪽 끝선, 바텐더 쪽 윗면) | Phaser 3 그래픽(사각형·원·타원·호·삼각형)으로 코드에서 그려 텍스처로 만듦. 이미지 파일 없음. 술병은 라벨·상표 없는 가상 실루엣 | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `background-test.html` | 바 배경 시안(작업 29-8, 안 1·안 2) | Phaser 3와 게임 모듈로 그린 정지 화면. 이미지 파일 없음 | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `speechBubble.js` `drawSpeechBubble()` | 손님 말풍선(둥근 사각형과 꼬리) | Phaser 3 그래픽(둥근 사각형·삼각형·선)과 텍스트 | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `game.js` `drawOrderCard()` | 현재 주문 카드, 제조 단계 목록 | Phaser 3 그래픽·텍스트 | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `glass.js` `drawGlass()` | 잔 그림과 잔에 쌓이는 재료 층, 얼음 조각, 탄산수 기포, 셰이크로 섞인 색, 우주 재료 층의 반짝이 | Phaser 3 그래픽(다각형·둥근 사각형·원)과 별 도형(star)으로 코드에서 그림. 이미지 파일 없음 | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `serveEffect.js` `playServeEffect()` | 전달 효과('+판매가' 글자가 잔에서 HUD 매출로 날아가고 매출 숫자가 잠깐 커짐, 작업 29-9) | Phaser 3 텍스트와 트윈 | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `game.js` `drawQueue()` | 대기열 손님 카드 | Phaser 3 둥근 사각형·텍스트 | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `game.js` `playButton()`, `roundedPanel()` | 플레이 화면의 전달 버튼, 둥근 패널 | Phaser 3 그래픽(둥근 사각형) | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `ingredientCounter.js` `drawIngredientCounter()` | 제조대 카운터 위 낮은 금속 진열대와 재료 10개(병, 플라스크, 얼음 통, 과일 그릇, 민트 유리병, 주스 팩, 셰이커), 이름표, 우주 재료의 빛 | Phaser 3 그래픽(사각형·둥근 사각형·원·타원·다각형·선)과 텍스트로 코드에서 그림. 이미지 파일 없음 | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `test.html` | 재료 진열 시안(안 1~3) | Canvas 2D 도형으로 코드에서 그림. 이미지 파일 없음 | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `game.js` `drawResult()`, `drawPromotion()`, `drawEnding()` | 결과 화면(성공·실패 안내, 바 업그레이드 버튼), 승진 화면, 바 오너 엔딩 화면 | Phaser 3 도형·텍스트, `playButton()`·`roundedPanel()` | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `style.css` `:root` | 게임 화면 바깥 여백의 남색 배경 | CSS 배경색 | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `store/make-images.html` `drawIcon()` | 원스토어 대표 아이콘 512×512 | 게임 속 잔 모양에 빨대·과일 장식을 더해 Canvas 도형으로 그리고 PNG로 저장 | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `store/make-images.html` `drawGraphic()` | 원스토어 그래픽 이미지 1024×578 | 게임 속 간판 글자·손님·잔 모양을 Canvas 도형과 텍스트로 그리고 PNG로 저장 | Claude Code와 함께 작성한 코드 | 직접 제작 |

## 소리

| 파일(코드 위치) | 쓰임 | 만든 방법 | 출처 | 라이선스 |
|---|---|---|---|---|
| `sfx.js` `playClick()` | 재료 버튼을 누를 때 (0.1초) | Web Audio API 사인파 660Hz 합성 | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `sfx.js` `playSuccess()` | 주문 성공 (0.3초) | Web Audio API 삼각파 880Hz → 1320Hz 두 음 합성 | Claude Code와 함께 작성한 코드 | 직접 제작 |
| `sfx.js` `playMistake()` | 순서가 틀렸을 때 (0.3초) | Web Audio API 삼각파 220Hz → 90Hz 하강음 합성 | Claude Code와 함께 작성한 코드 | 직접 제작 |

## 글꼴 (게임 파일에 포함하지 않음)

| 파일(코드 위치) | 쓰임 | 만든 방법 | 출처 | 라이선스 |
|---|---|---|---|---|
| `game.js` `PLAY_FONT` — Pretendard | 플레이 화면 글자 (기기에 설치된 경우만) | 기존 글꼴 사용, 불러오지 않음 | github.com/orioncactus/pretendard | SIL Open Font License 1.1 |
| `game.js` `PLAY_FONT` — Malgun Gothic | Pretendard가 없을 때 플레이 화면 글자 | 기기 시스템 글꼴 사용 | Windows 시스템 글꼴 | 기기 기본 글꼴(게임에 포함해 배포하지 않음) |

## 그래픽을 그리는 데 쓴 라이브러리

| 파일(코드 위치) | 쓰임 | 만든 방법 | 출처 | 라이선스 |
|---|---|---|---|---|
| `onestore.js` `PHASER_URL` — Phaser 3.80.1 | 위 그래픽을 화면에 그리는 게임 엔진 | CDN에서 불러옴 | cdn.jsdelivr.net/npm/phaser@3.80.1 | MIT 라이선스, phaser.io |
