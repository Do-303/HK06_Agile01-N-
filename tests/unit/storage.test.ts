import { test } from "node:test";
import assert from "node:assert/strict";

/** 읽기는 되지만 쓰기는 용량 초과로 실패하는 localStorage 흉내 */
class FlakyStorage {
  data = new Map<string, string>();
  failWrites = false;
  getItem(k: string) {
    return this.data.get(k) ?? null;
  }
  setItem(k: string, v: string) {
    if (this.failWrites) throw new DOMException("quota", "QuotaExceededError");
    this.data.set(k, v);
  }
  removeItem(k: string) {
    if (this.failWrites) throw new DOMException("quota", "QuotaExceededError");
    this.data.delete(k);
  }
}

const local = new FlakyStorage();
const session = new FlakyStorage();
const win = Object.assign(new EventTarget(), { localStorage: local, sessionStorage: session });
(globalThis as unknown as { window: unknown }).window = win;

const { readJSON, writeJSON, STORAGE_FAILED } = await import("../../src/store/storage.ts");
const asObj = (v: unknown) => (v && typeof v === "object" ? (v as { name: string }) : null);

test("쓰기가 실패해도 이 탭에서는 바꾼 값을 읽는다 (옛 값으로 되돌아가지 않음)", () => {
  writeJSON("local", "k", { name: "qa-folder" });
  assert.equal(readJSON("local", "k", asObj, null)?.name, "qa-folder");

  let warned = 0;
  win.addEventListener(STORAGE_FAILED, () => warned++);
  local.failWrites = true;
  writeJSON("local", "k", { name: "qa-renamed" });
  assert.equal(local.getItem("k"), JSON.stringify({ name: "qa-folder" })); // 브라우저에는 옛 값
  assert.equal(readJSON("local", "k", asObj, null)?.name, "qa-renamed"); // 화면은 새 값
  assert.equal(warned, 1); // 사용자에게 알릴 이벤트

  local.failWrites = false;
  writeJSON("local", "k", { name: "saved" });
  assert.equal(readJSON("local", "k", asObj, null)?.name, "saved");
  assert.equal(local.getItem("k"), JSON.stringify({ name: "saved" }));
});

test("깨진 값은 기본값으로 읽는다", () => {
  local.data.set("broken", "{not json");
  assert.equal(readJSON("local", "broken", asObj, null), null);
});
