/** 가로 360 기준 좌표. 폭에 맞춰 늘어난다 */
const W = 360;
const STEP = 3;

/** 씨앗이 같으면 늘 같은 모양이라 서버와 브라우저의 그림이 어긋나지 않는다 */
function noise(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/** 위는 평평하고 아래가 찢긴 종이 조각. 완만한 물결 위에 잔 톱니를 얹는다 */
function tornPath(seed: number, base: number, wave: number) {
  const rand = noise(seed * 7919 + 13);
  const phase = rand() * 6;
  let d = `M0 0H${W}`;
  for (let x = W; x >= 0; x -= STEP) {
    const y = base + Math.sin(x / 31 + phase) * wave * 0.6 + Math.sin(x / 13 + phase * 2) * wave * 0.4 + (rand() - 0.5) * 3;
    d += `L${x} ${y.toFixed(1)}`;
  }
  return `${d}Z`;
}

/**
 * 찢긴 종이 경계 (18 기사 상세): 윗장(color)이 찢겨 아랫장 위에 그림자를 드리운다.
 * 아랫장 맨 위에 놓는다 (부모는 relative). double 이면 찢긴 속지가 한 겹 더 보인다. flip 은 아래에서 위로 덮는 종이.
 */
export function TornEdge({ color, seed, double = false, flip = false }: { color: string; seed: number; double?: boolean; flip?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${W} 24`}
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 block h-6 w-full overflow-hidden ${flip ? "bottom-full -mb-px rotate-180" : "-top-px"}`}
    >
      {double && <path d={tornPath(seed + 1, 13, 2.6)} fill="#fbfbfa" className="drop-shadow-[0_1.5px_1.5px_#38362e40]" />}
      <path d={tornPath(seed, double ? 6 : 5, 2.4)} fill={color} className="drop-shadow-[0_1px_1px_#38362e47]" />
    </svg>
  );
}
