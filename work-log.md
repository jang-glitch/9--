2026-11-24 / 현재 폴더의 Markdown 문서 구조 파악 / prompt.txt, work-log.md / 명세·디자인·작업 지침을 읽어 프로젝트 구조를 요약했다.
2026-11-24 / 손님 1명 등장 및 주문 표시 프로토타입 / index.html, style.css, game.js, prompt.txt, work-log.md / Phaser 도형과 텍스트만으로 손님과 고정 주문서를 표시해 단일 MVP 항목을 구현했다.
2026-11-24 / 플레이 가능한 버블티 매장 프로토타입 완성 / index.html, style.css, game.js, game-data.js, prompt.txt, work-log.md / 2개 레벨의 주문 제조·전달·보상·대기열·성공 및 실패 흐름을 고정 수치로 구현했다.
2026-11-25 / VS Code Go Live 미표시 원인 확인 / prompt.txt, work-log.md / 화면 상태에서 Live Server 확장이 설치되어 있지 않음을 확인했다.
2026-11-25 / VS Code Go Live 미표시 재확인 / prompt.txt, work-log.md / Live Server 확장 창이 열려 있고 VS Code 상태 표시줄이 숨겨져 있음을 확인했다.
2026-11-25 / Phaser 검은 화면 수정 / game.js, prompt.txt, work-log.md / CDN은 정상 응답하므로 WebGL 호환성 문제를 피하기 위해 Canvas 렌더러로 전환했다.
2026-11-25 / Phaser 장면 생성 오류 수정 / game.js, work-log.md / 브라우저 콘솔의 Arc API 오류에 맞춰 지원되지 않는 setLineWidth 호출을 setStrokeStyle로 교체했다.
2026-11-25 / MVP 구현 상태 점검 / prompt.txt, work-log.md / 명세의 MVP 항목을 현재 코드와 대조해 완료·부분 완료·미구현을 구분했다.
2026-11-25 / 화면 기준 명세 확정 / spec (1).md, prompt.txt, work-log.md / 사용자 협의에 따라 MVP 화면 기준을 PC 가로형으로 통일했다.
2026-11-25 / MVP 레벨 수 확정 / spec (1).md, prompt.txt, work-log.md / 사용자 협의에 따라 프로토타입 기본 진행 구조를 3개 레벨로 확장했다.
2026-11-25 / MVP 레벨 규칙 확정 / spec (1).md, prompt.txt, work-log.md / 사용자 승인에 따라 3개 레벨의 시간·목표 매출·주문 수·레시피를 명세화했다.
2026-11-25 / MVP 레시피 규칙 확정 / spec (1).md, prompt.txt, work-log.md / 사용자 승인에 따라 레시피별 제조 순서와 난이도 증가 단계를 명세화했다.
2026-11-25 / 성장·성공·실패 규칙 명세화 / spec (1).md, prompt.txt, work-log.md / 사용자 협의에 따라 매장 업그레이드·시급·승진·누적 진행과 매출·만족도 기반 성공 및 실패 조건을 반영했다.
2026-11-25 / MVP 승진 범위 조정 / spec (1).md, prompt.txt, work-log.md / 사용자 승인에 따라 3개 MVP 레벨을 알바 초반 구간으로 한정하고 실제 승진을 이후 신규 레벨로 분리했다.
2026-11-25 / 시급 보상 방식 확정 / spec (1).md, prompt.txt, work-log.md / 주문마다 시급 보너스를 즉시 지급해 업그레이드 효과와 보상 피드백을 강화하도록 명세화했다.
2026-11-25 / MVP 매장 업그레이드 확정 / spec (1).md, prompt.txt, work-log.md / 사용자 승인에 따라 초기 시급 보너스와 선택형 업그레이드 3종의 비용·효과를 명세화했다.
2026-11-25 / 업그레이드 구매 시점 확정 / spec (1).md, prompt.txt, work-log.md / 사용자 승인에 따라 업그레이드를 레벨 종료 결과 화면에서 구매하고 다음 레벨부터 적용하도록 명세화했다.
2026-11-25 / 매출·보유 돈 계산 기준 확정 / spec (1).md, prompt.txt, work-log.md / 사용자 승인에 따라 목표 매출은 음료 판매가만, 업그레이드용 보유 돈은 판매가와 시급 보너스 합계로 계산하도록 명세화했다.
2026-11-25 / 만족도 감소 기준 확정 / prompt.txt, work-log.md / 사용자 승인에 따라 만족도 3 시작과 오입력 1회당 만족도 1 감소 규칙을 확정했다.
2026-11-25 / 개별 손님 만족도 확정 / spec (1).md, prompt.txt, work-log.md / 사용자 승인에 따라 손님별 만족도와 한 명의 만족도 0에도 실패하는 규칙을 명세화했다.
2026-11-25 / 대기열 만족도 감소 규칙 확정 / spec (1).md, prompt.txt, work-log.md / 사용자 승인에 따라 대기 손님만 20초마다 만족도가 1 감소하도록 명세화했다.
2026-11-25 / 손님 순차 등장 방식 확정 / spec (1).md, prompt.txt, work-log.md / 사용자 승인에 따라 첫 손님 이후의 대기 손님을 시간 간격으로 순차 등장시키도록 명세화했다.
2026-11-25 / 레벨별 손님 등장 시점 확정 / spec (1).md, prompt.txt, work-log.md / 사용자 승인에 따라 3개 레벨의 손님 등장 시점을 초 단위로 명세화했다.
2026-11-25 / 대기열 손님 선택 규칙 확정 / spec (1).md, prompt.txt, work-log.md / 사용자 승인에 따라 제조 전 자유 선택과 제조 시작 후 주문 전환 제한 규칙을 명세화했다.
2026-11-25 / MVP 음료 판매가 확정 / spec (1).md, prompt.txt, work-log.md / 사용자 승인에 따라 모든 MVP 음료의 판매가를 10코인으로 통일하고 목표 매출과 주문 수의 대응을 명시했다.
2026-11-25 / 실패 후 업그레이드 구매 규칙 확정 / spec (1).md, prompt.txt, work-log.md / 사용자 승인에 따라 레벨 실패 결과 화면에서도 누적 보상으로 업그레이드를 구매할 수 있도록 명세화했다.
2026-11-25 / 경험치 보상 규칙 확정 / spec (1).md, prompt.txt, work-log.md / 사용자 승인에 따라 주문 성공당 경험치 5를 지급하고 MVP 승진 진행도 표시용으로 누적하도록 명세화했다.
2026-11-25 / 게임 피드백 표시 방식 확정 / spec (1).md, prompt.txt, work-log.md / 사용자 승인에 따라 HUD와 손님 카드에 표시할 진행·성장·대기 정보를 명세화했다.
2026-11-25 / MVP 작업 목록 재작성 / tasks.md, work-log.md / 최신 명세와 현재 구현을 대조해 완료 기반 기능과 검증 가능한 후속 작업을 분리했다.
2026-11-25 / 레벨 1 데이터 명세 반영 / stageData.js, config.js, game-data.js, game.js, tasks.md, prompt.txt, work-log.md / 첫 미완료 작업을 완료하고 스테이지·공통 규칙 수치를 데이터 파일로 분리했다.
2026-11-25 / 레벨 2 순차 손님 등장 구현 / game.js, tasks.md, prompt.txt, work-log.md / 레벨 데이터의 등장 시점에 따라 손님을 추가하고 주문 공백 상태를 처리했다.
2026-11-25 / 빠른 주문 처리 시 손님 조기 등장 / game.js, prompt.txt, work-log.md / 현재 등장한 주문을 모두 처리하면 다음 예약 손님을 즉시 대기열에 추가하도록 조정했다.
2026-11-25 / 레벨 3 및 직접 시작 주소 구현 / config.js, game-data.js, game.js, tasks.md, prompt.txt, work-log.md / 망고티 5단계 레시피와 레벨 3 데이터 흐름을 반영하고 URL 쿼리로 스테이지를 직접 시작하게 했다.
2026-11-25 / 스테이지 주문 구성 조정 / stageData.js, spec (1).md, tasks.md, prompt.txt, work-log.md / 사용자 의도에 따라 스테이지 2를 두 메뉴·두 손님으로 조정하고 스테이지 3의 세 메뉴 순환 구성을 명시했다.
2026-11-25 / 남은 MVP 기능 구현 / config.js, game-data.js, progress.js, game.js, tasks.md, prompt.txt, work-log.md / 개별 손님 관리·대기열·만족도·보상·상점·누적 저장·3레벨 완료 흐름을 구현했다.
2026-11-25 17:06 / 출시 항목 추가 / spec (1).md, prompt.txt, work-log.md / 사용자 요청에 따라 기존 내용은 그대로 두고 명세 끝에 배포·SDK·광고·결제 방침을 추가했다.
2026-11-25 17:20 / 원스토어 SDK 연동 변경안 작성 / prompt.txt, work-log.md / 공식 문서 확인 후 코드 수정 전에 변경 계획만 제시했다.
2026-11-25 17:35 / 원스토어 웹게임 SDK 기본 연동 / onestore.js, index.html, game.js, work-log.md / 승인된 변경안대로 SDK 초기화 후 Phaser와 게임을 불러오고, 원스토어 앱에서만 진행률·시작 알림과 pause/resume을 처리했다.
2026-11-25 17:45 / GitHub Pages 실행 문제 조사 / prompt.txt, work-log.md / 배포 파일·응답 헤더·SDK 동작을 확인했으나 재현할 원인을 찾지 못해 증상 확인을 요청했다.
2026-11-25 17:50 / 콘솔 오류 원인 확인 / prompt.txt, work-log.md / 브라우저가 export 추가 전 game.js 캐시를 쓴 것으로 판단해 코드 수정 없이 강력 새로고침을 안내했다.
2026-11-25 17:55 / 배포된 game.js 확인 / prompt.txt, work-log.md / 서버에는 export가 있는 새 파일이 있어 사용자 브라우저 캐시 문제로 판단했다.
2026-11-28 18:10 / 화면 비율 유지 확대·축소 및 가운데 정렬 / game.js, style.css, prompt.txt, work-log.md / 명세의 비율 유지 항목에 맞춰 Phaser Scale FIT·CENTER_BOTH를 쓰고, 창 전체를 쓰도록 제목을 숨기고 고정 폭을 제거했다. 캔버스 테두리는 클릭 좌표 어긋남을 막기 위해 제거했다.
2026-11-28 18:20 / 화면 비율 유지 동작 확인 / prompt.txt, work-log.md / 사용자가 Live Server에서 비율 유지·클릭·1~3레벨 진행을 확인해 추가 수정 없이 마무리했다.
2026-11-28 18:40 / 컨셉을 칵테일 바 '말해바(Bar)'로 변경 / spec.md, design.md, prompt.txt, work-log.md / 승인된 '지금 → 바꾼 뒤' 목록대로 이름·소재·직급·레시피·업그레이드 이름만 바꾸고, 26·42행 [미정]은 업그레이드 표를 따르도록 고쳤으며 규칙 수치는 그대로 두었다.
2026-11-28 18:50 / 업그레이드 적용 시점 문구 통일 / spec.md, prompt.txt, work-log.md / 75행 기준에 맞춰 26행과 업그레이드 표의 '다음 주문부터'를 '다음 레벨의 첫 주문부터'로 바꿨다.
2026-11-28 19:00 / 바 좌석 확장 적용 시점 문구 변경 / spec.md, prompt.txt, work-log.md / 하트는 손님 등장 시 정해지므로 사용자 지시대로 80행만 '다음 레벨 시작부터'로 바꿨다.
2026-11-28 19:05 / 업그레이드 적용 시점 설명 문장 정리 / spec.md, prompt.txt, work-log.md / 80행과 맞도록 사용자가 승인한 문장으로 75행만 바꿨다.
2026-11-28 19:10 / 명세 변경 확인 / prompt.txt, work-log.md / 사용자가 spec.md·design.md 변경을 확인해 추가 수정 없이 마무리했다.
2026-11-28 19:20 / 컨셉 변경 작업 목록 추가 / tasks.md, prompt.txt, work-log.md / 코드에서 버블티 기준인 곳을 찾아 파일·화면 단위로 6개 작업으로 나눴고, 재료 10개가 화면을 벗어나므로 배치 변경을 레시피 변경보다 먼저 두었다.
2026-11-28 19:30 / 컨셉 변경 작업 목록 수정 / tasks.md, prompt.txt, work-log.md / 저장 키 작업을 빼고 16번 뒤에 동작 단계 문구 작업을 넣어 번호를 17~20으로 다시 매겼으며, 맨 위 제목을 말해바(Bar)로 바꿨다.
2026-11-28 19:40 / 15번 재료 버튼 한 줄 5개 배치 / game.js, tasks.md, prompt.txt, work-log.md / 재료 10개가 2줄에 들어가고 전달 버튼(왼쪽 끝 675px)과 겹치지 않도록 간격 126px·폭 116px으로 줄였다(마지막 버튼 오른쪽 끝 632px).
2026-11-28 19:50 / 16번 레시피와 재료를 칵테일로 변경 / game-data.js, tasks.md, prompt.txt, work-log.md / 화면에 보이는 이름과 문구만 바꾸라는 지시에 따라 레시피 내부 키(brownSugar 등)는 그대로 두어 stageData.js는 수정하지 않았다.
2026-11-29 00:05 / 16번 동작 확인 / prompt.txt, work-log.md / 사용자가 Live Server에서 칵테일 레시피 동작을 확인해 추가 수정 없이 마무리했다.
2026-11-29 00:10 / 17번 작업 검토 후 보류 / prompt.txt, work-log.md / 현재 레시피에서는 셰이크가 코스모폴리탄의 마지막 단계뿐이라 '을(를) 넣었습니다' 문구가 나올 수 없어, 고치지 않고 진행 방향을 물었다.
2026-11-29 00:15 / 17번 셰이크 문구 작업 삭제 / tasks.md, prompt.txt, work-log.md / 현재 레시피에서 나올 수 없는 문구라 사용자 결정대로 작업을 지우고 뒤 번호를 17~19로 당겼다.
2026-11-29 00:20 / 17번 업그레이드 이름 변경 / config.js, tasks.md, prompt.txt, work-log.md / 화면에 보이는 name만 바꾸고 id·비용·효과는 그대로 두어 기존 저장 기록의 구매 상태가 유지되게 했다.
2026-11-29 00:25 / 17번 동작 확인 / prompt.txt, work-log.md / 사용자가 결과 화면 상점의 새 업그레이드 이름을 확인해 추가 수정 없이 마무리했다.
2026-11-29 00:30 / 18번 화면 문구를 바 기준으로 변경 / game.js, tasks.md, prompt.txt, work-log.md / HUD 직급 표시와 결과 화면 상점 제목 두 문구만 명세의 견습 바텐더·바 업그레이드로 바꿨다.
2026-11-29 00:35 / 18번 동작 확인 / prompt.txt, work-log.md / 사용자가 HUD와 결과 화면 문구를 확인해 추가 수정 없이 마무리했다.
2026-11-29 00:40 / 19번 페이지 제목을 말해바(Bar)로 변경 / index.html, tasks.md, prompt.txt, work-log.md / 탭 제목과 숨긴 h1 문구만 바꾸고 CSS의 h1 숨김은 그대로 두어 게임 배치가 바뀌지 않게 했다.
2026-11-29 00:45 / 19번 동작 확인 / prompt.txt, work-log.md / 사용자가 탭 제목과 게임 동작을 확인해 컨셉 변경 작업 15~19번을 모두 마무리했다.
2026-11-29 01:34 / design.md 디자인 규칙 채우기 / design.md, prompt.txt, work-log.md / 명세의 HUD·손님 카드·재료 버튼 구성에 맞춰 색 5가지와 960×600 배치를 정했고, 지시대로 '전체 방향'과 '하지 않을 것'의 [미정]은 남겨 두었다.
2026-11-29 01:40 / design.md 색을 네온 팔레트로 변경 / design.md, prompt.txt, work-log.md / 성공(연두)과 실수(주홍)를 색상환에서 멀리 떨어뜨리고 ✓·✕ 표시를 함께 써 구분했으며, 빛 번짐은 제목·간판에만 쓰도록 정했다.
2026-11-29 01:45 / 대기 손님 색을 네온 보라로 변경 / design.md, prompt.txt, work-log.md / 실수 색 네온 주홍과 붉은 계열이 겹치지 않도록 '적 또는 장애물' 한 줄의 색만 #B57CFF로 바꿨다.
2026-11-29 01:50 / 네온 색 design.md 확인 / prompt.txt, work-log.md / 사용자가 네온 팔레트를 확정해 추가 수정 없이 마무리했다.
2026-11-29 01:55 / 플레이 화면을 네온 디자인으로 다듬기 / game.js, design.md, prompt.txt, work-log.md / 결과 화면이 쓰는 button()·textStyle()·COLORS는 그대로 두고 플레이 화면 전용 함수를 따로 만들었으며, 줄 중심 간격이 42px라 높이 48px 버튼은 겹치므로 재료 버튼을 지금 크기 116×34px로 유지하고 design.md도 맞췄다.
2026-11-29 02:00 / 창 가장자리 여백을 남색으로 변경 / style.css, prompt.txt, work-log.md / 캔버스 밖 여백은 :root 배경색이 보이는 곳이라 그 한 줄만 design.md 배경색 #1E2233으로 바꿨다.
2026-11-29 02:05 / 창 가장자리 여백 확인 / prompt.txt, work-log.md / 사용자가 여백이 남색으로 보이는 것을 확인해 추가 수정 없이 마무리했다.
2026-11-29 02:10 / Web Audio 효과음 3종 추가 / sfx.js(새 파일), game.js, onestore.js, prompt.txt, work-log.md / 효과음은 sfx.js에 모으고 game.js에는 재료 선택·틀림·전달 지점에 호출 한 줄씩만 넣었으며, Phaser 사운드와 별개인 AudioContext라 원스토어 pause·resume에서 따로 멈추고 다시 켜도록 연결했다.
2026-11-29 02:15 / 효과음 동작 확인 / prompt.txt, work-log.md / 사용자가 세 효과음과 볼륨을 확인해 추가 수정 없이 마무리했다.
2026-11-29 02:20 / CREDITS.md 작성 / CREDITS.md(새 파일), prompt.txt, work-log.md / 프로젝트에 이미지·소리 파일이 없음을 확인해 코드 위치 기준으로 정리했고, 정하지 않았거나 이 자리에서 확인하지 못한 라이선스는 모두 [확인 필요]로 남겼다.
2026-11-29 02:25 / CREDITS.md 출처·라이선스 칸 채우기 / CREDITS.md, prompt.txt, work-log.md / 별도 제작자 칸이 없어 직접 만든 항목의 출처 칸에 제작자 문구를 넣었고, 지정받지 않은 Pretendard 출처 칸과 '확인할 것' 절은 지시대로 그대로 두었다.
2026-11-29 02:30 / CREDITS.md Pretendard 출처 채우기와 '확인할 것' 삭제 / CREDITS.md, prompt.txt, work-log.md / 모든 칸이 채워져 맞지 않게 된 '확인할 것' 절만 지우고 표는 Pretendard 출처 칸 하나만 바꿨다.
2026-11-29 02:35 / CREDITS.md 확인 / prompt.txt, work-log.md / 사용자가 모든 칸이 채워진 것을 확인해 추가 수정 없이 마무리했다.
2026-12-03 17:29 / 원스토어 판매정보 문구 작성 / store/store-text.md(새 파일), prompt.txt, work-log.md / 명세와 실제 코드에서 함께 확인되는 기능만 적고, 게임을 늘리면 달라질 레벨 수·칵테일 수·직급 이름은 뺐다.
2026-12-03 17:30 / 키워드 '캐주얼게임'을 '바텐더'로 변경 / store/store-text.md, prompt.txt, work-log.md / 사용자 지시대로 키워드 한 줄만 바꾸고 글자 수도 3자로 맞췄다.
2026-12-03 17:32 / 탭 제목에서 '프로토타입' 삭제 / index.html, prompt.txt, work-log.md / 사용자 지시대로 title 한 줄만 바꿔 상품제목과 같은 이름으로 맞췄다.
2026-12-03 17:37 / 원스토어 등록용 이미지 페이지 작성 / store/make-images.html(새 파일), CREDITS.md, prompt.txt, work-log.md / 게임의 손님·잔 비율을 그대로 옮겨 그리고, 잔이 물컵처럼 보이지 않도록 빨대와 과일 장식을 더했으며, 빛 번짐은 design.md대로 간판 글자에만 썼다.
2026-12-03 18:00 / 그래픽 이미지의 잔 위치 조정 / store/make-images.html, prompt.txt, work-log.md / 카운터 색이 페이지 배경과 같아 카운터 윗선이 이미지 테두리처럼 보였으므로, 잔을 55px 올려 그 선 위에 세웠다.
2026-12-03 18:03 / 등록용 이미지 확인 / prompt.txt, work-log.md / 사용자가 잔 위치를 확인하고 두 이미지를 바탕 화면의 store 폴더에 저장한 것을 확인했으며, 프로젝트 store 폴더에는 아직 없어 위치를 알렸다.
2026-12-03 18:06 / store 폴더 이미지 규격 확인 / prompt.txt, work-log.md / store 폴더의 파일은 수정하지 않고 크기와 용량만 확인했으며, 이미지 5개가 모두 사용자가 알려 준 규격에 맞았다.
2026-12-03 20:45 / 우주 정거장 컨셉 변경 목록 작성 / prompt.txt, work-log.md / 고치기 전에 목록을 먼저 보여 달라는 지시에 따라 spec.md와 design.md는 수정하지 않고 바뀔 문장만 정리했다.
2026-12-03 20:47 / 컨셉을 우주 정거장의 칵테일 바로 변경 / spec.md, design.md, prompt.txt, work-log.md / 승인된 목록의 문장만 바꾸고 규칙 수치와 색, 코드는 그대로 두었다.
2026-12-03 20:50 / 재료와 메뉴 이름을 우주 칵테일로 변경 / game-data.js, prompt.txt, work-log.md / 재료 버튼과 제조 순서가 같은 이름으로 비교되므로 두 곳을 함께 바꾸고, 내부 키·저장 키·규칙은 그대로 두었다.
2026-12-03 20:55 / 우주 칵테일 이름 변경 확인 / prompt.txt, work-log.md / 사용자가 레벨 1~3에서 새 메뉴 제조와 전달을 확인해 추가 수정 없이 마무리했다.
2026-12-03 20:57 / 판매정보 문구 변경 목록 작성 / prompt.txt, work-log.md / 고치기 전에 목록을 먼저 보여 달라는 지시에 따라 store-text.md는 수정하지 않고 바뀔 문장과 글자 수만 정리했다.
2026-12-03 20:58 / 판매정보 문구를 우주 정거장 컨셉으로 변경 / store/store-text.md, prompt.txt, work-log.md / 승인된 목록의 문장과 키워드만 바꾸고 제목 옆 글자 수를 새 문구에 맞췄다.
2026-12-03 21:28 / 새 캡처 3장 크기와 용량 확인 / prompt.txt, work-log.md / store 폴더의 파일은 수정하지 않고 크기와 용량만 확인했으며, 세 장 모두 앞서 알려 준 규격에 맞았다.
2026-12-05 13:04 / MVP 이후 추가 기능 변경 목록과 계산식 제안 작성 / prompt.txt, work-log.md / 고치기 전에 목록을 먼저 보여 달라는 지시에 따라 spec.md는 수정하지 않고 바뀔 문장과 계산식 제안만 정리했다.
2026-12-05 13:07 / MVP 이후 추가 기능과 승진 조건 반영 / spec.md, level-formula-proposal.md(새 파일), prompt.txt, work-log.md / 승인된 목록과 추가 결정 6개만 반영하고, 계산식은 확정 전이라 spec.md에는 [미정]으로 두고 제안 파일로 분리했다.
2026-12-05 13:09 / spec.md 변경 확인 / prompt.txt, work-log.md / 사용자가 7줄 핵심 루프 문장을 그대로 두기로 하고 변경 내용을 확인해 추가 수정 없이 마무리했다.
2026-12-05 13:11 / MVP 이후 추가 기능을 확장 작업 목록으로 정리 / tasks.md, prompt.txt, work-log.md / 지시한 6단계 순서대로 한 번에 확인·커밋할 크기로 나누고, spec.md에 없는 내용은 작업마다 [미정 확인]으로 표시했다.
2026-12-05 13:18 / 확장 작업 [미정] 결정 반영 / spec.md, tasks.md, prompt.txt, work-log.md / 결정 12개를 spec.md에 적고, 24번은 30번에, 27·28번은 26번으로 합쳐 20~35번으로 다시 번호를 매겼으며 코드는 고치지 않았다.
2026-12-05 13:24 / 단골 짝수·홀수 규칙과 판매정보 컨셉 문구 반영 / spec.md, tasks.md, store/store-text.md, prompt.txt, work-log.md / 지시한 세 곳만 고치고, 상품설명 글자 수를 기존 방식(띄어쓰기·줄바꿈 포함)으로 다시 세어 제목 옆 숫자를 981자에서 985자로 맞췄다.
2026-12-05 13:27 / 작업 20 레벨 계산식 모듈 구현 / levelFormula.js(새 파일), game.js, config.js, tasks.md, prompt.txt, work-log.md / 레벨 1~3은 stageData.js를 그대로 두고 4~15만 spec.md 계산식으로 만들었으며, 일반 진행의 마지막 레벨(3)은 작업 21 범위라 바꾸지 않았다.
2026-12-05 13:34 / 목표 매출 도달 즉시 성공 규칙 추가 / spec.md, tasks.md, prompt.txt, work-log.md / 성공 조건에 즉시 종료와 레벨 1~5 동작 유지를 적고, 뒤 작업 번호가 바뀌지 않도록 21번 앞에 20-1번으로 넣었으며, 21번의 잘못된 엔딩 작업 번호(28→29)를 바로잡았다.
2026-12-05 13:36 / 작업 20-1 목표 매출 도달 즉시 성공 구현 / game.js, tasks.md, prompt.txt, work-log.md / 모든 손님을 처리한 경우를 먼저 판정해 레벨 1~5의 동작과 문구를 그대로 두고, 그 밖에 목표 매출에 도달하면 바로 성공으로 끝내도록 serveOrder에 조건 하나만 더했다.
2026-12-05 13:39 / 작업 20-1 동작 확인 / prompt.txt, work-log.md / 사용자가 레벨 6 즉시 성공, 레벨 1·3·4 기존 성공, 시간 초과 실패를 모두 확인해 추가 수정 없이 마무리했다.
2026-12-05 13:40 / 작업 21 레벨 진행을 15까지 늘리기 / game.js, tasks.md, prompt.txt, work-log.md / 마지막 레벨 판정을 STAGE_DATA 길이(3) 대신 LAST_LEVEL_ID(15)로 바꾸고, 레벨 3까지 완료한 MVP 저장은 완료 화면에 갇히지 않도록 레벨 4부터 이어지게 했다.
2026-12-05 13:42 / 작업 21 동작 확인 / prompt.txt, work-log.md / 사용자가 레벨 3→4 진행과 이어서 시작을 확인했고, 예전 완료 저장 처리는 유지하며, 레벨 14·15 확인은 작업 30 전체 점검으로 미뤘다.
2026-12-05 13:47 / 작업 30 확인 항목 추가, 작업 22 대기열 최대 5명 구현 / tasks.md, game.js, config.js, prompt.txt, work-log.md / 30번에는 요청한 한 문장만 더했고, 22번은 등장 판정에 인원 제한을 걸고 전달 직후 다시 판정해 미뤄진 손님이 바로 들어오게 했으며, 손님이 최대 5명인 레벨 1~3에는 영향이 없다.
2026-12-05 13:53 / 작업 22 동작 확인 / prompt.txt, work-log.md / 사용자가 레벨 11의 대기열 5명 제한과 전달 후 즉시 입장, 레벨 3 기존 동작을 확인해 추가 수정 없이 마무리했다.
2026-12-05 13:55 / 작업 23 HUD 직급 표시와 승진 알림 구현 / levelFormula.js, game.js, tasks.md, prompt.txt, work-log.md / 직급 구간을 levelFormula.js 한 곳에 두고 HUD와 결과 화면이 같이 쓰게 했으며, 승진 문구는 성공했을 때 다음 레벨 직급이 바뀌는 경우(레벨 5·10)에만 결과 화면 위쪽에 보여 준다.
2026-12-05 13:58 / 작업 23 동작 확인 / prompt.txt, work-log.md / 사용자가 레벨 4·6·11 직급 표시와 레벨 5 성공 때만 나오는 승진 문구를 확인해 추가 수정 없이 마무리했다.
2026-12-05 14:52 / 작업 24 메뉴판 표시 구현 / menuBoard.js(새 파일), game.js, game-data.js, spec.md, tasks.md, prompt.txt, work-log.md / 간판 왼쪽 위(약 365x95px)에는 13px로도 메뉴 3개가 들어가지 않아 위치 세 가지를 제안했고, 사용자가 고른 간판 이동+가로 띠 안으로 레벨 6부터만 바꿨으며 레벨 1~5 화면은 그대로 두었다.
2026-12-05 14:54 / 작업 24 동작 확인 / prompt.txt, work-log.md / 사용자가 레벨 5 기존 화면과 레벨 6 간판 이동·메뉴판 배치(성운 셰이크 4줄 포함, 겹침 없음)를 확인해 추가 수정 없이 마무리했다.
2026-12-05 14:57 / 작업 25 단골 손님 데이터와 카드 표시 구현 / regulars.js(새 파일), game.js, tasks.md, prompt.txt, work-log.md / 확인 항목을 볼 수 있도록 레벨 6 첫 손님만 민수로 정하고 재방문·레벨 7은 작업 26으로 남겼으며, 옷 색은 design.md 5색 제한에 맞춰 팔레트의 네온 하늘색·연두를 썼다.
2026-12-05 14:59 / 작업 25 동작 확인 / prompt.txt, work-log.md / 사용자가 레벨 6 첫 손님 민수의 이름·하늘색 표시와 일반 손님 표시를 확인했고, 옷 색은 design.md 팔레트 색을 그대로 쓰기로 했다.
