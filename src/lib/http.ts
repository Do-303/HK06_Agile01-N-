/** 내부 API 공통 응답 */
export function notFound(what: string) {
  return Response.json({ error: "not_found", message: `${what}을(를) 찾을 수 없어요.` }, { status: 404 });
}

export function badRequest(message: string) {
  return Response.json({ error: "bad_request", message }, { status: 400 });
}

/** YYYY-MM 형식만 받는다. 비어 있으면 null */
export function monthParam(value: string | null): string | null | undefined {
  if (!value) return null;
  return /^\d{4}-(0[1-9]|1[0-2])$/.test(value) ? value : undefined;
}

/** ?from= 으로 받은 되돌아갈 주소. 앱 안 경로만 허용한다 (외부 주소로 보내지 않음) */
export function safeReturnPath(value: string | string[] | undefined): string | null {
  const v = Array.isArray(value) ? value[0] : value;
  if (!v || !v.startsWith("/") || v.startsWith("//") || v.startsWith("/\\")) return null;
  return v.slice(0, 300);
}
