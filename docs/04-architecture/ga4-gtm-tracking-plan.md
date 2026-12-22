# TRANDIG GA4·GTM 측정 계획

> 2026-12-18 작성 · 대상: 현재 배포본(https://hk06-agile01-n.onrender.com) · 상태: 계획 (아직 구현 전)

## 1. 목적

PRD 9장의 검증 지표를 실제 사용 데이터로 보조한다. **클릭 수만으로 성공을 판단하지 않는다**(PRD). 사용자 테스트로만 잴 수 있는 지표(흐름 이해 성공률, 전망 오인율)는 GA4 로 대신하지 않는다.

| PRD 지표 | GA4 로 볼 수 있는가 | 쓰는 이벤트 |
| --- | --- | --- |
| 흐름 이해 성공률 | ❌ 사용자 테스트 전용 | — |
| 자발적 기사 열람률 | △ 근사치: 월별 흐름 → 사건 → 기사로 이어진 세션 비율 | `page_view`(timeline) → `select_event` → `view_article` |
| 복수 사건 탐색률 | ✅ 사건을 2개 이상 연 세션 ÷ 월별 흐름을 본 세션 | `view_event` (세션당 개수) |
| 전망 오인율 | ❌ 사용자 테스트 전용 | — |
| (보조) 근거 확인 행동 | ✅ 근거 번호·근거 기사를 누른 비율 | `click_source_number`, `select_evidence_article` |
| (보조) 흐름 활용 | ✅ 흐름 묶음·연관 기사 화면 이용 | `select_flow_group`, `view_related_flow` |

### 원칙

- **개인정보를 보내지 않는다.** 이메일·이름·메모 본문·스크랩 내용은 보내지 않는다. 산업 ID, 사건 ID, 기사 ID, 화면 동작만 보낸다(PRD 9장).
- 검색어는 보내되 50자로 자르고, 메모 검색(보관함)은 검색어 없이 "검색함" 사실만 보낸다.
- 이벤트 이름은 GA4 권장 이벤트가 있으면 그것을 쓴다(`login`, `search`, `select_content`, `share` 등). 나머지는 `동사_대상` snake_case.
- 한 동작에 이벤트 하나. 같은 클릭으로 두 이벤트를 보내지 않는다.

---

## 2. 구조

```
앱(Next.js) ── dataLayer.push({event, ...params}) ──▶ GTM 컨테이너 ──▶ GA4 속성
                (lib/analytics.ts 의 track())        (태그·트리거·변수)
```

| 항목 | 결정 |
| --- | --- |
| GTM 설치 | `@next/third-parties/google` 의 `<GoogleTagManager gtmId=… />` 를 `src/app/layout.tsx` 에 넣는다 (Next.js 공식 방식) |
| 컨테이너 ID | 서버 환경 변수 `GTM_ID` (Render Environment). 레이아웃은 서버 컴포넌트라 `NEXT_PUBLIC_` 접두사가 필요 없다. 값이 없으면 GTM 을 넣지 않는다 (로컬·테스트에서 데이터가 섞이지 않게) |
| 이벤트 전송 | `src/lib/analytics.ts` 에 `track(event, params)` 하나를 두고 모든 화면이 이것만 쓴다. 안에서 `sendGTMEvent` 호출, 실패해도 앱 동작에 영향 없음 |
| 페이지뷰 | App Router 는 화면 이동 때 페이지를 새로 읽지 않는다. GA4 자동 페이지뷰를 끄고(`send_page_view: false`), 경로가 바뀔 때마다 `RouteTracker`(클라이언트 컴포넌트)가 `page_view` 를 직접 보낸다. 화면 종류·ID 를 함께 보내기 위해서다 |
| 개발·운영 분리 | GA4 속성 2개(운영 / 테스트) 또는 GTM 환경(Environments)으로 분리. 팀원 접속은 GA4 내부 트래픽 필터로 제외 |
| 동의 | 한국 개인정보보호법 기준으로 개인정보처리방침에 "서비스 개선을 위한 이용 통계(Google Analytics) 수집" 항목을 추가한다. 광고 기능(Google Signals, 광고 개인화)은 끈다 |

---

## 3. 공통 파라미터

모든 이벤트에 붙인다 (`track()` 이 자동으로 채운다).

| 파라미터 | 값 예 | 설명 |
| --- | --- | --- |
| `page_type` | `home` `timeline` `event` `event_related` `article` `search` `library` `onboarding` `login` | 화면 종류 |
| `industry_id` | `semiconductor` / `all` | 지금 보고 있는 산업 |
| `app_version` | `2026.12.18` | 배포 구분 (빌드 시 주입) |

사용자 속성 (user property):

| 속성 | 값 예 | 설명 |
| --- | --- | --- |
| `interest_count` | `1` | 관심 산업 수 (어떤 산업인지는 이벤트로 본다) |
| `login_type` | `kakao_mock` | MVP 는 모의 로그인 |

---

## 4. 이벤트 목록

★ = GA4 **주요 이벤트(Key event)** 로 표시할 것

### 4-1. 시작·온보딩

| 이벤트 | 언제 (코드 위치) | 파라미터 | 목적 |
| --- | --- | --- | --- |
| `login` | 카카오로 시작하기 누름 (`features/auth/LoginView.tsx`) | `method: kakao` | 유입 → 시작 전환 |
| `onboarding_complete` ★ | 저장하고 흐름 보기 (`features/onboarding/OnboardingView.tsx`) | `industries`(쉼표), `industry_count` | 첫 설정 완료율 |
| `logout` | 보관함의 로그아웃 (`features/library/LibraryView.tsx`) | — | |

### 4-2. 홈

| 이벤트 | 언제 | 파라미터 | 목적 |
| --- | --- | --- | --- |
| `switch_industry` | 산업 선택 시트에서 산업 변경 (`features/home/HomeView.tsx`) | `from_industry`, `to_industry` | 다른 산업 탐색 |
| `select_highlight` | "가장 큰 변화" 항목 누름 | `event_id`, `position` | 핵심 변화 목록이 흐름 진입을 돕는지 (PRD 9장 비교) |
| `select_latest_news` | 홈 "최신 뉴스" 기사 누름 | `article_id`, `position` | |

### 4-3. 기간 선택·검색

| 이벤트 | 언제 | 파라미터 | 목적 |
| --- | --- | --- | --- |
| `apply_period` | 기간 패널에서 적용 (`components/MonthPicker.tsx`) | `years`(예 `2025,2026`), `months`(예 `02,11` 또는 `all`), `month_count`, `location`(`home`/`timeline`/`search`) | 어떤 기간을 보는지 |
| `period_required_prompt` | 기간 없이 검색해 안내가 뜸 (`features/home/HomeSearch.tsx`) | `location` | 필수 기간이 막고 있는지 |
| `search` ★ | 검색 실행 (홈 인라인 `HomeSearch`, 검색 화면 `SearchBox`) | `search_term`(50자), `years`, `months`, `scope`(`industry`/`all`), `results_count`, `location` | 검색 사용·결과 없음 비율 |
| `search_no_results` | 결과 0건 | `search_term`, `years`, `months` | 데이터 공백 파악 |
| `select_search_result` | 검색 결과 기사 누름 | `article_id`, `position`, `search_term` | 검색 → 기사 전환 |
| `clear_search` | 검색 지우기 | `location` | |

### 4-4. 월별 흐름 (핵심)

| 이벤트 | 언제 | 파라미터 | 목적 |
| --- | --- | --- | --- |
| `select_event` | 월별 사건 카드 누름 (`features/timeline/FlowClient.tsx` `EventCard`) | `event_id`, `event_month`, `position`(그달 순서), `in_more`(더 보기 안인지) | 자발적 열람 |
| `select_flow_group` | 흐름 묶음 카드 누름 (`FlowCard`) | `flow_title`, `event_month`, `event_count` | 묶음 카드 효과 |
| `expand_more_events` | 그달 "더 보기" (`MoreEvents`) | `event_month`, `hidden_count` | 월 3개 기본값 검증 (PRD 10장) |

### 4-5. 사건 화면

| 이벤트 | 언제 | 파라미터 | 목적 |
| --- | --- | --- | --- |
| `view_event` ★ | 사건 화면 진입 (페이지뷰와 함께, `app/(main)/events/[id]`) | `event_id`, `event_month`, `has_flow`, `has_outlook`, `entry`(`timeline`/`highlight`/`library`/`article`/`direct`) | 복수 사건 탐색률의 분자 |
| `switch_event_tab` | "사건 전체 흐름" ↔ "n월 기사·근거" (`features/event/EventClient.tsx` `EventTabs`) | `event_id`, `tab`(`flow`/`month`) | |
| `click_source_number` | 요약 문장 끝 근거 번호 [n] 누름 | `event_id`, `claim_section`(`change`/`background`/`outlook`), `label`(`fact`/`analysis`/`forecast`), `source_number` | **근거 확인 행동** |
| `expand_flow_step` | 흐름 단계의 기사 펼치기 (`StepArticles`) | `event_id`, `step_period` | 흐름 단계 활용 |
| `select_evidence_article` | 근거 기사 목록에서 기사 누름 | `event_id`, `article_id`, `is_direct`, `source_number` | 사건 → 기사 |
| `view_related_flow` | 관련 뉴스 흐름 화면 진입 (`events/[id]/related`) | `event_id`, `flow_title`, `entry`(`event`/`flow_group`) | |

### 4-6. 기사 화면

| 이벤트 | 언제 | 파라미터 | 목적 |
| --- | --- | --- | --- |
| `view_article` | 기사 화면 진입 | `article_id`, `label`, `has_summary`, `ai_summary`, `entry`(`event`/`search`/`related`/`home`/`library`) | 기사 열람 |
| `click_original` ★ | 원문 보기 (외부 링크) | `article_id`, `publisher` | 원문까지 확인하는지 |
| `back_to_flow` | 흐름에서 보기 | `article_id`, `event_id` | 기사 → 흐름 복귀 |

### 4-7. 보관함·스크랩

| 이벤트 | 언제 | 파라미터 | 목적 |
| --- | --- | --- | --- |
| `add_scrap` ★ | 스크랩 저장 (`components/ui/ScrapButton.tsx`) | `content_kind`(`event`/`article`/`step`/`summary`), `content_id`, `page_type` | 다시 볼 가치 |
| `remove_scrap` | 스크랩 해제·삭제 | `content_kind` | |
| `save_memo` | 메모 저장 | `content_kind`, `memo_length_bucket`(`1-20`/`21-100`/`100+`) | 메모 본문은 보내지 않음 |
| `create_folder` | 폴더 만들기 | `folder_count` | 폴더 이름은 보내지 않음 |
| `search_library` | 보관함 검색 (입력 멈춘 뒤 1회) | `results_count` | 검색어는 보내지 않음 |

### 4-8. 품질

| 이벤트 | 언제 | 파라미터 | 목적 |
| --- | --- | --- | --- |
| `storage_error` | `STORAGE_FAILED` / `STORAGE_CONFLICT` 발생 (`store/storage.ts`) | `type`(`failed`/`conflict`) | 기기 저장 문제 빈도 |
| `summary_unavailable` | 사건 요약 "아직 준비하지 못했어요" 표시 | `event_id` | 데이터 공백 |

### 4-9. 페이지뷰

| 이벤트 | 언제 | 파라미터 |
| --- | --- | --- |
| `page_view` | 경로·쿼리가 바뀔 때마다 (`RouteTracker`) | `page_location`, `page_path`, `page_title`, `page_type`, `industry_id`, `event_id`·`article_id`(해당 화면만) |

> `?from=` 같은 내부 복귀 경로 쿼리는 `page_location` 에서 지운다 (보고서가 쪼개지지 않게).

---

## 5. GTM 설정 목록

### 태그 (4개면 충분)

| 태그 | 종류 | 트리거 | 설정 |
| --- | --- | --- | --- |
| `GA4 - Google 태그` | Google 태그 | Initialization - All Pages | 측정 ID `G-XXXX`, `send_page_view = false`, 사용자 속성 `interest_count`·`login_type` |
| `GA4 - page_view` | GA4 이벤트 | 맞춤 이벤트 `page_view` | 이벤트 이름 `page_view` + 페이지 파라미터 |
| `GA4 - 앱 이벤트` | GA4 이벤트 | 맞춤 이벤트 (정규식, 아래) | 이벤트 이름 `{{Event}}`, 파라미터는 **이벤트 설정 변수**로 한 번에 매핑 |
| `GA4 - 원문 외부 링크 (보조)` | GA4 이벤트 | 링크 클릭 - hankyung.com | `click_original` 이 앱에서 안 왔을 때 대비. 앱 이벤트가 정상이면 일시중지 |

앱 이벤트 트리거 정규식:

```
^(login|logout|onboarding_complete|switch_industry|select_highlight|select_latest_news|apply_period|period_required_prompt|search|search_no_results|select_search_result|clear_search|select_event|select_flow_group|expand_more_events|view_event|switch_event_tab|click_source_number|expand_flow_step|select_evidence_article|view_related_flow|view_article|click_original|back_to_flow|add_scrap|remove_scrap|save_memo|create_folder|search_library|storage_error|summary_unavailable)$
```

### 변수

- 데이터 영역 변수(DLV) — 위 이벤트 파라미터마다 하나: `page_type`, `industry_id`, `app_version`, `event_id`, `article_id`, `event_month`, `position`, `in_more`, `flow_title`, `event_count`, `hidden_count`, `tab`, `claim_section`, `label`, `source_number`, `is_direct`, `has_flow`, `has_outlook`, `has_summary`, `ai_summary`, `entry`, `search_term`, `years`, `months`, `month_count`, `scope`, `results_count`, `location`, `content_kind`, `content_id`, `memo_length_bucket`, `folder_count`, `type`, `method`, `industries`, `industry_count`, `from_industry`, `to_industry`, `publisher`, `step_period`
- **이벤트 설정 변수** 1개: 위 DLV 를 모두 묶어 `GA4 - 앱 이벤트` 에서 재사용
- 내장 변수: Event, Page Path, Click URL

---

## 6. GA4 설정

| 항목 | 값 |
| --- | --- |
| 데이터 스트림 | 웹 1개 (운영 도메인). 향상된 측정은 **스크롤·외부 링크 클릭만 켠다.** 페이지 변경(기록 변경) 페이지뷰는 RouteTracker 와, 사이트 검색(`view_search_results`)은 앱의 `search` 이벤트와 겹치므로 끈다 |
| 맞춤 측정기준 (이벤트 범위) | `page_type`, `industry_id`, `event_id`, `article_id`, `event_month`, `flow_title`, `tab`, `claim_section`, `label`, `entry`, `location`, `content_kind`, `scope`, `is_direct` (무료 한도 50개 안) |
| 맞춤 측정항목 | `position`, `results_count`, `source_number` |
| 사용자 범위 측정기준 | `interest_count`, `login_type` |
| 주요 이벤트 | `onboarding_complete`, `view_event`, `search`, `click_original`, `add_scrap` |
| 데이터 보관 | 14개월 |
| 내부 트래픽 | 팀원 IP 정의 + 필터 활성화, 개발자 트래픽(`debug_mode`) 제외 |
| Google 신호·광고 개인화 | 끔 |

### 보고서 (탐색)

1. **흐름 퍼널**: `page_view`(timeline) → `select_event` 또는 `select_flow_group` → `view_event` → `select_evidence_article` → `view_article` → `click_original`
2. **복수 사건 탐색률**: 세그먼트 "timeline 페이지뷰가 있는 세션" 중 `view_event` 2회 이상 세션 비율
3. **근거 확인**: `view_event` 세션 중 `click_source_number` 또는 `select_evidence_article` 이 있는 비율 (`claim_section`·`label` 별)
4. **검색 품질**: `search` 대비 `search_no_results` 비율, 결과 없는 검색어 상위
5. **월 3개 기본값 검증**: `expand_more_events` 비율 (PRD 10장)

---

## 7. 구현 순서

| 순서 | 작업 | 담당 | 확인 |
| --- | --- | --- | --- |
| 1 | GA4 속성·웹 스트림 생성, GTM 컨테이너 생성 (운영·테스트) | 팀 | 측정 ID, 컨테이너 ID 확보 |
| 2 | `@next/third-parties` 설치, 레이아웃에 GTM, `lib/analytics.ts`(`track`), `RouteTracker` | 개발 | `GTM_ID` 없으면 스크립트 미삽입, 단위 테스트 |
| 3 | 4장 이벤트를 화면별로 연결 (4-1 → 4-9 순서) | 개발 | 이벤트별 파라미터 이름·값 형식 단위 테스트 |
| 4 | GTM 태그·트리거·변수 (5장) | 팀 | GTM 미리보기에서 이벤트·파라미터 확인 |
| 5 | GA4 맞춤 측정기준·주요 이벤트·내부 트래픽 (6장) | 팀 | DebugView 확인 |
| 6 | 개인정보처리방침에 이용 통계 수집 항목 추가 | 팀 | 문구 검토 |
| 7 | 운영 게시 후 48시간 데이터 점검 | 팀 | 아래 QA 표 |

### QA 체크리스트

- [ ] 첫 진입·화면 이동마다 `page_view` 가 **한 번씩만** 들어온다 (자동 페이지뷰와 중복 없음)
- [ ] 월별 흐름 → 사건 → 기사 → 원문까지 이벤트 순서가 DebugView 에 맞게 찍힌다
- [ ] `search_term` 이 50자로 잘리고, 보관함 검색·메모·폴더 이름은 어디에도 없다
- [ ] 이메일·이름 등 개인정보가 이벤트·URL 에 없다 (`page_location` 의 `?from=` 제거 확인)
- [ ] `GTM_ID` 가 없는 로컬·테스트 빌드에서는 GTM 요청이 나가지 않는다
- [ ] 광고 차단기로 GTM 이 막혀도 앱 동작에 문제가 없다

---

## 8. 정해야 할 것

- GA4·GTM 계정 소유자 (팀 공용 구글 계정 권장)
- 운영·테스트를 GA4 속성 2개로 나눌지, GTM 환경으로만 나눌지
- 사용자 테스트 기간의 데이터를 따로 볼 표시 (예: 테스트 참가자 링크에 `?utm_source=ut&utm_campaign=2026-12` 를 붙인다)
- 개인정보처리방침 문구와 게시 위치
