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
