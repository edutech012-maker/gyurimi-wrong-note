"use client";

interface Props {
  size?: number;
}

export default function GyurimiIcon({ size = 90 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* 긴 머리카락 (뒤) */}
      <ellipse cx="60" cy="72" rx="28" ry="40" fill="#2C1810" />
      {/* 긴 머리 옆 (왼쪽) */}
      <ellipse cx="36" cy="65" rx="10" ry="32" fill="#2C1810" />
      {/* 긴 머리 옆 (오른쪽) */}
      <ellipse cx="84" cy="65" rx="10" ry="32" fill="#2C1810" />

      {/* 얼굴 */}
      <ellipse cx="60" cy="52" rx="24" ry="26" fill="#FFE0CC" stroke="#F5CBA7" strokeWidth="1.5" />

      {/* 앞머리 */}
      <ellipse cx="60" cy="32" rx="24" ry="14" fill="#2C1810" />
      {/* 앞머리 앞쪽 자연스러운 곡선 */}
      <path d="M38 34 Q45 22 60 26 Q75 22 82 34" fill="#2C1810" />
      {/* 앞머리 옆 삐져나온 부분 */}
      <ellipse cx="40" cy="37" rx="6" ry="9" fill="#2C1810" />
      <ellipse cx="80" cy="37" rx="6" ry="9" fill="#2C1810" />

      {/* 눈썹 */}
      <path d="M49 44 Q53 41 57 43" stroke="#2C1810" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M63 43 Q67 41 71 44" stroke="#2C1810" strokeWidth="1.8" strokeLinecap="round" fill="none" />

      {/* 눈 흰자 */}
      <ellipse cx="52" cy="50" rx="5" ry="6" fill="white" />
      <ellipse cx="68" cy="50" rx="5" ry="6" fill="white" />
      {/* 눈동자 */}
      <ellipse cx="52" cy="51" rx="3.5" ry="4.5" fill="#1A0A00" />
      <ellipse cx="68" cy="51" rx="3.5" ry="4.5" fill="#1A0A00" />
      {/* 눈 하이라이트 */}
      <circle cx="53.5" cy="49" r="1.5" fill="white" />
      <circle cx="69.5" cy="49" r="1.5" fill="white" />
      {/* 속눈썹 */}
      <path d="M47 46 L45 43" stroke="#2C1810" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M49 45 L48 42" stroke="#2C1810" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M63 45 L62 42" stroke="#2C1810" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M65 46 L67 43" stroke="#2C1810" strokeWidth="1.2" strokeLinecap="round" />

      {/* 볼터치 */}
      <ellipse cx="44" cy="57" rx="7" ry="5" fill="#FFB3BA" opacity="0.55" />
      <ellipse cx="76" cy="57" rx="7" ry="5" fill="#FFB3BA" opacity="0.55" />

      {/* 코 */}
      <ellipse cx="60" cy="58" rx="2.5" ry="1.5" fill="#F5CBA7" />

      {/* 입 */}
      <path d="M54 64 Q60 70 66 64" stroke="#F06292" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M56 64 Q60 67 64 64" fill="#FFB3BA" opacity="0.6" />

      {/* 별 장식 */}
      <path d="M100 18 L102 24 L108 24 L103 28 L105 34 L100 30 L95 34 L97 28 L92 24 L98 24 Z"
        fill="#FFD700" stroke="#FFA000" strokeWidth="0.8" opacity="0.9" />
      <path d="M16 25 L17.5 29 L22 29 L18.5 31.5 L20 36 L16 33 L12 36 L13.5 31.5 L10 29 L14.5 29 Z"
        fill="#FFD700" stroke="#FFA000" strokeWidth="0.8" opacity="0.7" />

      {/* 반짝이 */}
      <circle cx="25" cy="15" r="2" fill="#FFD700" opacity="0.8" />
      <circle cx="95" cy="35" r="1.5" fill="#FFD700" opacity="0.6" />
      <circle cx="108" cy="10" r="1.5" fill="#FFA000" opacity="0.5" />
    </svg>
  );
}
