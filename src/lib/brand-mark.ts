/**
 * 이곳저곳 B안 브랜드 심볼 — '연결된 두 공간 · 링크형'
 *
 * 원본 마크(2026-12-29 확정, `mark_B_twin_spaces.png`)를 픽셀 실측해 다시 그린 벡터 원본이다.
 * - 좌표계: 424×300 (비율 1.413:1). 두 개의 둥근 사각 프레임이 대각선으로 맞물리고,
 *   가운데 3칸 체크(오른쪽 위 사각형 · 중앙 포인트 · 왼쪽 아래 사각형)가 '연결'을 만든다.
 * - 색: 에스프레소 #5C3D2E · 캐러멜 #B87B56 · 테라코타 오렌지 #E07A3F (기존 브랜드 토큰 그대로).
 * - 어두운 배경용 라이트 팔레트: 크림 #FBF7F2 + 오렌지 #E8864A (프레젠테이션 보드의 '다크 아이콘' 기준).
 * - SVG 컴포넌트(`Logo.tsx`)와 초대 카드 캔버스(`InviteCard.tsx`)가 같은 경로 문자열을 공유한다.
 */
export const BRAND_MARK_VIEWBOX = { w: 424, h: 300 } as const;

export const BRAND_MARK_PALETTE = {
  /** 왼쪽·아래 프레임과 오른쪽 위 사각형 */
  frameDark: "#5C3D2E",
  /** 오른쪽·위 프레임과 왼쪽 아래 사각형 */
  frameLight: "#B87B56",
  /** 가운데 정사각 포인트 */
  point: "#E07A3F",
} as const;

export const BRAND_MARK_PALETTE_ON_DARK = {
  frameDark: "#FBF7F2",
  frameLight: "#E8864A",
  point: "#E8864A",
} as const;

export const BRAND_MARK_PATHS = {
  /** 왼쪽·아래 프레임(에스프레소) — 오른쪽 위 모서리가 캐러멜 코너를 감싸는 원호로 잘려 있다 */
  darkFrame:
    "M71 0H179.36A118 118 0 0 0 137.08 46H71A25 25 0 0 0 46 71V229A25 25 0 0 0 71 254H182A54 54 0 0 0 236 200V173H282V200A100 100 0 0 1 182 300H71A71 71 0 0 1 0 229V71A71 71 0 0 1 71 0Z",
  darkSquare: "M236 64H282V127H236Z",
  /** 오른쪽·위 프레임(캐러멜) — 왼쪽 아래 모서리가 에스프레소 코너를 감싸는 원호로 잘려 있다 */
  lightFrame:
    "M242 0H353A71 71 0 0 1 424 71V229A71 71 0 0 1 353 300H242.02A118 118 0 0 0 285.4 254H353A25 25 0 0 0 378 229V71A25 25 0 0 0 353 46H242A55 55 0 0 0 187 101V127H141V101A101 101 0 0 1 242 0Z",
  lightSquare: "M141 173H189V236H141Z",
  centerSquare: "M189 127H235V173H189Z",
} as const;
