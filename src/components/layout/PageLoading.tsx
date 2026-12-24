"use client";

import { useEffect, useId, useRef } from "react";

/**
 * 화면을 옮길 때·내용을 불러올 때 화면을 꽉 채우는 로딩.
 * 땅속 한가운데 가로 굴: 두더지가 화면 오른쪽 밖에서 들어와 왼쪽으로 파 나간다. 지나간 자리만 굴이 드러난다 (mask).
 * 한 바퀴 LOOP_MS. 왼쪽 밖으로 나가면 다시 오른쪽에서 시작한다.
 * 그림 좌표는 393×852 모바일 화면 기준(viewBox 390×844)이고, 화면이 달라도 가운데를 맞춰 꽉 채운다(slice).
 * 0.15초 안에 끝나는 로딩은 깜박이지 않게 아예 보이지 않는다 (globals.css .burrow 의 나타나기 지연).
 * 움직임 줄이기 설정이면 두더지가 굴 중간에 멈춰 있다.
 */

/** 굴 중심선: 오른쪽 밖 → 왼쪽 밖, 살짝 물결친다 */
const TUNNEL = "M470 426C390 418 320 434 240 426S90 418 -80 428";

/** 땅 지층: 아래로 갈수록 겹쳐 어두워진다 */
const STRATA = [
  "M-10 40Q30 35 70 27Q120 14 171 21Q218 33 265 24Q313 68 362 21Q408 12 454 31V960H-10Z",
  "M-10 135Q22 131 55 140Q87 110 119 128Q166 108 214 140Q262 165 310 120Q347 145 384 153Q432 141 481 116V960H-10Z",
  "M-10 230Q38 203 87 233Q124 235 161 210Q195 226 229 226Q263 207 298 242Q346 235 394 227Q445 206 497 219V960H-10Z",
  "M-10 325Q38 335 87 339Q123 301 159 326Q206 331 254 307Q285 308 317 342Q362 329 408 346V960H-10Z",
  "M-10 515Q30 503 71 521Q120 492 169 497Q215 495 261 519Q315 494 369 514Q414 487 460 519V960H-10Z",
  "M-10 610Q41 628 92 592Q139 630 187 624Q227 624 267 609Q308 611 349 626Q397 584 446 617V960H-10Z",
  "M-10 705Q22 705 55 700Q107 679 159 725Q190 694 222 727Q272 718 323 719Q367 720 411 701V960H-10Z",
  "M-10 800Q32 792 74 820Q104 792 135 807Q170 777 205 817Q250 783 296 781Q350 778 405 796V960H-10Z",
];

/** 굴 위아래 빈 곳에 놓은 돌 [x, y, 크기] */
const ROCKS: [number, number, number][] = [
  [56, 78, 0.9],
  [330, 140, 1.3],
  [282, 168, 0.6],
  [60, 640, 1.3],
  [322, 620, 0.6],
];

/** 위에서 내려온 나무뿌리 */
const ROOTS = [
  "M300 -10C302 30 290 58 270 86M296 30C312 44 324 48 340 44M284 64C270 72 258 74 244 70",
  "M86 166C84 186 78 198 68 210M84 184C92 192 96 200 98 210M74 202C64 206 58 212 54 220",
  "M290 690C288 710 280 724 268 736M288 708C298 716 304 724 306 734",
];

/** 굴 바닥에 남은 흙 부스러기 [x, 크기] (굴이 드러날 때 같이 보인다) */
const CRUMBS: [number, number][] = [
  [8, 1.4],
  [30, 0.9],
  [62, 1.1],
  [96, 0.7],
  [128, 1.2],
  [170, 0.8],
  [206, 1],
  [248, 0.7],
  [284, 1.1],
  [330, 0.8],
  [368, 1.2],
];

const LOOP_MS = 5600;
const DIG_MS = 5200; // 나머지 0.4초는 두더지가 화면 왼쪽 밖에 있는 시간
const REDUCED_AT = 0.5;

