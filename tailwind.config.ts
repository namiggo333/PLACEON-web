import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          // A안(올-브라운 & 크림 + 테라코타 오렌지)
          DEFAULT: "#E07A3F", // 테라코타 오렌지 포인트(배지·밑줄·아이콘)
          hot: "#C4622A",
          dark: "#5C3D2E", // 에스프레소 브라운(버튼·흰 배경 위 강조)
          deep: "#4A3024",
          light: "#F4ECE6",
          soft: "#EFE4D6",
          glow: "#F2A06A",
        },
        caramel: "#B87B56",
        terracotta: "#E07A3F",
        ink: {
          DEFAULT: "#2A1F1A",
          deep: "#241B16",
          soft: "#6E5A4F",
          // 캡션·메타 정보용(흰 배경 5.0:1)
          mute: "#806C60",
          // 글자에 쓰지 않는다. 아이콘·구분선·비활성 전용(2.9:1)
          faint: "#A6958A",
          line: "#EFE6DC",
        },
        blush: "#EFE4D6",
        cream: "#FBF7F2",
        peach: "#F3EBE1",
      },
      boxShadow: {
        card: "0 2px 10px rgba(42, 31, 26, 0.06)",
        pop: "0 16px 40px rgba(224, 122, 63, 0.24)",
        float: "0 10px 30px rgba(92, 61, 46, 0.14)",
        glowy: "0 0 0 6px rgba(224, 122, 63, 0.12)",
      },
      borderRadius: {
        xl2: "20px",
        xl3: "28px",
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "Apple SD Gothic Neo",
          "Noto Sans KR",
          "Malgun Gothic",
          "sans-serif",
        ],
        display: [
          "Jua",
          "Pretendard",
          "Apple SD Gothic Neo",
          "Malgun Gothic",
          "system-ui",
          "sans-serif",
        ],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pop-in": {
          "0%": { opacity: "0", transform: "scale(.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
      },
      animation: {
        "fade-up": "fade-up .35s ease-out both",
        "pop-in": "pop-in .2s ease-out both",
        floaty: "floaty 4.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
