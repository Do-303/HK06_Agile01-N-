# TREND DIG — Design System v1.22

2026.12.24 · 동일 와이어프레임 재현 명세

현행 기준은 [UI디자인/컴포넌트의 화면 컴포넌트 33개](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-6144)다. 화면 내 충돌 시 이 문서의 화면별 수치와 링크된 현재 Figma 노드를 우선한다. 이전 규칙과 컴포넌트 사용 이력은 [DESIGN-SYSTEM-v1.21.md](https://chatgpt.com/library?file_id=libfile_6fa4ae2d3ff08191a8823d01e9306204&account_id=personal)에서 확인할 수 있다.

## 1. 변경 사항

- Frame 52를 **모빌리티 · 10월 주요 뉴스**로 명명했다. 노드 2063:7144, 화면 높이 1625px.
- 하단 탭을 쓰는 30개 기준 화면은 기본 슬롯을 리셋한 뒤 최신 NAV_Bottom의 Property 1을 사용한다. 관심 산업 설정과 AI 요약 1·2는 기존 하단 CTA를 사용한다.
- 로그인 안내, 키워드 입력, 폴더 삭제 확인, 비로그인 스크랩 로그인 팝업, 스크랩 즉시 완료, 세 번째 보관함의 바깥 화면은 세로 Auto layout과 높이 Hug다. 내부 쉘의 sizing은 별도로 기록했다.
- 일반 본문 gap 64px, AI 요약 gap 80px, 화면 폭 393px과 내용 폭 353px을 현행 실측값으로 갱신했다.
- 표시 프레임과 내부 쉘 높이, 슬롯 안 레이어 순서, 화면별 내비게이션과 로컬 스타일·변수를 기록했다.

## 2. 와이어프레임 적용 절차

1. 와이어프레임의 입력 순서를 유지하고, 화면 목적과 상태를 기준으로 아래 표에서 대응하는 전체 화면 컴포넌트를 찾는다. 같은 이름의 보관함은 노드 ID, 표시 높이, 하단/본문 구성을 비교해 구분한다.
2. 대응하는 전체 화면의 **인스턴스**를 사용한다. 동일 화면은 매번 새 프레임으로 조립하지 않는다. 화면 위치는 섹션에서 정렬하고 인스턴스 내부 좌표는 기준 화면과 맞춘다.
3. 일치하는 예제가 없으면 가장 가까운 화면에서 제목, 본문 슬롯, 하단 슬롯만 역할에 맞게 구성한다. 가능한 텍스트·변형·슬롯 속성으로 변경한다. 가상 데이터는 기준 화면과 제목 줄 수, 카드 수, 메타데이터 형식, 이미지 비율이 비슷하게 작성한다.
4. 내용물 레이어를 화면별 표의 순서로 넣고 변형을 적용한다. FRAME으로 기록된 구조와 이미지 장식은 원본에서 복제하거나 기존 슬롯 구조를 사용한다. 별도 간격용 프레임을 삽입하면 기존 gap과 중복되므로 오토레이아웃 수치로 간격을 재현한다.
5. 색상 변수, 텍스트/효과 스타일, 내비게이션 상태를 연결하고, 실제 MVP에 같은 문자열을 넣어 기준 화면과 크기·줄바꿈·기준선을 비교한다.

## 3. 공통 치수와 슬롯

| 요소 | 기준 |
| --- | --- |
| 바깥 화면 | 기본 폭 393px. 표시 높이와 내부 쉘 높이는 화면별로 구분한다. 세로 Auto layout에 Hug를 쓰는 화면도 내부 자식의 Fixed/Fill/Hug 상태는 그대로 적용한다. |
| 00 화면 기본 슬롯 · 한줄 | 폭 393px, 좌우 20px, 세로 Auto layout. 마스터 gap 64px, 마스터 바깥 패딩 상/우/하/좌 0/20/80/20px. |
| 상단 제목 슬롯 | 기본 x=20, y=0, 353×84px, 세로 gap 12px, 위 패딩 32px. 제목이나 로고의 변형과 W/H는 화면별 원본을 따른다. |
| 내용물 슬롯 | 기본 x=20, y=148, 폭 353px, 세로 Hug. 일반 gap 64px, AI 요약 gap 80px. 마스터 패딩 0/0/160/0px. 다수 화면의 인스턴스 패딩은 24/0/160/0px이며 화면별 실측이 우선한다. |
| 하단 내비게이션 슬롯 | 기본 353×78px, x=20, 내부 쉘 아래 20px. 세로 Hug, gap 12px, absolute. Frame 73 컨테이너 안 NAV_Bottom 기본 인스턴스는 306×78px. CTA 전용 슬롯은 화면별로 52px 또는 116px다. |
| 겹침과 스크롤 | 내용물 슬롯과 하단 슬롯의 영역이 일부 겹칠 수 있다. 하단 슬롯은 원본의 absolute 배치와 내용을 보존하고, 끝 패딩 160px 및 클리핑을 비교한다. 콘텐츠 흐름에 하단바를 이동하면 전체 높이가 달라진다. |
| 팝업과 완료 화면 | 852px 바깥 뷰포트, 내부 배경, 딤, 시트 순서와 배치 방식을 각각 보존한다. 긴 배경이 잘려 보이는 상태는 표시 높이와 배경 높이를 따로 구현한다. |
| 종이 이미지와 로고 | 상단 종이 이미지 한줄 마스터 80% 불투명도. 각 장식의 위치·회전·래스터 에셋은 원본 레이어를 재사용한다. 로고는 LOGO, 두더지는 두더지 컴포넌트, 기업 로고는 뉴스 이미지 효과가 있는 IMG_NewsLogo 인스턴스를 사용한다. 로고의 효과·마스크·크롭은 원본 프리셋을 보존한다. |

### 하단 내비게이션을 다시 적용할 때

하단 슬롯을 Reset slot한 다음 Frame 73 안의 [NAV_Bottom](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=1970-24691)에서 Property 1을 설정한다. 전체기사 → 전체기사, 산업흐름 → 산업흐름, 보관함 → Variant3, 내 설정 → 내 설정이다. 최종 상태에서 해당 탭 하나에만 Selected가 적용되어야 한다. CTA 전용 3개 화면에는 이 리셋을 적용하지 않는다.

### 변수와 스타일 연결

기본 화면 바탕에는 semantic/background/default, 패널은 원본의 surface 계열 변수를 사용한다. 배경색이 눈으로 다르게 보이면 바깥 화면 fill, 기본 화면 fill, 종이 이미지, 딤 순으로 겹침과 불투명도를 확인한다. 텍스트는 아래 표의 정확한 스타일 경로로 연결하고 Figma 원본의 텍스트 박스 너비, 줄바꿈과 줄높이를 유지한다. 코발트 사용 여부를 추정해 변형의 기존 색을 덮어쓰지 않는다.

간격용 변수와 실측 치수를 구분한다. 393px·353px·78px 및 소수점 팝업 좌표는 원본 실측값이며 4의 배수로 강제 반올림하면 시각 위치가 달라진다. 변수 별칭은 참조를 유지한다.

## 4. 화면별 빠른 참조

| 순서 | 화면 | 표시 H | 쉘 H | 본문 슬롯 H | 본문 gap | 하단 H | 하단 상태 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | [01 전체 기사](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-6145) | 1628 | 1628 | 1400 | 64 | 78 | 전체기사 |
| 2 | [02 로그인 안내](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-6293) | 852 | 1124 | 1040 | 64 | 78 | 전체기사 |
| 3 | [04 관심 산업 홈 · 접힘](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-6325) | 1336 | 1336 | 1108 | 64 | 78 | 산업흐름 |
| 4 | [05 놓친 소식 전체](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-6565) | 1072 | 1072 | 844 | 64 | 78 | 산업흐름 |
| 5 | [06 변동 없음 · 기간 선택](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-6811) | 1028 | 1028 | 800 | 64 | 78 | 산업흐름 |
| 6 | [07-A 키워드 입력](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-6997) | 860 | 860 | 630 | 64 | 78 | 산업흐름 |
| 7 | [모빌리티 · 10월 주요 뉴스](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-7144) | 1625 | 1625 | 1397 | 64 | 78 | 산업흐름 |
| 8 | [08 첫 방문 홈](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-7174) | 944 | 944 | 716 | 64 | 78 | 산업흐름 |
| 9 | [10 사건 상세 · 타임라인](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-7389) | 1010 | 1010 | 782 | 64 | 78 | 산업흐름 |
| 10 | [07-C 10월 · 5건 전체](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-7562) | 1571 | 1571 | 1343 | 64 | 78 | 산업흐름 |
| 11 | [07-D 11월 · 주요 사건 없음](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-7804) | 933 | 933 | 705 | 64 | 78 | 산업흐름 |
| 12 | [07-F 11월 관련 기사 모아보기](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-7985) | 1001 | 1001 | 773 | 64 | 78 | 산업흐름 |
| 13 | [11 이달 기사](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-8081) | 860 | 860 | 630 | 64 | 78 | 산업흐름 |
| 14 | [13 홈 · 11월 선택](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-8209) | 1823 | 1823 | 1595 | 64 | 78 | 산업흐름 |
| 15 | [14 홈 · 10월 선택](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-8446) | 1823 | 1823 | 1595 | 64 | 78 | 산업흐름 |
| 16 | [15 홈 · 9월 선택](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-8739) | 1823 | 1823 | 1595 | 64 | 78 | 산업흐름 |
| 17 | [16 홈 · 5월 주요 사건 없음](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-8958) | 1185 | 1185 | 957 | 64 | 78 | 산업흐름 |
| 18 | [17 5월 기사 모아보기](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-9175) | 860 | 860 | 717 | 64 | 78 | 산업흐름 |
| 19 | [18 기사 상세](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-9386) | 1199 | 1199 | 971 | 64 | 78 | 산업흐름 |
| 20 | [19 내 설정](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-9531) | 860 | 860 | 630 | 64 | 78 | 내 설정 |
| 21 | [20 관심 산업 설정](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-9673) | 924 | 924 | 630 | 64 | 52 | BTN 52px |
| 22 | [21-A 선택 정리](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-9764) | 1098 | 1098 | 870 | 64 | 78 | Variant3 |
| 23 | [22 보관함](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-9940) | 984 | 984 | 756 | 64 | 78 | Variant3 |
| 24 | [22 보관함](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-10106) | 1042 | 1042 | 814 | 64 | 78 | Variant3 |
| 25 | [23 저장 자료 상세](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-10265) | 1415 | 1415 | 1187 | 64 | 78 | Variant3 |
| 26 | [24 폴더 삭제 확인](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-10480) | 852 | 860 | 630 | 64 | 78 | Variant3 |
| 27 | [18-A 비로그인 스크랩 · 로그인 팝업](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-10502) | 852 | 1020 | 906 | 64 | 78 | 산업흐름 |
| 28 | [07-G 검색 결과 없음](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-10541) | 933 | 933 | 705 | 64 | 78 | 산업흐름 |
| 29 | [21 스크랩 즉시 완료](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-10709) | 852 | 860 | 630 | 64 | 78 | 산업흐름 |
| 30 | [00-A AI요약 1](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-10749) | 852 | 852 | 566 | 80 | 116 | BTN 52px → BTN 52px |
| 31 | [00-B AI요약 2](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-10824) | 852 | 852 | 566 | 80 | 116 | BTN 52px → BTN 52px |
| 32 | [12 관련 기사](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-10943) | 1839 | 1839 | 1611 | 64 | 78 | 산업흐름 |
| 33 | [22 보관함](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2063-11186) | 1076 | 1076 | 848 | 64 | 78 | Variant3 |

## 5. 화면별 레이어 실측

x/y는 부모 기준, sizing은 가로/세로, 패딩은 상/우/하/좌 순서다. 각 화면 아래 본문 행은 슬롯 순서대로 정리했다. 긴 내용의 반복 카드나 정확한 텍스트·이미지 에셋은 화면 링크의 원본을 사용한다.

### 1. 01 전체 기사 · 2063:6145

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 전체 기사 | COMPONENT | 90 | 100 | 393 | 1628 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 01 전체 기사 | INSTANCE | 0 | 0 | 393 | 1628 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 1400 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 1530 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · LOGO 153×51 {}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Input (Property 1=Search) | INSTANCE | 0 | 24 | 353 | 52 | AUTO | FIXED/FIXED | HORIZONTAL | 12 | 0/16/0/16 |
| Frame 52 | FRAME | 0 | 140 | 353 | 116 | AUTO | HUG/HUG | VERTICAL | 16 | 0/0/0/0 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 320 | 353 | 428 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 812 | 353 | 428 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| image 108 | RECTANGLE | 364 | 649 | 97 | 94 | ABSOLUTE | FIXED/FIXED | — | — | — |
| image 109 | RECTANGLE | 364 | 1156 | 97 | 94 | ABSOLUTE | FIXED/FIXED | — | — | — |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none / Input paddingLeft → spacing/lg / Input paddingTop → spacing/none / Input paddingRight → spacing/lg / Input paddingBottom → spacing/none / Input height → button/lg


### 2. 02 로그인 안내 · 2063:6293

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 02 로그인 안내 | COMPONENT | 575 | 100 | 393 | 852 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 02 로그인 안내 | INSTANCE | 0 | 0 | 393 | 1124 | ABSOLUTE | FIXED/FIXED | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 1040 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 1026 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 화면 콘텐츠 | FRAME | 0 | 24 | 353 | 856 | AUTO | FIXED/HUG | VERTICAL | 16 | 0/0/0/0 |

**쉘과 같은 부모의 레이어**

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 배경 딤 | RECTANGLE | 0 | 0 | 393 | 852 | AUTO | FIXED/FIXED | — | — | — |
| SHEET_Bottom | INSTANCE | 0 | 326 | 393 | 525.6666 | ABSOLUTE | FIXED/HUG | VERTICAL | 64 | 20/20/20/20 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none / 화면 콘텐츠 itemSpacing → spacing/lg


### 3. 04 관심 산업 홈 · 접힘 · 2063:6325

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 04 관심 산업 홈 · 접힘 | COMPONENT | 1060 | 100 | 393 | 1336 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 04 관심 산업 홈 · 접힘 | INSTANCE | 0 | 0 | 393 | 1336 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 1108 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 1238 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · TITLE_Page 353×42 {"Property 1":"Variant2"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 놓친 뉴스 요약 | INSTANCE | 0 | 24 | 353 | 134 | AUTO | FILL/HUG | VERTICAL | 16 | 16/16/16/16 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 222 | 353 | 726 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| image 114 | RECTANGLE | 6 | -13 | 52 | 54 | ABSOLUTE | FIXED/FIXED | — | — | — |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 4. 05 놓친 소식 전체 · 2063:6565

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 05 놓친 소식 전체 | COMPONENT | 1545 | 100 | 393 | 1072 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 05 놓친 소식 전체 | INSTANCE | 0 | 0 | 393 | 1072 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 844 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 974 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SLOT_Section (Background=None) | INSTANCE | 0 | 24 | 353 | 106 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| TAB | INSTANCE | 0 | 194 | 353 | 490 | AUTO | FILL/HUG | VERTICAL | 32 | 0/0/0/0 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 5. 06 변동 없음 · 기간 선택 · 2063:6811

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 06 변동 없음 · 기간 선택 | COMPONENT | 2030 | 100 | 393 | 1028 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 06 변동 없음 · 기간 선택 | INSTANCE | 0 | 0 | 393 | 1028 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 800 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 930 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SLOT_Section (Background=None) | INSTANCE | 0 | 24 | 353 | 106 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| TITLE_Text (Property 1=Default) | INSTANCE | 0 | 194 | 353 | 32 | AUTO | FILL/HUG | VERTICAL | 28 | 0/0/0/0 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 290 | 353 | 350 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| image 115 | RECTANGLE | 353 | 208 | 60 | 62 | ABSOLUTE | FIXED/FIXED | — | — | — |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 6. 07-A 키워드 입력 · 2063:6997

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 07-A 키워드 입력 | COMPONENT | 2515 | 100 | 393 | 860 | AUTO | FIXED/HUG | VERTICAL | 0 | 0/0/0/0 |
| 07-A 키워드 입력 | INSTANCE | 0 | 0 | 393 | 860 | AUTO | FIXED/FIXED | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 630 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 762 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · TITLE_Page 353×42 {"Property 1":"Variant2"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 시간 / 키워드 검색 | INSTANCE | 0 | 24 | 353 | 279 | AUTO | FIXED/HUG | VERTICAL | 32 | 0/0/0/0 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 7. 모빌리티 · 10월 주요 뉴스 · 2063:7144

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 모빌리티 · 10월 주요 뉴스 | COMPONENT | 90 | 1885 | 393 | 1625 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 07 키워드별 흐름 · 12월 | INSTANCE | 0 | 0 | 393 | 1625 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 1397 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 1527 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · TITLE_Page 353×42 {"Property 1":"Variant2"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SLOT_Section (Background=None) | INSTANCE | 0 | 24 | 353 | 333 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| NEWS_Summary (Type=Industry) | INSTANCE | 0 | 421 | 353 | 816 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| image 103 | RECTANGLE | 246 | 42 | 49 | 60 | ABSOLUTE | FIXED/FIXED | — | — | — |
| image 114 | RECTANGLE | 359 | 346 | 60 | 56 | ABSOLUTE | FIXED/FIXED | — | — | — |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 8. 08 첫 방문 홈 · 2063:7174

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 08 첫 방문 홈 | COMPONENT | 575 | 1885 | 393 | 944 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 08 첫 방문 홈 | INSTANCE | 0 | 0 | 393 | 944 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 716 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 846 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · TITLE_Page 353×42 {"Property 1":"Variant2"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SLOT_Section (Background=None) | INSTANCE | 0 | 24 | 353 | 168 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 256 | 353 | 300 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 9. 10 사건 상세 · 타임라인 · 2063:7389

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 10 사건 상세 · 타임라인 | COMPONENT | 1060 | 1885 | 393 | 1010 | AUTO | HUG/HUG | VERTICAL | 10 | 0/0/0/0 |
| 10 사건 상세 · 타임라인 | INSTANCE | 0 | 0 | 393 | 1010 | AUTO | FIXED/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 782 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 912 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TAB | INSTANCE | 0 | 24 | 353 | 598 | AUTO | FILL/HUG | VERTICAL | 64 | 0/0/0/0 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 10. 07-C 10월 · 5건 전체 · 2063:7562

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 07-C 10월 · 5건 전체 | COMPONENT | 1545 | 1885 | 393 | 1571 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 07-C 10월 · 5건 전체 | INSTANCE | 0 | 0 | 393 | 1571 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 1343 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 1473 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · TITLE_Page 353×42 {"Property 1":"Variant2"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 시간 / 키워드 검색 | INSTANCE | 0 | 24 | 353 | 279 | AUTO | FIXED/HUG | VERTICAL | 32 | 0/0/0/0 |
| NEWS_Summary (Type=Industry) | INSTANCE | 0 | 367 | 353 | 816 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 11. 07-D 11월 · 주요 사건 없음 · 2063:7804

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 07-D 11월 · 주요 사건 없음 | COMPONENT | 2030 | 1885 | 393 | 933 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 07-D 11월 · 주요 사건 없음 | INSTANCE | 0 | 0 | 393 | 933 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 705 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 835 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · TITLE_Page 353×42 {"Property 1":"Variant2"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 시간 / 키워드 검색 | INSTANCE | 0 | 24 | 353 | 279 | AUTO | FIXED/HUG | VERTICAL | 32 | 0/0/0/0 |
| TITLE_Text (Property 1=좀 작게) | INSTANCE | 0 | 367 | 353 | 62 | AUTO | FILL/HUG | VERTICAL | 8 | 0/0/0/0 |
| BTN (Type=Primary) | INSTANCE | 0 | 493 | 353 | 52 | AUTO | FILL/HUG | HORIZONTAL | 0 | 0/0/0/0 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 12. 07-F 11월 관련 기사 모아보기 · 2063:7985

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 07-F 11월 관련 기사 모아보기 | COMPONENT | 2515 | 1885 | 393 | 1001 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 07-F 11월 관련 기사 모아보기 | INSTANCE | 0 | 0 | 393 | 1001 | AUTO | FIXED/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 773 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 903 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · TITLE_Page 353×42 {"Property 1":"Variant2"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 시간 / 키워드 검색 | INSTANCE | 0 | 24 | 353 | 279 | AUTO | FIXED/HUG | VERTICAL | 32 | 0/0/0/0 |
| TITLE_Text (Property 1=좀 작게) | INSTANCE | 0 | 367 | 353 | 94 | AUTO | FILL/HUG | VERTICAL | 8 | 0/0/0/0 |
| NEWS_Card | INSTANCE | 0 | 525 | 353 | 88 | AUTO | FILL/HUG | VERTICAL | 8 | 16/16/16/16 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 13. 11 이달 기사 · 2063:8081

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 11 이달 기사 | COMPONENT | 90 | 3741 | 393 | 860 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 11 이달 기사 | INSTANCE | 0 | 0 | 393 | 860 | AUTO | FIXED/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 630 | AUTO | FILL/FIXED | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 762 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TAB | INSTANCE | 0 | 24 | 353 | 244 | AUTO | FILL/HUG | VERTICAL | 64 | 0/0/0/0 |
| Frame 53 | FRAME | 0 | 332 | 21 | 138 | AUTO | FIXED/FILL | NONE | 0 | — |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 14. 13 홈 · 11월 선택 · 2063:8209

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 13 홈 · 11월 선택 | COMPONENT | 575 | 3741 | 393 | 1823 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 13 홈 · 11월 선택 | INSTANCE | 0 | 0 | 393 | 1823 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 1595 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 1725 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · TITLE_Page 353×42 {"Property 1":"Variant2"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 놓친 뉴스 요약 | INSTANCE | 0 | 24 | 353 | 134 | AUTO | FILL/HUG | VERTICAL | 16 | 16/16/16/16 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 222 | 353 | 333 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| NEWS_Summary (Type=Industry) | INSTANCE | 0 | 619 | 353 | 816 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| image 114 | RECTANGLE | 11 | 551 | 60 | 56 | ABSOLUTE | FIXED/FIXED | — | — | — |
| image 103 | RECTANGLE | 246 | 240 | 49 | 60 | ABSOLUTE | FIXED/FIXED | — | — | — |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 15. 14 홈 · 10월 선택 · 2063:8446

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 14 홈 · 10월 선택 | COMPONENT | 1060 | 3741 | 393 | 1823 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 14 홈 · 10월 선택 | INSTANCE | 0 | 0 | 393 | 1823 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 1595 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 1725 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · TITLE_Page 353×42 {"Property 1":"Variant2"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 놓친 뉴스 요약 | INSTANCE | 0 | 24 | 353 | 134 | AUTO | FILL/HUG | VERTICAL | 16 | 16/16/16/16 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 222 | 353 | 333 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| NEWS_Summary (Type=Industry) | INSTANCE | 0 | 619 | 353 | 816 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| image 114 | RECTANGLE | 11 | 551 | 60 | 56 | ABSOLUTE | FIXED/FIXED | — | — | — |
| image 103 | RECTANGLE | 246 | 240 | 49 | 60 | ABSOLUTE | FIXED/FIXED | — | — | — |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 16. 15 홈 · 9월 선택 · 2063:8739

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 15 홈 · 9월 선택 | COMPONENT | 1545 | 3741 | 393 | 1823 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 15 홈 · 9월 선택 | INSTANCE | 0 | 0 | 393 | 1823 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 1595 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 1725 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · TITLE_Page 353×42 {"Property 1":"Variant2"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 놓친 뉴스 요약 | INSTANCE | 0 | 24 | 353 | 134 | AUTO | FILL/HUG | VERTICAL | 16 | 16/16/16/16 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 222 | 353 | 333 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| NEWS_Summary (Type=Industry) | INSTANCE | 0 | 619 | 353 | 816 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| image 114 | RECTANGLE | 11 | 551 | 60 | 56 | ABSOLUTE | FIXED/FIXED | — | — | — |
| image 103 | RECTANGLE | 246 | 240 | 49 | 60 | ABSOLUTE | FIXED/FIXED | — | — | — |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 17. 16 홈 · 5월 주요 사건 없음 · 2063:8958

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 16 홈 · 5월 주요 사건 없음 | COMPONENT | 2030 | 3741 | 393 | 1185 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 16 홈 · 5월 주요 사건 없음 | INSTANCE | 0 | 0 | 393 | 1185 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 957 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 1087 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · TITLE_Page 353×42 {"Property 1":"Variant2"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 놓친 뉴스 요약 | INSTANCE | 0 | 24 | 353 | 134 | AUTO | FILL/HUG | VERTICAL | 16 | 16/16/16/16 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 222 | 353 | 333 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| TITLE_Text (Property 1=좀 작게) | INSTANCE | 0 | 619 | 353 | 62 | AUTO | FILL/HUG | VERTICAL | 8 | 0/0/0/0 |
| BTN (Type=Primary) | INSTANCE | 0 | 745 | 353 | 52 | AUTO | FILL/HUG | HORIZONTAL | 0 | 0/0/0/0 |
| image 113 | RECTANGLE | 298 | 615 | 49 | 51 | ABSOLUTE | FIXED/FIXED | — | — | — |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 18. 17 5월 기사 모아보기 · 2063:9175

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 17 5월 기사 모아보기 | COMPONENT | 2515 | 3741 | 393 | 860 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 17 5월 기사 모아보기 | INSTANCE | 0 | 0 | 393 | 860 | AUTO | FIXED/FIXED | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 717 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 762 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SLOT_Section (Background=None) | INSTANCE | 0 | 24 | 353 | 169 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 257 | 353 | 300 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 19. 18 기사 상세 · 2063:9386

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 18 기사 상세 | COMPONENT | 90 | 5704 | 393 | 1199 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 18 기사 상세 | INSTANCE | 0 | 0 | 393 | 1199 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 971 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 1101 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 뉴스 기사 | INSTANCE | 0 | 24 | 353 | 145 | AUTO | FIXED/HUG | VERTICAL | 16 | 0/0/0/0 |
| Frame 52 | FRAME | 0 | 233 | 353 | 462 | AUTO | HUG/HUG | VERTICAL | 36 | 0/0/0/0 |
| Frame 52 | FRAME | 0 | 759 | 353 | 52 | AUTO | FILL/HUG | HORIZONTAL | 18 | 0/0/0/0 |
| image 113 | RECTANGLE | 12 | 209.668 | 48 | 49 | ABSOLUTE | FIXED/FIXED | — | — | — |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 20. 19 내 설정 · 2063:9531

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 19 내 설정 | COMPONENT | 575 | 5704 | 393 | 860 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 19 내 설정 | INSTANCE | 0 | 0 | 393 | 860 | AUTO | FIXED/FIXED | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 630 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 762 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SLOT_Section (Background=Below) | INSTANCE | 0 | 24 | 353 | 200 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 288 | 353 | 174 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| image 103 | RECTANGLE | 337 | 271 | 41 | 55 | ABSOLUTE | FIXED/FIXED | — | — | — |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 21. 20 관심 산업 설정 · 2063:9673

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 20 관심 산업 설정 | COMPONENT | 1060 | 5704 | 393 | 924 | AUTO | FIXED/FIXED | NONE | 0 | — |
| 20 관심 산업 설정 | INSTANCE | 0 | 0 | 393 | 924 | AUTO | FIXED/FIXED | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 630 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 852 | 353 | 52 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NEWS_Summary (Type=흐름 유도) | INSTANCE | 0 | 24 | 353 | 376 | AUTO | FILL/HUG | VERTICAL | 28 | 0/0/0/0 |
| image 108 | RECTANGLE | 242 | 348 | 111 | 111 | ABSOLUTE | FIXED/FIXED | — | — | — |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 22. 21-A 선택 정리 · 2063:9764

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 21-A 선택 정리 | COMPONENT | 1545 | 5704 | 393 | 1098 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 21-A 선택 정리 | INSTANCE | 0 | 0 | 393 | 1098 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 870 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 1000 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TITLE_Text (Property 1=좀 작게) | INSTANCE | 0 | 24 | 353 | 32 | AUTO | FILL/HUG | VERTICAL | 8 | 0/0/0/0 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 120 | 353 | 138 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| SLOT_Section (Background=Below) | INSTANCE | 0 | 322 | 353 | 208 | AUTO | FILL/HUG | VERTICAL | 28 | 0/0/0/0 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 594 | 353 | 116 | AUTO | FILL/HUG | VERTICAL | 28 | 0/0/0/0 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 23. 22 보관함 · 2063:9940

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 22 보관함 | COMPONENT | 2030 | 5704 | 393 | 984 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 22 보관함 | INSTANCE | 0 | 0 | 393 | 984 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 756 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 886 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Input (Property 1=Search) | INSTANCE | 0 | 24 | 353 | 52 | AUTO | FILL/FIXED | HORIZONTAL | 12 | 0/16/0/16 |
| TAB | INSTANCE | 0 | 140 | 353 | 340 | AUTO | FILL/HUG | VERTICAL | 64 | 0/0/0/0 |
| BTN (Type=Primary) | INSTANCE | 0 | 544 | 353 | 52 | AUTO | FILL/HUG | HORIZONTAL | 0 | 0/0/0/0 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none / Input paddingLeft → spacing/lg / Input paddingTop → spacing/none / Input paddingRight → spacing/lg / Input paddingBottom → spacing/none / Input height → button/lg


### 24. 22 보관함 · 2063:10106

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 22 보관함 | COMPONENT | 2515 | 5704 | 393 | 1042 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 22 보관함 | INSTANCE | 0 | 0 | 393 | 1042 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 814 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 944 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Frame 53 | FRAME | 0 | 24 | 353 | 52 | AUTO | HUG/HUG | VERTICAL | 16 | 0/0/0/0 |
| Frame 56 | FRAME | 0 | 140 | 353 | 398 | AUTO | FIXED/HUG | VERTICAL | 16 | 0/0/0/0 |
| BTN (Type=Primary) | INSTANCE | 0 | 602 | 353 | 52 | AUTO | FIXED/HUG | HORIZONTAL | 0 | 0/0/0/0 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 25. 23 저장 자료 상세 · 2063:10265

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 23 저장 자료 상세 | COMPONENT | 90 | 7041 | 393 | 1415 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 23 저장 자료 상세 | INSTANCE | 0 | 0 | 393 | 1415 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 1187 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 1317 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 뉴스 기사 | INSTANCE | 0 | 24 | 353 | 127 | AUTO | FIXED/HUG | VERTICAL | 16 | 0/0/0/0 |
| BTN (Type=Primary) | INSTANCE | 0 | 215 | 351 | 52 | AUTO | HUG/HUG | HORIZONTAL | 0 | 0/0/0/0 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 331 | 353 | 134 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 529 | 353 | 98 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 691 | 353 | 166 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 921 | 353 | 106 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 26. 24 폴더 삭제 확인 · 2063:10480

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 24 폴더 삭제 확인 | COMPONENT | 575 | 7041 | 393 | 852 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 24 폴더 삭제 확인 | INSTANCE | 0 | 0 | 393 | 860 | AUTO | FIXED/FIXED | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 630 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 762 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 화면 콘텐츠 | FRAME | 0 | 24 | 353 | 188 | AUTO | FIXED/HUG | VERTICAL | 16 | 0/0/0/0 |

**쉘과 같은 부모의 레이어**

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 배경 딤 | RECTANGLE | 0 | 0 | 393 | 852 | AUTO | FIXED/FIXED | — | — | — |
| SHEET_Bottom | INSTANCE | 0 | 486.3359 | 393 | 366 | AUTO | FIXED/HUG | VERTICAL | 64 | 20/20/20/20 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none / 화면 콘텐츠 itemSpacing → spacing/lg


### 27. 18-A 비로그인 스크랩 · 로그인 팝업 · 2063:10502

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 18-A 비로그인 스크랩 · 로그인 팝업 | COMPONENT | 1060 | 7041 | 393 | 852 | AUTO | FIXED/HUG | VERTICAL | 0 | 0/0/0/0 |
| 18-A 비로그인 스크랩 · 로그인 팝업 | INSTANCE | 0 | 0 | 393 | 1020 | AUTO | FIXED/FIXED | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 906 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 922 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 화면 콘텐츠 | FRAME | 0 | 24 | 353 | 722 | AUTO | FIXED/HUG | VERTICAL | 16 | 0/0/0/0 |

**쉘과 같은 부모의 레이어**

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 배경 딤 | RECTANGLE | 0 | 0 | 393 | 852 | AUTO | FIXED/FIXED | — | — | — |
| SHEET_Bottom | INSTANCE | 0 | 325.668 | 393 | 525.6666 | AUTO | FIXED/HUG | VERTICAL | 64 | 20/20/20/20 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none / 화면 콘텐츠 itemSpacing → spacing/lg


### 28. 07-G 검색 결과 없음 · 2063:10541

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 07-G 검색 결과 없음 | COMPONENT | 1545 | 7041 | 393 | 933 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 07-G 검색 결과 없음 | INSTANCE | 0 | 0 | 393 | 933 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 705 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 835 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · TITLE_Page 353×52 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 시간 / 키워드 검색 | INSTANCE | 0 | 24 | 353 | 279 | AUTO | FIXED/HUG | VERTICAL | 32 | 0/0/0/0 |
| TITLE_Text (Property 1=좀 작게) | INSTANCE | 0 | 367 | 353 | 62 | AUTO | FILL/HUG | VERTICAL | 8 | 0/0/0/0 |
| BTN (Type=Primary) | INSTANCE | 0 | 493 | 353 | 52 | AUTO | FILL/HUG | HORIZONTAL | 0 | 0/0/0/0 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 29. 21 스크랩 즉시 완료 · 2063:10709

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 21 스크랩 즉시 완료 | COMPONENT | 2030 | 7041 | 393 | 852 | AUTO | FIXED/HUG | VERTICAL | 0 | 0/0/0/0 |
| 21 스크랩 즉시 완료 | INSTANCE | 0 | 0 | 393 | 860 | AUTO | FIXED/FIXED | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 630 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 762 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 화면 콘텐츠 | FRAME | 0 | 24 | 353 | 436 | AUTO | FIXED/HUG | VERTICAL | 16 | 0/0/0/0 |

**쉘과 같은 부모의 레이어**

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 배경 딤 | RECTANGLE | 0 | 0 | 393 | 852 | AUTO | FIXED/FIXED | — | — | — |
| SHEET_Bottom | INSTANCE | 0 | 501.6153 | 393 | 349.8861 | AUTO | FIXED/HUG | VERTICAL | 64 | 20/20/20/20 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none / 화면 콘텐츠 itemSpacing → spacing/lg


### 30. 00-A AI요약 1 · 2063:10749

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 00-A AI요약 1 | COMPONENT | 2515 | 7041 | 393 | 852 | AUTO | FIXED/FIXED | NONE | 0 | — |
| XX ai요약 팝업 | INSTANCE | 0 | 0 | 393 | 852 | AUTO | FIXED/HUG | VERTICAL | 64 | 0/20/150/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 72 | AUTO | FILL/HUG | VERTICAL | 12 | 40/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 136 | 353 | 566 | AUTO | FILL/FIXED | VERTICAL | 80 | 0/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 716 | 353 | 116 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 31. 00-B AI요약 2 · 2063:10824

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 00-B AI요약 2 | COMPONENT | 90 | 8596 | 393 | 852 | AUTO | FIXED/FIXED | NONE | 0 | — |
| XX ai요약 팝업 | INSTANCE | 0 | 0 | 393 | 852 | AUTO | FIXED/HUG | VERTICAL | 64 | 0/20/150/20 |
| 내용물 슬롯 | SLOT | 20 | 0 | 353 | 566 | AUTO | FILL/FIXED | VERTICAL | 80 | 0/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 716 | 353 | 116 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none


### 32. 12 관련 기사 · 2063:10943

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 12 관련 기사 | COMPONENT | 575 | 8596 | 393 | 1839 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 12 관련 기사 | INSTANCE | 0 | 0 | 393 | 1839 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 1611 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 1741 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Input (Property 1=Search) | INSTANCE | 0 | 24 | 353 | 52 | AUTO | FIXED/FIXED | HORIZONTAL | 12 | 0/16/0/16 |
| Frame 86 | FRAME | 0 | 140 | 353 | 49 | AUTO | FILL/HUG | VERTICAL | 16 | 0/0/0/0 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 253 | 353 | 174 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 491 | 353 | 446 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 1001 | 353 | 310 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| SLOT_Section (Background=None) | INSTANCE | 0 | 1375 | 353 | 76 | AUTO | FIXED/HUG | VERTICAL | 28 | 0/0/0/0 |
| IMG_NewsDecor (Name=MoleSurprised) | INSTANCE | 298 | 1223.668 | 55 | 75 | ABSOLUTE | FIXED/FIXED | NONE | 0 | — |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none / Input paddingLeft → spacing/lg / Input paddingTop → spacing/none / Input paddingRight → spacing/lg / Input paddingBottom → spacing/none / Input height → button/lg


### 33. 22 보관함 · 2063:11186

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 22 보관함 | COMPONENT | 1060 | 8596 | 393 | 1076 | AUTO | FIXED/HUG | VERTICAL | 10 | 0/0/0/0 |
| 22 보관함 | INSTANCE | 0 | 0 | 393 | 1076 | AUTO | FILL/HUG | VERTICAL | 64 | 0/20/80/20 |
| 상단 제목 | SLOT | 20 | 0 | 353 | 84 | AUTO | FILL/FIXED | VERTICAL | 12 | 32/0/0/0 |
| 내용물 슬롯 | SLOT | 20 | 148 | 353 | 848 | AUTO | FILL/HUG | VERTICAL | 64 | 24/0/160/0 |
| 하단 내비게이션 | SLOT | 20 | 978 | 353 | 78 | ABSOLUTE | FIXED/HUG | VERTICAL | 12 | 0/0/0/0 |

상단 슬롯 내용 · 기본화면상단문구 353×32 {"Property 1":"Default"}

| 레이어 | 종류 | x | y | W | H | 배치 | sizing | flow | gap | 패딩 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Input (Property 1=Search) | INSTANCE | 0 | 24 | 353 | 52 | AUTO | FIXED/FIXED | HORIZONTAL | 12 | 0/16/0/16 |
| Frame 86 | FRAME | 0 | 140 | 353 | 49 | AUTO | FILL/HUG | VERTICAL | 16 | 0/0/0/0 |
| TAB | INSTANCE | 0 | 253 | 355 | 251 | AUTO | HUG/HUG | VERTICAL | 64 | 0/0/0/0 |
| Frame 53 | FRAME | 0 | 568 | 353 | 120 | AUTO | FILL/HUG | VERTICAL | 16 | 0/0/0/0 |

기하 변수 연결 · 내용물 슬롯 paddingLeft → spacing/none / 내용물 슬롯 paddingRight → spacing/none / 하단 내비게이션 itemSpacing → spacing/md / 하단 내비게이션 paddingLeft → spacing/none / 하단 내비게이션 paddingTop → spacing/none / 하단 내비게이션 paddingRight → spacing/none / 하단 내비게이션 paddingBottom → spacing/none / Input paddingLeft → spacing/lg / Input paddingTop → spacing/none / Input paddingRight → spacing/lg / Input paddingBottom → spacing/none / Input height → button/lg


## 6. 재사용 컴포넌트

컴포넌트 세트 W/H는 캔버스 경계다. 화면 실측 치수와 상태는 앞 절을 따른다.

| 컴포넌트 | 섹션 | 캔버스 W×H | 변형 |
| --- | --- | --- | --- |
| [TEXT_BaseDate](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=759-3211) | 화면 슬롯 | 76×18 | — |
| [SLOT_Section](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=772-3867) | 화면 슬롯 | 395×623 | Background=None / Background=Below / Background=Full / Background=배경/여백 줄임 |
| [NEWS_Summary](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=822-5711) | 화면 슬롯 | 395×834.8431 | Type=Event / Type=Industry / Type=흐름 유도 / Type=타이틀 작게 |
| [AI_Summary](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=476-1028) | 화면 슬롯 | 393×439.7542 | — |
| [NEWS_PaperEdge](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=864-4585) | 화면 슬롯 | 433×180 | Position=Top / Position=Bottom |
| [00 화면 기본 슬롯](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=1040-15619) | 화면 슬롯 | 888×908 | 종류=두줄 / 종류=한줄 |
| [FOLDER](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=1756-23050) | 화면 슬롯 | 140×480 | COLOR=DEFALT / COLOR=폴더 추가 / COLOR=선택 / COLOR=중요 / COLOR=진함 |
| [new](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=1816-20660) | 화면 슬롯 | 254×102 | — |
| [NEW/news](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=1815-20188) | 화면 슬롯 | 300×26 | — |
| [놓친 뉴스 요약](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=1826-21902) | 화면 슬롯 | 550×134 | — |
| [TITLE_Text](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=1826-25780) | 화면 슬롯 | 379×394 | Property 1=Default / Property 1=좀 작게 / Property 1=파랑 |
| [XX ai요약 팝업](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2150-36158) | 화면 슬롯 | 926×892 | Property 1=ai 요약2 / Property 1=ai 요약1 |
| [TITLE_Page](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2150-39905) | 화면 슬롯 | 375×136 | Property 1=Default / Property 1=Variant2 |
| [TOGGLE_NotificationRow](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=454-81) | 버튼·입력 | 353×52 | — |
| [PICKER_Industry](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=476-964) | 버튼·입력 | 353×218 | — |
| [CHIP](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=476-961) | 버튼·입력 | 140×218 | State=그레이 / State=화이트 / State=Selected |
| [BTN_Size](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=476-1382) | 버튼·입력 | 393×236 | Size=Large / Size=Medium / Size=Hug |
| [TOGGLE](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=533-1544) | 버튼·입력 | 100×116 | State=Off / State=On |
| [BTN_Back](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=665-1498) | 버튼·입력 | 64×108 | State=Default / State=Pressed |
| [BTN](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=476-1424) | 버튼·입력 | 393×662 | Type=Primary / Type=Outline / Type=CTA / Type=Secondary / Type=삭제하기 / Type=카카오 버튼 / Type=Gray / Type=Text / Type=Disabled |
| [AI BTN](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2103-32820) | 버튼·입력 | 65×52 | — |
| [Input](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=1883-33141) | 버튼·입력 | 393×164 | Property 1=Search / Property 1=Variant2 |
| [오른쪽 월별흐름/북마크](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2150-49387) | 버튼·입력 | 111×94 | 오른쪽=월별 흐름 / 오른쪽=북마크 |
| [DROPDOWN](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2150-57536) | 버튼·입력 | 165×148 | Property 1=Default / Property 1=일반용 |
| [시간 / 키워드 검색](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2150-60133) | 버튼·입력 | 353×279 | — |
| [PAGINATION](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=476-984) | 탐색·선택 | 96×72 | Page=1 / Page=2 / Page=3 |
| [IC_Nav](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=625-1478) | 탐색·선택 | 64×181 | State=Selected / State=Default |
| [IC_Nav/전체기사](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=1970-22544) | 탐색·선택 | 42×14 | — |
| [TAB](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=825-7113) | 탐색·선택 | 355×181 | — |
| [TAB_Item](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=825-6787) | 탐색·선택 | 135×135 | State=Selected / State=선택 안됨 |
| [DIAL_Item](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=1122-25076) | 탐색·선택 | 376×372 | State=Selected / State=Small / State=Default / State=MonthFilled / State=Disabled |
| [DIAL](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=1478-15346) | 탐색·선택 | 376×370 | Type=List / Type=Month |
| [연도 다이얼](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=1839-27616) | 탐색·선택 | 353×78 | — |
| [NAV_Bottom](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=1970-24691) | 탐색·선택 | 318×414 | Property 1=전체기사 / Property 1=산업흐름 / Property 1=Variant3 / Property 1=내 설정 |
| [NEWS_Panel](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=446-802) | 뉴스·타임라인 | 335×468 | Style=Default / Style=White / Style=글자 큼 / Style=Highlight |
| [TIMELINE_Line](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=446-785) | 뉴스·타임라인 | 52×212 | State=Default / State=Selected |
| [NEWS_TimelinePanel](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=446-784) | 뉴스·타임라인 | 321×98 | — |
| [TAG](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=476-905) | 뉴스·타임라인 | 57×128 | Style=Default / Style=Gray / Style=Highlight |
| [NEWS_Card](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=476-1534) | 뉴스·타임라인 | 350×110 | — |
| [IMG_NewsLogo](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=822-5632) | 뉴스·타임라인 | 130.7879×43.4216 | — |
| [NEWS_SummaryCard](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=1478-15178) | 뉴스·타임라인 | 361×304 | Style=Default / Style=White |
| [N 벳지](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2039-23014) | 뉴스·타임라인 | 62×146 | Property 1=Default / Property 1=Variant3 / Property 1=Variant2 |
| [NEW/news T](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=1815-20187) | 뉴스·타임라인 | 254×60 | — |
| [뉴스 기사](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2150-64246) | 뉴스·타임라인 | 353×127 | — |
| [GUIDE_Action](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=454-75) | 요약·피드백 | 191×26 | — |
| [TITLE_Section](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=754-2502) | 요약·피드백 | 353×26 | — |
| [DIVIDER](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=716-480) | 요약·피드백 | 398×63 | Type=Title / Type=Content |
| [SHEET_Bottom](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=1478-14295) | 요약·피드백 | 393×525.6666 | — |
| [AI_Summary_cardnews](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=1839-31600) | 요약·피드백 | 1112×902 | Property 1=Default / Property 1=Variant3 |
| [Frame 59](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=1816-20601) | 요약·피드백 | 564×405 | — |
| [스낵바 / 폴더 저장 완료](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2081-26380) | 피드백 컴포넌트 | 353×52 | — |
| [HEADLINE_Small](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2088-29974) | 요약·피드백 | 350×114 | 크기=small / 크기=big |
| [CAPTION](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2150-62049) | 요약·피드백 | 276×104 | Property 1=Default / Property 1=더 작은 캡션 |
| [IC_Lucide](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=476-1197) | 브랜드·아이콘 | 400×144 | icon=check / icon=arrow-right / icon=arrow-up-right / icon=chevron-down / icon=chevron-right / icon=shopping-bag / icon=chevron-up / icon=arrow-down-to-line / icon=route-arrow-right / icon=rotate-cw / icon=list-checks / icon=user-round / icon=settings / icon=mouse-pointer-2 / icon=trending-down / icon=search / icon=chevron-left / icon=message-square-check / icon=newspaper / icon=calendar-search / icon=bookmark / icon=icon23 / icon=로봇 / icon=X / icon=AI / icon=번개 |
| [IC](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=476-1207) | 브랜드·아이콘 | 64×240 | Color=Black / Color=Blue / Color=White / Color=Gray / Color=DarkGray |
| [LOGO](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=864-4459) | 브랜드·아이콘 | 576×192 | — |
| [두더지](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2059-29511) | 두더지 에셋 | 1694×734 | Property 1=기본, Property 2=01 / Property 1=기본, Property 2=02 / Property 1=기본, Property 2=03 / Property 1=기본, Property 2=04 / Property 1=기본, Property 2=05 / Property 1=기본, Property 2=06 / Property 1=기본, Property 2=07 / Property 1=기본, Property 2=08 / Property 1=기본, Property 2=09 / Property 1=기본, Property 2=10 / Property 1=기본, Property 2=11 / Property 1=기본, Property 2=12 / Property 1=기본, Property 2=13 / Property 1=활동, Property 2=01 / Property 1=활동, Property 2=02 / Property 1=활동, Property 2=03 / Property 1=활동, Property 2=04 / Property 1=활동, Property 2=05 / Property 1=활동, Property 2=06 / Property 1=활동, Property 2=07 / Property 1=활동, Property 2=08 / Property 1=활동, Property 2=09 / Property 1=활동, Property 2=10 / Property 1=활동, Property 2=11 / Property 1=활동, Property 2=12 / Property 1=탐구, Property 2=01 / Property 1=탐구, Property 2=02 / Property 1=탐구, Property 2=03 / Property 1=탐구, Property 2=04 / Property 1=탐구, Property 2=05 / Property 1=탐구, Property 2=06 / Property 1=탐구, Property 2=07 / Property 1=탐구, Property 2=08 / Property 1=탐구, Property 2=09 / Property 1=탐구, Property 2=10 / Property 1=탐구, Property 2=11 / Property 1=탐구, Property 2=12 / Property 1=감정 A, Property 2=01 / Property 1=감정 A, Property 2=02 / Property 1=감정 A, Property 2=03 / Property 1=감정 A, Property 2=04 / Property 1=감정 A, Property 2=05 / Property 1=감정 A, Property 2=06 / Property 1=감정 A, Property 2=07 / Property 1=감정 A, Property 2=08 / Property 1=감정 A, Property 2=09 / Property 1=감정 A, Property 2=10 / Property 1=감정 A, Property 2=11 / Property 1=감정 A, Property 2=12 / Property 1=단독, Property 2=01 / Property 1=감정 B, Property 2=01 / Property 1=감정 B, Property 2=02 / Property 1=감정 B, Property 2=03 / Property 1=감정 B, Property 2=04 / Property 1=감정 B, Property 2=05 / Property 1=감정 B, Property 2=06 / Property 1=감정 B, Property 2=07 / Property 1=감정 B, Property 2=08 / Property 1=감정 B, Property 2=09 / Property 1=감정 B, Property 2=10 / Property 1=감정 B, Property 2=11 / Property 1=감정 B, Property 2=12 |
| [IMG_NewsDecor](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=825-7433) | 브랜드·아이콘 | 2004×326.6078 | Name=Microphone / Name=Hourglass / Name=Chart / Name=Clipping / Name=Timeline / Name=PrintingPress / Name=NewspaperBW / Name=RadioBW / Name=MoleSurprised / Name=MoleSmall / Name=Newspaper / Name=MoleHole / Name=MoleHeart / Name=Radio / Name=Camera / Name=Mole |

폴더 저장 성공 후 [스낵바 / 폴더 저장 완료](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2081-26380)에 실제 폴더명을 넣는다. 기준은 353×52px, 가로/세로 패딩 16/12px, 내부 gap 8px이다. v1.21의 별도 [저장 완료 화면](https://www.figma.com/design/BCWGzE5oIYdxzJ4wnX9dRb/?node-id=2084-5478)은 앞의 33개 범위와 별도다.

## 7. 현행 스타일

| Figma 텍스트 스타일 | 글꼴 | 굵기 | 크기 | 줄높이 | 자간 |
| --- | --- | --- | --- | --- | --- |
| TREND DIG/Type/display/large | Noto Sans KR | Bold | 40 | 52 PIXELS | 0 PIXELS |
| TREND DIG / Type / display/medium | Noto Sans KR | Bold | 32 | 42 PIXELS | 0 PIXELS |
| TREND DIG / Type / display/small | Noto Sans KR | Medium | 24 | 34 PIXELS | 0 PIXELS |
| TREND DIG / Type / heading/large | Noto Sans KR | Bold | 28 | 38 PIXELS | 0 PIXELS |
| TREND DIG / Type / heading/medium | Noto Sans KR | Bold | 24 | 32 PIXELS | 0 PIXELS |
| TREND DIG/Type/heading/small | Noto Sans KR | Bold | 20 | 32 PIXELS | 0 PIXELS |
| TREND DIG / Type / heading/xsmall | Noto Sans KR | Bold | 18 | 26 PIXELS | 0 PIXELS |
| TREND DIG / Type / heading/section | Noto Sans KR | Bold | 16 | 26 PIXELS | 0 PIXELS |
| TREND DIG / Type / body/large | Noto Sans KR | Regular | 17 | 28 PIXELS | 0 PIXELS |
| TREND DIG / Type / body/medium | Noto Sans KR | Regular | 16 | 26 PIXELS | 0 PIXELS |
| TREND DIG / Type / body/small | Noto Sans KR | Regular | 14 | 22 PIXELS | 0 PIXELS |
| TREND DIG / Type / body/caption | Noto Sans KR | Regular | 12 | 22 PIXELS | 0 PIXELS |
| TREND DIG / Type / label/large | Noto Sans KR | Medium | 16 | 26 PIXELS | 0 PIXELS |
| TREND DIG / Type / label/medium | Noto Sans KR | Medium | 14 | 22 PIXELS | 0 PIXELS |
| TREND DIG / Type / label/small | Noto Sans KR | Medium | 12 | 18 PIXELS | 0 PIXELS |
| TREND DIG / Type / metadata/default | Noto Sans KR | Regular | 12 | 18 PIXELS | 0 PIXELS |

| 컬러 스타일 | Paint |
| --- | --- |
| TREND DIG / Color / background/surface | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":1,"g":1,"b":1},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:577"}}}]` |
| TREND DIG/Color/background/default | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.9607843160629272,"g":0.9607843160629272,"b":0.9529411792755127},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:576"}}}]` |
| TREND DIG / Color / background/inverse | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.16078431904315948,"g":0.1764705926179886,"b":0.19607843458652496},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:578"}}}]` |
| TREND DIG / Color / text/primary | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.16078431904315948,"g":0.1764705926179886,"b":0.19607843458652496},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:579"}}}]` |
| TREND DIG / Color / text/secondary | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.3960784375667572,"g":0.4156862795352936,"b":0.43921568989753723},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:580"}}}]` |
| TREND DIG / Color / text/tertiary | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.45098039507865906,"g":0.46666666865348816,"b":0.4901960790157318},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:581"}}}]` |
| TREND DIG / Color / text/inverse | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":1,"g":1,"b":1},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:582"}}}]` |
| TREND DIG / Color / action/default | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.16078431904315948,"g":0.1764705926179886,"b":0.19607843458652496},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:583"}}}]` |
| TREND DIG / Color / action/pressed | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.2705882489681244,"g":0.2862745225429535,"b":0.30588236451148987},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:584"}}}]` |
| TREND DIG / Color / action/secondary | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":1,"g":1,"b":1},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:585"}}}]` |
| TREND DIG / Color / action/disabled | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.8666666746139526,"g":0.8705882430076599,"b":0.8627451062202454},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:586"}}}]` |
| TREND DIG / Color / action/link | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.1921568661928177,"g":0.3333333432674408,"b":0.8509804010391235},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:587"}}}]` |
| TREND DIG / Color / action/selected | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.16078431904315948,"g":0.1764705926179886,"b":0.19607843458652496},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:588"}}}]` |
| TREND DIG / Color / action/guide/marker | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.1921568661928177,"g":0.3333333432674408,"b":0.8509804010391235},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:589"}}}]` |
| TREND DIG / Color / action/guide/text | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.16078431904315948,"g":0.1764705926179886,"b":0.19607843458652496},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:590"}}}]` |
| TREND DIG / Color / highlight/default | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":1,"g":0.8470588326454163,"b":0.3019607961177826},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:591"}}}]` |
| TREND DIG / Color / highlight/soft | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":1,"g":0.9529411792755127,"b":0.7686274647712708},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:592"}}}]` |
| TREND DIG / Color / highlight/text | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.16078431904315948,"g":0.1764705926179886,"b":0.19607843458652496},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:593"}}}]` |
| TREND DIG / Color / sentiment/positive/default | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.12941177189350128,"g":0.4745098054409027,"b":0.1725490242242813},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:594"}}}]` |
| TREND DIG / Color / sentiment/positive/soft | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.9215686321258545,"g":0.9647058844566345,"b":0.9215686321258545},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:595"}}}]` |
| TREND DIG / Color / sentiment/negative/default | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.6549019813537598,"g":0.239215686917305,"b":0.22745098173618317},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:596"}}}]` |
| TREND DIG / Color / sentiment/negative/soft | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":1,"g":0.9333333373069763,"b":0.9254902005195618},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:597"}}}]` |
| TREND DIG / Color / border/default | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.800000011920929,"g":0.800000011920929,"b":0.800000011920929},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:598"}}}]` |
| TREND DIG / Color / icon/primary | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.16078431904315948,"g":0.1764705926179886,"b":0.19607843458652496},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:599"}}}]` |
| TREND DIG / Color / icon/accent | `[{"type":"SOLID","visible":true,"opacity":1,"blendMode":"NORMAL","color":{"r":0.1921568661928177,"g":0.3333333432674408,"b":0.8509804010391235},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:600"}}}]` |
| TREND DIG / Color / shadow/color | `[{"type":"SOLID","visible":true,"opacity":0.05000000074505806,"blendMode":"NORMAL","color":{"r":0.1921568661928177,"g":0.3333333432674408,"b":0.8509804010391235},"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:601"}}}]` |