export function PageLoading({ label = "소식을 파내는 중이에요" }: { label?: string }) {
  const maskId = `burrow-${useId().replace(/:/g, "")}`;
  const pathRef = useRef<SVGPathElement>(null);
  const revealRef = useRef<SVGPathElement>(null);
  const moleRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const reveal = revealRef.current;
    const mole = moleRef.current;
    if (!path || !reveal || !mole) return;
    const total = path.getTotalLength();

    function place(p: number, now: number) {
      const pt = path!.getPointAtLength(p * total);
      // 두더지 그림(peek)은 원래 왼쪽을 본다. 땅을 파며 몸을 살짝 들썩인다
      const wobble = now ? Math.sin(now / 70) * 3 : 0;
      const bob = now ? Math.abs(Math.sin(now / 70)) * -2 : 0;
      mole!.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${(pt.y + 4 + bob).toFixed(1)}) rotate(${wobble.toFixed(1)})`);
      reveal!.style.strokeDashoffset = String(1 - Math.min(1, p + 0.01));
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      place(REDUCED_AT, 0);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) % LOOP_MS;
      place(Math.min(1, t / DIG_MS), now);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div role="status" className="burrow fixed inset-y-0 left-1/2 z-[90] w-full max-w-[393px] -translate-x-1/2 overflow-hidden">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="-50" y="-150" width="490" height="1150">
            <path ref={revealRef} d={TUNNEL} pathLength={1} className="burrow-reveal" />
          </mask>
        </defs>

        <rect x="-50" y="-150" width="490" height="1150" fill="#6f3b22" />
        {STRATA.map((d) => (
          <path key={d} d={d} className="burrow-stratum" />
        ))}
        {ROOTS.map((d) => (
          <path key={d} d={d} className="burrow-root" />
        ))}
        {ROCKS.map(([x, y, s]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
            <polygon points="-18,4 -10,-11 8,-13 19,-2 13,10 -6,12" fill="#6b4a3c" />
            <polygon points="-10,-11 8,-13 19,-2 2,-1" fill="#8a665a" />
            <polygon points="-18,4 -10,-11 2,-1 -6,12" fill="#7a5749" />
          </g>
        ))}

        {/* 판 자리만 드러나는 굴: 그림자 → 밝은 테두리 → 굴 안 → 바닥 흙 */}
        <g mask={`url(#${maskId})`}>
          <path d={TUNNEL} className="burrow-tunnel" stroke="#3a190b" strokeOpacity={0.35} strokeWidth={164} />
          <path d={TUNNEL} className="burrow-tunnel" stroke="#c97a45" strokeWidth={146} />
          <path d={TUNNEL} className="burrow-tunnel" stroke="#a5582f" strokeWidth={138} />
          <path d={TUNNEL} className="burrow-tunnel" stroke="#3f1c0e" strokeWidth={126} />
          <path d={TUNNEL} className="burrow-tunnel" stroke="#5a2a14" strokeWidth={20} transform="translate(0 50)" />
          {CRUMBS.map(([x, k]) => (
            <g key={x} transform={`translate(${x} 478) scale(${k})`}>
              <polygon points="-8,4 -4,-4 3,-5 8,3" fill="#d49a55" />
              <polygon points="-4,-4 3,-5 0,1" fill="#e8b46c" />
            </g>
          ))}
        </g>
        <path ref={pathRef} d={TUNNEL} fill="none" stroke="none" />

        <g ref={moleRef} transform="translate(470 434)">
          {/* 흙 부스러기: 코 앞(왼쪽)에서 파낸 흙이 튄다 */}
          <rect className="burrow-dirt" x="-62" y="6" width="8" height="7" />
          <rect className="burrow-dirt" x="-62" y="-6" width="7" height="6" />
          <rect className="burrow-dirt" x="-62" y="18" width="5" height="5" />
          <image href="/mole/peek.webp" x="-49" y="-64" width="97" height="120" />
        </g>
      </svg>
      <p className="absolute inset-x-0 top-[calc(50%+104px)] mx-auto w-fit rounded-full bg-[#2a1208]/70 px-4 py-2 t-body-sm text-[#f6e3cf]">
        {label}
      </p>
    </div>
  );
}
