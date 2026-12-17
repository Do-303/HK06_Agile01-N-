/**
 * 이 탭에서 앱 안 이동이 있었는지 기록한다 (메모리, 새로고침하면 초기화).
 * document.referrer 는 클라이언트 이동 때 바뀌지 않아 판단에 쓸 수 없다.
 */
let visited = 0;
let last = "";

export function markInAppNavigation(url: string) {
  if (url === last) return;
  last = url;
  visited += 1;
}

/** 이전 화면이 이 앱 안의 화면이면 true */
export function canGoBackInApp() {
  return visited > 1;
}