| 효과 스타일 | Effect |
| --- | --- |
| Drop Shadow | `[{"type":"DROP_SHADOW","visible":true,"radius":8,"boundVariables":{},"color":{"r":0.1921568661928177,"g":0.3333333432674408,"b":0.8509804010391235,"a":0.05000000074505806},"offset":{"x":0,"y":2},"spread":0,"blendMode":"NORMAL","showShadowBehindNode":true}]` |
| TREND DIG/Shadow/Default | `[{"type":"DROP_SHADOW","visible":true,"radius":8,"boundVariables":{"color":{"type":"VARIABLE_ALIAS","id":"VariableID:444:601"},"spread":{"type":"VARIABLE_ALIAS","id":"VariableID:454:62"},"offsetX":{"type":"VARIABLE_ALIAS","id":"VariableID:454:59"},"offsetY":{"type":"VARIABLE_ALIAS","id":"VariableID:454:60"},"radius":{"type":"VARIABLE_ALIAS","id":"VariableID:454:61"}},"color":{"r":0.1921568661928177,"g":0.3333333432674408,"b":0.8509804010391235,"a":0.05000000074505806},"offset":{"x":0,"y":2},"spread":0,"blendMode":"NORMAL","showShadowBehindNode":true}]` |
| TREND DIG/Effect/bottom-nav-glass | `[{"type":"GLASS","visible":true,"radius":25,"boundVariables":{},"refraction":0.800000011920929,"depth":20,"lightAngle":-45,"lightIntensity":0.800000011920929,"dispersion":0.5,"splay":0}]` |
| TREND DIG/Effect/news-image-texture | `[{"type":"TEXTURE","visible":true,"radius":0.863095223903656,"boundVariables":{},"noiseSize":3.452380895614624,"noiseSizeVector":{"x":3.452380895614624,"y":3.452380895614624},"clipToShape":false}]` |

## 8. 현행 변수

RGBA는 Figma의 0–1 범위이며 →는 별칭 연결이다.

| 컬렉션 | 모드 |
| --- | --- |
| Color | TREND-DIG-color-variables-v1.2 (441:0) |
| Radius | TREND-DIG-radius-variables-v1.2 (446:1) |
| Size | TREND-DIG-size-variables-v1.2 (446:3) |
| TREND DIG / Typography | Mode 1 (464:0) |

| 컬렉션 | 변수 | 타입 | 모드별 값 | Figma ID |
| --- | --- | --- | --- | --- |
| Color | primitive/neutral/50 | COLOR | 441:0 = {"r":1,"g":1,"b":1,"a":1} | VariableID:444:539 |
| Color | primitive/neutral/100 | COLOR | 441:0 = {"r":0.9607843160629272,"g":0.9607843160629272,"b":0.9529411792755127,"a":1} | VariableID:444:540 |
| Color | primitive/neutral/200 | COLOR | 441:0 = {"r":0.9176470637321472,"g":0.9176470637321472,"b":0.9098039269447327,"a":1} | VariableID:444:541 |
| Color | primitive/neutral/300 | COLOR | 441:0 = {"r":0.8666666746139526,"g":0.8705882430076599,"b":0.8627451062202454,"a":1} | VariableID:444:542 |
| Color | primitive/neutral/400 | COLOR | 441:0 = {"r":0.7098039388656616,"g":0.7176470756530762,"b":0.729411780834198,"a":1} | VariableID:444:543 |
| Color | primitive/neutral/500 | COLOR | 441:0 = {"r":0.5372549295425415,"g":0.5529412031173706,"b":0.572549045085907,"a":1} | VariableID:444:544 |
| Color | primitive/neutral/600 | COLOR | 441:0 = {"r":0.3960784375667572,"g":0.4156862795352936,"b":0.43921568989753723,"a":1} | VariableID:444:545 |
| Color | primitive/neutral/700 | COLOR | 441:0 = {"r":0.2705882489681244,"g":0.2862745225429535,"b":0.30588236451148987,"a":1} | VariableID:444:546 |
| Color | primitive/neutral/800 | COLOR | 441:0 = {"r":0.16078431904315948,"g":0.1764705926179886,"b":0.19607843458652496,"a":1} | VariableID:444:547 |
| Color | primitive/neutral/900 | COLOR | 441:0 = {"r":0.09803921729326248,"g":0.09803921729326248,"b":0.09803921729326248,"a":1} | VariableID:444:548 |
| Color | primitive/neutral/tertiary | COLOR | 441:0 = {"r":0.45098039507865906,"g":0.46666666865348816,"b":0.4901960790157318,"a":1} | VariableID:444:549 |
| Color | primitive/neutral/border | COLOR | 441:0 = {"r":0.800000011920929,"g":0.800000011920929,"b":0.800000011920929,"a":1} | VariableID:444:550 |
| Color | primitive/cobalt/50 | COLOR | 441:0 = {"r":0.9529411792755127,"g":0.9607843160629272,"b":1,"a":1} | VariableID:444:551 |
| Color | primitive/cobalt/100 | COLOR | 441:0 = {"r":0.9137254953384399,"g":0.9333333373069763,"b":1,"a":1} | VariableID:444:552 |
| Color | primitive/cobalt/200 | COLOR | 441:0 = {"r":0.7921568751335144,"g":0.8352941274642944,"b":0.9882352948188782,"a":1} | VariableID:444:553 |
| Color | primitive/cobalt/300 | COLOR | 441:0 = {"r":0.6392157077789307,"g":0.7098039388656616,"b":0.9607843160629272,"a":1} | VariableID:444:554 |
| Color | primitive/cobalt/400 | COLOR | 441:0 = {"r":0.47058823704719543,"g":0.5686274766921997,"b":0.929411768913269,"a":1} | VariableID:444:555 |
| Color | primitive/cobalt/500 | COLOR | 441:0 = {"r":0.1921568661928177,"g":0.3333333432674408,"b":0.8509804010391235,"a":1} | VariableID:444:556 |
| Color | primitive/cobalt/600 | COLOR | 441:0 = {"r":0.1411764770746231,"g":0.2705882489681244,"b":0.7215686440467834,"a":1} | VariableID:444:557 |
| Color | primitive/cobalt/700 | COLOR | 441:0 = {"r":0.11764705926179886,"g":0.21176470816135406,"b":0.5686274766921997,"a":1} | VariableID:444:558 |
| Color | primitive/cobalt/800 | COLOR | 441:0 = {"r":0.09019608050584793,"g":0.1568627506494522,"b":0.4000000059604645,"a":1} | VariableID:444:559 |
| Color | primitive/cobalt/900 | COLOR | 441:0 = {"r":0.062745101749897,"g":0.10196078568696976,"b":0.250980406999588,"a":1} | VariableID:444:560 |
| Color | primitive/cobalt/500-alpha-05 | COLOR | 441:0 = {"r":0.1921568661928177,"g":0.3333333432674408,"b":0.8509804010391235,"a":0.05000000074505806} | VariableID:444:561 |
| Color | primitive/yellow/50 | COLOR | 441:0 = {"r":1,"g":0.9843137264251709,"b":0.9176470637321472,"a":1} | VariableID:444:562 |
| Color | primitive/yellow/100 | COLOR | 441:0 = {"r":1,"g":0.9529411792755127,"b":0.7686274647712708,"a":1} | VariableID:444:563 |
| Color | primitive/yellow/200 | COLOR | 441:0 = {"r":1,"g":0.9098039269447327,"b":0.5686274766921997,"a":1} | VariableID:444:564 |
| Color | primitive/yellow/300 | COLOR | 441:0 = {"r":1,"g":0.8470588326454163,"b":0.3019607961177826,"a":1} | VariableID:444:565 |
| Color | primitive/yellow/400 | COLOR | 441:0 = {"r":0.9490196108818054,"g":0.772549033164978,"b":0.18039216101169586,"a":1} | VariableID:444:566 |
| Color | primitive/yellow/500 | COLOR | 441:0 = {"r":0.8666666746139526,"g":0.6901960968971252,"b":0.10980392247438431,"a":1} | VariableID:444:567 |
| Color | primitive/yellow/600 | COLOR | 441:0 = {"r":0.7215686440467834,"g":0.5647059082984924,"b":0.08235294371843338,"a":1} | VariableID:444:568 |
| Color | primitive/yellow/700 | COLOR | 441:0 = {"r":0.5686274766921997,"g":0.43921568989753723,"b":0.06666667014360428,"a":1} | VariableID:444:569 |
| Color | primitive/yellow/800 | COLOR | 441:0 = {"r":0.4274509847164154,"g":0.32549020648002625,"b":0.0470588244497776,"a":1} | VariableID:444:570 |
| Color | primitive/yellow/900 | COLOR | 441:0 = {"r":0.2705882489681244,"g":0.2078431397676468,"b":0.0313725508749485,"a":1} | VariableID:444:571 |
| Color | primitive/green/default | COLOR | 441:0 = {"r":0.12941177189350128,"g":0.4745098054409027,"b":0.1725490242242813,"a":1} | VariableID:444:572 |
| Color | primitive/green/soft | COLOR | 441:0 = {"r":0.9215686321258545,"g":0.9647058844566345,"b":0.9215686321258545,"a":1} | VariableID:444:573 |
| Color | primitive/red/default | COLOR | 441:0 = {"r":0.6549019813537598,"g":0.239215686917305,"b":0.22745098173618317,"a":1} | VariableID:444:574 |
| Color | primitive/red/soft | COLOR | 441:0 = {"r":1,"g":0.9333333373069763,"b":0.9254902005195618,"a":1} | VariableID:444:575 |
| Color | semantic/background/default | COLOR | 441:0 = → primitive/neutral/100 | VariableID:444:576 |
| Color | semantic/background/surface | COLOR | 441:0 = → primitive/neutral/50 | VariableID:444:577 |
| Color | semantic/background/inverse | COLOR | 441:0 = → primitive/neutral/800 | VariableID:444:578 |
| Color | semantic/text/primary | COLOR | 441:0 = → primitive/neutral/800 | VariableID:444:579 |
| Color | semantic/text/secondary | COLOR | 441:0 = → primitive/neutral/600 | VariableID:444:580 |
| Color | semantic/text/tertiary | COLOR | 441:0 = → primitive/neutral/tertiary | VariableID:444:581 |
| Color | semantic/text/inverse | COLOR | 441:0 = → primitive/neutral/50 | VariableID:444:582 |
| Color | semantic/action/default | COLOR | 441:0 = → primitive/neutral/800 | VariableID:444:583 |
| Color | semantic/action/pressed | COLOR | 441:0 = → primitive/neutral/700 | VariableID:444:584 |
| Color | semantic/action/secondary | COLOR | 441:0 = → primitive/neutral/50 | VariableID:444:585 |
| Color | semantic/action/disabled | COLOR | 441:0 = → primitive/neutral/300 | VariableID:444:586 |
| Color | semantic/action/link | COLOR | 441:0 = → primitive/cobalt/500 | VariableID:444:587 |
| Color | semantic/action/selected | COLOR | 441:0 = → primitive/neutral/800 | VariableID:444:588 |
| Color | semantic/action/guide/marker | COLOR | 441:0 = → primitive/cobalt/500 | VariableID:444:589 |
| Color | semantic/action/guide/text | COLOR | 441:0 = → primitive/neutral/800 | VariableID:444:590 |
| Color | semantic/highlight/default | COLOR | 441:0 = → primitive/yellow/300 | VariableID:444:591 |
| Color | semantic/highlight/soft | COLOR | 441:0 = → primitive/yellow/100 | VariableID:444:592 |
| Color | semantic/highlight/text | COLOR | 441:0 = → primitive/neutral/800 | VariableID:444:593 |
| Color | semantic/sentiment/positive/default | COLOR | 441:0 = → primitive/green/default | VariableID:444:594 |
| Color | semantic/sentiment/positive/soft | COLOR | 441:0 = → primitive/green/soft | VariableID:444:595 |
| Color | semantic/sentiment/negative/default | COLOR | 441:0 = → primitive/red/default | VariableID:444:596 |
| Color | semantic/sentiment/negative/soft | COLOR | 441:0 = → primitive/red/soft | VariableID:444:597 |
| Color | semantic/border/default | COLOR | 441:0 = → primitive/neutral/border | VariableID:444:598 |
| Color | semantic/icon/primary | COLOR | 441:0 = → primitive/neutral/800 | VariableID:444:599 |
| Color | semantic/icon/accent | COLOR | 441:0 = → primitive/cobalt/500 | VariableID:444:600 |
| Color | semantic/shadow/color | COLOR | 441:0 = → primitive/cobalt/500-alpha-05 | VariableID:444:601 |
| Radius | radius/none | FLOAT | 446:1 = 0 | VariableID:446:603 |
| Radius | radius/sm | FLOAT | 446:1 = 4 | VariableID:446:604 |
| Radius | radius/md | FLOAT | 446:1 = 8 | VariableID:446:605 |
| Radius | radius/lg | FLOAT | 446:1 = 12 | VariableID:446:606 |
| Radius | radius/xl | FLOAT | 446:1 = 16 | VariableID:446:607 |
| Radius | radius/full | FLOAT | 446:1 = 999 | VariableID:446:608 |
| Size | button/sm | FLOAT | 446:3 = 32 | VariableID:446:614 |
| Size | button/md | FLOAT | 446:3 = 44 | VariableID:446:615 |
| Size | button/lg | FLOAT | 446:3 = 52 | VariableID:446:616 |
| Size | news-card/padding | FLOAT | 446:3 = 16 | VariableID:446:617 |
| Size | news-card/gap | FLOAT | 446:3 = 8 | VariableID:446:618 |
| Size | news-card/list-gap | FLOAT | 446:3 = 12 | VariableID:446:619 |
| Size | panel/padding/sm | FLOAT | 446:3 = 12 | VariableID:446:620 |
| Size | panel/padding/md | FLOAT | 446:3 = 16 | VariableID:446:621 |
| Size | panel/gap | FLOAT | 446:3 = 12 | VariableID:446:622 |
| Size | panel/section-gap | FLOAT | 446:3 = 20 | VariableID:446:623 |
| Size | spacing/none | FLOAT | 446:3 = 0 | VariableID:454:41 |
| Size | spacing/xs | FLOAT | 446:3 = 4 | VariableID:454:42 |
| Size | spacing/sm | FLOAT | 446:3 = 8 | VariableID:454:43 |
| Size | spacing/md | FLOAT | 446:3 = 12 | VariableID:454:44 |
| Size | spacing/lg | FLOAT | 446:3 = 16 | VariableID:454:45 |
| Size | spacing/xl | FLOAT | 446:3 = 24 | VariableID:454:46 |
| Size | icon/sm | FLOAT | 446:3 = 16 | VariableID:454:47 |
| Size | icon/md | FLOAT | 446:3 = 20 | VariableID:454:48 |
| Size | icon/lg | FLOAT | 446:3 = 24 | VariableID:454:49 |
| Size | chip/height | FLOAT | 446:3 = 46 | VariableID:454:50 |
| Size | toggle/width | FLOAT | 446:3 = 52 | VariableID:454:51 |
| Size | toggle/height | FLOAT | 446:3 = 28 | VariableID:454:52 |
| Size | toggle/radius | FLOAT | 446:3 = 14 | VariableID:454:53 |
| Size | toggle/knob | FLOAT | 446:3 = 20 | VariableID:454:54 |
| Size | guide/width | FLOAT | 446:3 = 24 | VariableID:454:55 |
| Size | guide/height | FLOAT | 446:3 = 4 | VariableID:454:56 |
| Size | border/width | FLOAT | 446:3 = 1 | VariableID:454:57 |
| Size | badge/height | FLOAT | 446:3 = 24 | VariableID:454:58 |
| Size | shadow/x | FLOAT | 446:3 = 0 | VariableID:454:59 |
| Size | shadow/y | FLOAT | 446:3 = 2 | VariableID:454:60 |
| Size | shadow/blur | FLOAT | 446:3 = 8 | VariableID:454:61 |
| Size | shadow/spread | FLOAT | 446:3 = 0 | VariableID:454:62 |
| TREND DIG / Typography | family/current | STRING | 464:0 = "Noto Sans KR" | VariableID:464:83 |
| TREND DIG / Typography | size/40 | FLOAT | 464:0 = 40 | VariableID:464:85 |
| TREND DIG / Typography | line-height/52 | FLOAT | 464:0 = 52 | VariableID:464:86 |
| TREND DIG / Typography | style/bold | STRING | 464:0 = "Bold" | VariableID:464:87 |
| TREND DIG / Typography | letter-spacing/display/large | FLOAT | 464:0 = 0 | VariableID:464:88 |
| TREND DIG / Typography | size/32 | FLOAT | 464:0 = 32 | VariableID:464:90 |
| TREND DIG / Typography | line-height/42 | FLOAT | 464:0 = 42 | VariableID:464:91 |
| TREND DIG / Typography | letter-spacing/display/medium | FLOAT | 464:0 = 0 | VariableID:464:92 |
| TREND DIG / Typography | size/24 | FLOAT | 464:0 = 24 | VariableID:464:94 |
| TREND DIG / Typography | line-height/34 | FLOAT | 464:0 = 34 | VariableID:464:95 |
| TREND DIG / Typography | style/medium | STRING | 464:0 = "Medium" | VariableID:464:96 |
| TREND DIG / Typography | letter-spacing/display/small | FLOAT | 464:0 = 0 | VariableID:464:97 |
| TREND DIG / Typography | size/28 | FLOAT | 464:0 = 28 | VariableID:464:99 |
| TREND DIG / Typography | line-height/38 | FLOAT | 464:0 = 38 | VariableID:464:100 |
| TREND DIG / Typography | letter-spacing/heading/large | FLOAT | 464:0 = 0 | VariableID:464:101 |
| TREND DIG / Typography | line-height/32 | FLOAT | 464:0 = 32 | VariableID:464:103 |
| TREND DIG / Typography | letter-spacing/heading/medium | FLOAT | 464:0 = 0 | VariableID:464:104 |
| TREND DIG / Typography | size/20 | FLOAT | 464:0 = 20 | VariableID:464:106 |
| TREND DIG / Typography | letter-spacing/heading/small | FLOAT | 464:0 = 0 | VariableID:464:107 |
| TREND DIG / Typography | size/18 | FLOAT | 464:0 = 18 | VariableID:464:109 |
| TREND DIG / Typography | line-height/26 | FLOAT | 464:0 = 26 | VariableID:464:110 |
| TREND DIG / Typography | letter-spacing/heading/xsmall | FLOAT | 464:0 = 0 | VariableID:464:111 |
| TREND DIG / Typography | size/16 | FLOAT | 464:0 = 16 | VariableID:464:113 |
| TREND DIG / Typography | letter-spacing/heading/section | FLOAT | 464:0 = 0 | VariableID:464:114 |
| TREND DIG / Typography | size/17 | FLOAT | 464:0 = 17 | VariableID:464:116 |
| TREND DIG / Typography | line-height/28 | FLOAT | 464:0 = 28 | VariableID:464:117 |
| TREND DIG / Typography | style/regular | STRING | 464:0 = "Regular" | VariableID:464:118 |
| TREND DIG / Typography | letter-spacing/body/large | FLOAT | 464:0 = 0 | VariableID:464:119 |
| TREND DIG / Typography | letter-spacing/body/medium | FLOAT | 464:0 = 0 | VariableID:464:121 |
| TREND DIG / Typography | size/14 | FLOAT | 464:0 = 14 | VariableID:464:123 |
| TREND DIG / Typography | line-height/22 | FLOAT | 464:0 = 22 | VariableID:464:124 |
| TREND DIG / Typography | letter-spacing/body/small | FLOAT | 464:0 = 0 | VariableID:464:125 |
| TREND DIG / Typography | size/12 | FLOAT | 464:0 = 12 | VariableID:464:127 |
| TREND DIG / Typography | letter-spacing/body/caption | FLOAT | 464:0 = 0 | VariableID:464:128 |
| TREND DIG / Typography | letter-spacing/label/large | FLOAT | 464:0 = 0 | VariableID:464:130 |
| TREND DIG / Typography | letter-spacing/label/medium | FLOAT | 464:0 = 0 | VariableID:464:132 |
| TREND DIG / Typography | line-height/18 | FLOAT | 464:0 = 18 | VariableID:464:134 |
| TREND DIG / Typography | letter-spacing/label/small | FLOAT | 464:0 = 0 | VariableID:464:135 |
| TREND DIG / Typography | letter-spacing/metadata/default | FLOAT | 464:0 = 0 | VariableID:464:137 |
| Size | border/width-2 | FLOAT | 446:3 = 2 | VariableID:467:56 |
| Radius | Boolean | BOOLEAN | 446:1 = true | VariableID:476:1030 |
| Radius | Boolean 2 | BOOLEAN | 446:1 = true | VariableID:476:1031 |
| Radius | button/width-md | FLOAT | 446:1 = 170 | VariableID:476:1494 |
| Radius | text/title | STRING | 446:1 = "제목" | VariableID:665:1487 |
| Radius | String | STRING | 446:1 = "산업 흐름을 보려면 로그인하세요" | VariableID:1478:14329 |
| Color | String | STRING | 441:0 = "String value" | VariableID:1816:20670 |
| Color | String 2 | STRING | 441:0 = "String value" | VariableID:1826:25945 |
| Color | -2 | STRING | 441:0 = "10월" | VariableID:2135:33634 |
| Color | +1 | STRING | 441:0 = "1월" | VariableID:2135:33639 |
| Color | +2 | STRING | 441:0 = "2월" | VariableID:2135:33644 |
| Color | -1 | STRING | 441:0 = "10월" | VariableID:2135:33649 |
| TREND DIG / Typography | +1 | STRING | 464:0 = "12월" | VariableID:2141:33650 |
| TREND DIG / Typography | +2 | STRING | 464:0 = "1월" | VariableID:2141:33651 |
| TREND DIG / Typography | 제목 | STRING | 464:0 = "제목" | VariableID:2150:36159 |
| TREND DIG / Typography | 윗캡션 | STRING | 464:0 = "String value" | VariableID:2150:62290 |

## 9. 검수와 현행 예외

- 동일 데이터로 화면을 캡처해 기준 Figma와 같은 뷰포트로 겹쳐 비교한다. 바깥 높이, 제목 첫 줄과 끝 줄, 본문 카드 경계, 선택 탭, 하단 기준선, 딤·시트 순서와 장식 크롭을 확인한다. 링크된 Figma 화면이 최종 시각 기준이다.
- 02 로그인 안내와 18-A 비로그인 스크랩 로그인 팝업의 표시/쉘 높이는 각각 852/1124px, 852/1020px이다. 두 화면은 기본 내비게이션이 표시 경계 아래에 있다. 24 폴더 삭제 확인과 21 스크랩 즉시 완료는 852/860px이다. 동일 결과 재현 시 현재 클리핑과 오버레이 위치를 임의 정규화하지 않는다.
- 세 번째 22 보관함(2063:11186)은 TAB 355px, 내용물 슬롯 353px이다. 이 2px 차이는 실측이므로 기존 화면 재현과 너비 수정의 검증을 분리한다.
- 이 판은 Figma 노드의 구조와 수치를 기록했다. 실제 MVP를 렌더링한 픽셀 비교는 포함하지 않는다.
