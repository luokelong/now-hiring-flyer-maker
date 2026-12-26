import React from 'react';
import type {
  HostTier,
  LayoutMode,
  PaperConfig,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Low-ink black & white line art for everyday printers',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#94A3B8]'],
  },
  {
    id: 'teal-coral',
    name: 'Teal & Coral Pop',
    description: 'Vibrant teal mat, coral headline & golden sparkles',
    isPro: true,
    swatchClasses: ['bg-[#00898D]', 'bg-[#FF6B42]', 'bg-[#FBBF49]'],
  },
  {
    id: 'sunny-mustard',
    name: 'Sunny Mustard',
    description: 'Warm marigold frame, ivory card & terracotta ink',
    isPro: true,
    swatchClasses: ['bg-[#E5A93B]', 'bg-[#C84B31]', 'bg-[#5B8A72]'],
  },
  {
    id: 'midnight-navy',
    name: 'Midnight Navy',
    description: 'Deep studio navy, warm gold rule & classic serif details',
    isPro: true,
    swatchClasses: ['bg-[#183153]', 'bg-[#D49A3A]', 'bg-[#F8FAFC]'],
  },
];

interface FlyerVectorPalette {
  isInkSaver: boolean;
  pageFill: string;
  outerFrameFill: string;
  outerFrameStroke: string | null;
  outerFrameStrokeWidth: number;
  cardFill: string;
  cardBorderStroke: string;
  cardBorderWidth: number;
  ribbonFill: string;
  ribbonStroke: string | null;
  ribbonTextFill: string;
  headlineFill: string;
  taglineFill: string;
  accentLabelFill: string;
  accentRuleStroke: string;
  bodyTextFill: string;
  mutedTextFill: string;
  ctaLabelFill: string;
  contactFill: string;
  sparkleFill: string;
  sparkleStroke: string | null;
  sparkleStrokeWidth: number;
  cutLineStroke: string;
  // Megaphone illustration colors
  megaOutline: string;
  megaBurstFill: string;
  megaConeFill: string;
  megaRimFill: string;
  megaInnerFill: string;
  megaRearFill: string;
  megaHandFill: string;
  megaNailFill: string;
  // PDF-safe font stacks
  displayFont: string;
  bodyFont: string;
  detailFont: string;
}

const THEME_PALETTES: Record<ThemeId, FlyerVectorPalette> = {
  'ink-saver': {
    isInkSaver: true,
    pageFill: '#FFFFFF',
    outerFrameFill: '#FFFFFF',
    outerFrameStroke: '#111111',
    outerFrameStrokeWidth: 1.5,
    cardFill: '#FFFFFF',
    cardBorderStroke: '#111111',
    cardBorderWidth: 2,
    ribbonFill: '#111111',
    ribbonStroke: null,
    ribbonTextFill: '#FFFFFF',
    headlineFill: '#111111',
    taglineFill: '#333333',
    accentLabelFill: '#111111',
    accentRuleStroke: '#111111',
    bodyTextFill: '#111111',
    mutedTextFill: '#555555',
    ctaLabelFill: '#111111',
    contactFill: '#222222',
    sparkleFill: '#FFFFFF',
    sparkleStroke: '#111111',
    sparkleStrokeWidth: 1.75,
    cutLineStroke: '#666666',
    megaOutline: '#111111',
    megaBurstFill: '#F1F5F9',
    megaConeFill: '#FFFFFF',
    megaRimFill: '#E2E8F0',
    megaInnerFill: '#FFFFFF',
    megaRearFill: '#1E293B',
    megaHandFill: '#FFFFFF',
    megaNailFill: '#111111',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    detailFont: '"Helvetica", Arial, sans-serif',
  },
  'teal-coral': {
    isInkSaver: false,
    pageFill: '#FFFFFF',
    outerFrameFill: '#00898D',
    outerFrameStroke: null,
    outerFrameStrokeWidth: 0,
    cardFill: '#FFFFFF',
    cardBorderStroke: '#FF6B42',
    cardBorderWidth: 3.4,
    ribbonFill: '#FF6B42',
    ribbonStroke: null,
    ribbonTextFill: '#FFFFFF',
    headlineFill: '#FF6B42',
    taglineFill: '#F2643D',
    accentLabelFill: '#007A7E',
    accentRuleStroke: '#FBBF49',
    bodyTextFill: '#18363A',
    mutedTextFill: '#4A6B70',
    ctaLabelFill: '#FF6B42',
    contactFill: '#D9532F',
    sparkleFill: '#FBBF49',
    sparkleStroke: null,
    sparkleStrokeWidth: 0,
    cutLineStroke: '#475569',
    megaOutline: '#0D4B54',
    megaBurstFill: '#00898D',
    megaConeFill: '#FBBF49',
    megaRimFill: '#F48FB1',
    megaInnerFill: '#F9A8B8',
    megaRearFill: '#FF6B42',
    megaHandFill: '#FCD06B',
    megaNailFill: '#E54835',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    detailFont: '"Helvetica", Arial, sans-serif',
  },
  'sunny-mustard': {
    isInkSaver: false,
    pageFill: '#FFFFFF',
    outerFrameFill: '#E5A93B',
    outerFrameStroke: null,
    outerFrameStrokeWidth: 0,
    cardFill: '#FFFDF8',
    cardBorderStroke: '#C84B31',
    cardBorderWidth: 3.4,
    ribbonFill: '#C84B31',
    ribbonStroke: null,
    ribbonTextFill: '#FFFDF8',
    headlineFill: '#C84B31',
    taglineFill: '#9A3B26',
    accentLabelFill: '#3F6A56',
    accentRuleStroke: '#E5A93B',
    bodyTextFill: '#2E2019',
    mutedTextFill: '#6B5344',
    ctaLabelFill: '#C84B31',
    contactFill: '#5C3124',
    sparkleFill: '#5B8A72',
    sparkleStroke: null,
    sparkleStrokeWidth: 0,
    cutLineStroke: '#6B5344',
    megaOutline: '#3A2318',
    megaBurstFill: '#5B8A72',
    megaConeFill: '#F4C152',
    megaRimFill: '#F29B7E',
    megaInnerFill: '#F7B79F',
    megaRearFill: '#C84B31',
    megaHandFill: '#F7C97E',
    megaNailFill: '#C84B31',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    detailFont: '"Helvetica", Arial, sans-serif',
  },
  'midnight-navy': {
    isInkSaver: false,
    pageFill: '#FFFFFF',
    outerFrameFill: '#183153',
    outerFrameStroke: null,
    outerFrameStrokeWidth: 0,
    cardFill: '#FFFFFF',
    cardBorderStroke: '#D49A3A',
    cardBorderWidth: 3.4,
    ribbonFill: '#D49A3A',
    ribbonStroke: null,
    ribbonTextFill: '#FFFFFF',
    headlineFill: '#183153',
    taglineFill: '#334E73',
    accentLabelFill: '#A87420',
    accentRuleStroke: '#D49A3A',
    bodyTextFill: '#183153',
    mutedTextFill: '#4C617D',
    ctaLabelFill: '#183153',
    contactFill: '#334E73',
    sparkleFill: '#E5B254',
    sparkleStroke: null,
    sparkleStrokeWidth: 0,
    cutLineStroke: '#475569',
    megaOutline: '#10233D',
    megaBurstFill: '#2B5184',
    megaConeFill: '#E5B254',
    megaRimFill: '#CBD5E1',
    megaInnerFill: '#E2E8F0',
    megaRearFill: '#183153',
    megaHandFill: '#F3D299',
    megaNailFill: '#C85A4B',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Times", Georgia, serif',
    detailFont: '"Times", Georgia, serif',
  },
};

export interface FlyerCanvasProps {
  companyName: string;
  headlineTop: string;
  headlineBottom: string;
  tagline: string;
  showDetails: boolean;
  rolesHeading: string;
  openRoles: string;
  perksLine: string;
  ctaLabel: string;
  contactPrimary: string;
  contactSecondary: string;
  layoutMode: LayoutMode;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

function fitFontSize(
  text: string,
  maxWidth: number,
  maxSize: number,
  minSize: number,
  avgCharWidthRatio = 0.62
): number {
  const len = Math.max(1, text.trim().length);
  const estimated = maxWidth / (len * avgCharWidthRatio);
  return Math.max(minSize, Math.min(maxSize, estimated));
}

function parseRoles(raw: string, maxItems: number): string[] {
  return raw
    .split(/[,;\n•·|]+/)
    .map((item) => item.trim())
    .filter((item) => item.length > 0)
    .slice(0, maxItems);
}

function wrapTextLines(text: string, maxCharsPerLine: number, maxLines: number): string[] {
  const cleaned = text.trim();
  if (!cleaned) {
    return [];
  }
  const words = cleaned.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine || !current) {
      current = candidate;
    } else {
      lines.push(current);
      if (lines.length === maxLines - 1) {
        current = word;
      } else {
        current = word;
      }
      if (lines.length >= maxLines) {
        break;
      }
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  if (lines.length === maxLines) {
    const lastIdx = maxLines - 1;
    if (lines[lastIdx].length > maxCharsPerLine + 2) {
      lines[lastIdx] = `${lines[lastIdx].slice(0, maxCharsPerLine - 1).trimEnd()}…`;
    }
  }

  return lines;
}

function Sparkle({
  cx,
  cy,
  rx,
  ry,
  fill,
  stroke,
  strokeWidth,
}: {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  fill: string;
  stroke: string | null;
  strokeWidth: number;
}) {
  const d = [
    `M ${cx} ${cy - ry}`,
    `Q ${cx + rx * 0.27} ${cy - ry * 0.27} ${cx + rx} ${cy}`,
    `Q ${cx + rx * 0.27} ${cy + ry * 0.27} ${cx} ${cy + ry}`,
    `Q ${cx - rx * 0.27} ${cy + ry * 0.27} ${cx - rx} ${cy}`,
    `Q ${cx - rx * 0.27} ${cy - ry * 0.27} ${cx} ${cy - ry}`,
    'Z',
  ].join(' ');

  return (
    <path
      d={d}
      fill={fill}
      stroke={stroke ?? 'none'}
      strokeWidth={stroke ? strokeWidth : 0}
      strokeLinejoin="round"
    />
  );
}

/**
 * Pure vector hand-held megaphone with radiating sound burst in a 220x210 local space.
 * Uses strictly flat fills and clean strokes (100% svg2pdf.js safe).
 */
function MegaphoneIllustration({
  x,
  y,
  scale,
  palette,
}: {
  x: number;
  y: number;
  scale: number;
  palette: FlyerVectorPalette;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Radiating sound burst behind megaphone mouth */}
      <path
        d="M 88 26 L 80 48 L 62 31 L 61 59 L 36 53 L 48 80 L 21 89 L 44 109 L 15 129 L 47 136 L 34 159 L 60 153 L 82 146 L 106 42 Z"
        fill={palette.megaBurstFill}
        stroke={palette.megaOutline}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Crisp extra acoustic lines for Ink Saver legibility */}
      {palette.isInkSaver ? (
        <g stroke={palette.megaOutline} strokeWidth={1.8} strokeLinecap="round">
          <line x1={38} y1={72} x2={52} y2={78} />
          <line x1={27} y1={104} x2={44} y2={106} />
          <line x1={32} y1={134} x2={48} y2={129} />
        </g>
      ) : null}

      {/* Rear speaker cap & acoustic dome */}
      <path
        d="M 157 110 C 175 117 189 131 186 147 C 183 161 169 167 150 162 L 136 146 Z"
        fill={palette.megaRearFill}
        stroke={palette.megaOutline}
        strokeWidth={2.3}
        strokeLinejoin="round"
      />

      {/* Trigger grip handle */}
      <path
        d="M 142 150 L 122 184 C 118 190 109 191 103 187 C 98 183 97 175 101 169 L 122 138 Z"
        fill={palette.megaRearFill}
        stroke={palette.megaOutline}
        strokeWidth={2.3}
        strokeLinejoin="round"
      />

      {/* Main tapered cone body */}
      <path
        d="M 103 40 L 166 114 C 169 124 162 141 146 151 L 60 154 Z"
        fill={palette.megaConeFill}
        stroke={palette.megaOutline}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />

      {/* Rear collar band */}
      <path
        d="M 146 105 C 156 115 157 132 148 147 L 135 149 C 145 135 144 117 134 103 Z"
        fill={palette.megaRearFill}
        stroke={palette.megaOutline}
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {/* Acoustic vent marks on rear dome */}
      <g stroke={palette.megaOutline} strokeWidth={1.6} strokeLinecap="round">
        <line x1={165} y1={131} x2={176} y2={136} />
        <line x1={164} y1={141} x2={175} y2={145} />
        <line x1={159} y1={150} x2={170} y2={153} />
      </g>

      {/* Outer mouth rim ellipse */}
      <ellipse
        cx={80}
        cy={97}
        rx={20}
        ry={61}
        transform="rotate(27 80 97)"
        fill={palette.megaRimFill}
        stroke={palette.megaOutline}
        strokeWidth={2.4}
      />

      {/* Inner acoustic mouth chamber */}
      <ellipse
        cx={82}
        cy={97}
        rx={12.5}
        ry={45}
        transform="rotate(27 82 97)"
        fill={palette.megaInnerFill}
        stroke={palette.megaOutline}
        strokeWidth={1.9}
      />

      {/* Inner speaker diffuser dome */}
      <path
        d="M 74 96 C 78 82 88 76 96 81 C 102 86 99 102 92 110 C 85 117 72 110 74 96 Z"
        fill={palette.megaConeFill}
        stroke={palette.megaOutline}
        strokeWidth={1.9}
        strokeLinejoin="round"
      />

      {/* Stylized vector hand gripping the handle */}
      <g>
        {/* Palm & wrist */}
        <path
          d="M 128 164 L 146 177 L 154 196 L 136 205 L 116 189 C 109 183 111 171 120 165 Z"
          fill={palette.megaHandFill}
          stroke={palette.megaOutline}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />

        {/* Upright thumb resting against handle side */}
        <path
          d="M 134 166 C 138 156 142 148 139 143 C 136 139 131 142 128 148 L 122 162 Z"
          fill={palette.megaHandFill}
          stroke={palette.megaOutline}
          strokeWidth={2.1}
          strokeLinejoin="round"
        />

        {/* 4 wrapped fingers gripping the front of the handle */}
        <path
          d="M 116 146 C 110 144 103 148 103 154 C 103 159 108 162 114 162 L 125 162 C 129 158 127 148 116 146 Z"
          fill={palette.megaHandFill}
          stroke={palette.megaOutline}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <path
          d="M 111 157 C 104 156 98 160 98 166 C 98 171 104 173 111 173 L 123 172 C 127 167 124 159 111 157 Z"
          fill={palette.megaHandFill}
          stroke={palette.megaOutline}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <path
          d="M 107 169 C 101 169 96 173 97 178 C 98 183 104 185 110 184 L 121 182 C 125 178 121 170 107 169 Z"
          fill={palette.megaHandFill}
          stroke={palette.megaOutline}
          strokeWidth={2}
          strokeLinejoin="round"
        />

        {/* Playful fingertip nail accents */}
        <ellipse
          cx={106}
          cy={153}
          rx={2.6}
          ry={3.8}
          transform="rotate(-24 106 153)"
          fill={palette.megaNailFill}
        />
        <ellipse
          cx={101.5}
          cy={165}
          rx={2.6}
          ry={3.8}
          transform="rotate(-24 101.5 165)"
          fill={palette.megaNailFill}
        />
        <ellipse
          cx={100.5}
          cy={177}
          rx={2.4}
          ry={3.5}
          transform="rotate(-24 100.5 177)"
          fill={palette.megaNailFill}
        />
      </g>
    </g>
  );
}

/**
 * Minimal pure-vector scissor glyph for the 2-Up horizontal cut guide.
 */
function ScissorIcon({
  x,
  y,
  stroke,
}: {
  x: number;
  y: number;
  stroke: string;
}) {
  return (
    <g transform={`translate(${x}, ${y})`} stroke={stroke} strokeWidth={1.1} fill="none">
      <circle cx={3.5} cy={-3.5} r={2.3} />
      <circle cx={3.5} cy={3.5} r={2.3} />
      <line x1={5.5} y1={-2.2} x2={13.5} y2={2.8} strokeLinecap="round" />
      <line x1={5.5} y1={2.2} x2={13.5} y2={-2.8} strokeLinecap="round" />
    </g>
  );
}

interface FlyerContentData {
  companyName: string;
  headlineTop: string;
  headlineBottom: string;
  tagline: string;
  showDetails: boolean;
  rolesHeading: string;
  roles: string[];
  perksLine: string;
  ctaLabel: string;
  contactPrimary: string;
  contactSecondary: string;
}

function FullPageFlyer({
  x,
  y,
  w,
  h,
  data,
  palette,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  data: FlyerContentData;
  palette: FlyerVectorPalette;
}) {
  const matX = w * 0.088;
  const matY = h * 0.068;
  const cardX = x + matX;
  const cardY = y + matY;
  const cardW = w - matX * 2;
  const cardH = h - matY * 2;

  const hasCompany = data.companyName.length > 0;
  const hasDetails =
    data.showDetails && (data.roles.length > 0 || data.perksLine.length > 0);
  const hasSecondaryContact = data.contactSecondary.length > 0;

  // Ribbon dimensions
  const ribbonText = data.companyName.toUpperCase();
  const ribbonFontSize = fitFontSize(ribbonText, cardW * 0.54, 15.5, 10, 0.62);
  const ribbonW = Math.min(
    cardW * 0.68,
    Math.max(150, ribbonText.length * ribbonFontSize * 0.68 + 38)
  );
  const ribbonH = 34;
  const ribbonCx = cardX + cardW * 0.39;
  const ribbonCy = cardY + cardH * 0.048;

  // Giant tilted display headline
  const topLine = (data.headlineTop || 'NOW').toUpperCase();
  const bottomLine = (data.headlineBottom || 'HIRING').toUpperCase();
  const topFontSize = fitFontSize(topLine, cardW * 0.72, 102, 42, 0.7);
  const bottomFontSize = fitFontSize(bottomLine, cardW * 0.8, 96, 38, 0.68);
  const taglineFontSize = fitFontSize(
    data.tagline || 'We want your talent!',
    cardW * 0.74,
    24.5,
    13,
    0.52
  );

  // Subtle vertical shift when middle details are hidden for classic poster balance
  const headlineAnchorX = cardX + cardW * 0.5;
  const headlineAnchorY = hasDetails
    ? cardY + cardH * 0.31
    : cardY + cardH * 0.36;

  // Open roles & perks coordinates (left-aligned clear of megaphone)
  const detailsLeftX = cardX + 32;
  const detailsTopY = cardY + cardH * 0.595;
  const perksLines = wrapTextLines(data.perksLine, 36, 2);

  // Bottom-left contact block
  const contactLeftX = cardX + 32;
  const contactBaseY = hasSecondaryContact
    ? cardY + cardH - 58
    : cardY + cardH - 44;
  const ctaFontSize = fitFontSize(data.ctaLabel, cardW * 0.52, 15.5, 10.5, 0.62);
  const primaryContactSize = fitFontSize(
    data.contactPrimary,
    cardW * 0.52,
    13.5,
    9.5,
    0.55
  );
  const secondaryContactSize = fitFontSize(
    data.contactSecondary,
    cardW * 0.52,
    10.5,
    8.5,
    0.54
  );

  // Megaphone placement overlapping the lower-right corner of the white card
  const megaScale = Math.min(w / 540, h / 720) * 1.04;
  const megaX = cardX + cardW - 188 * megaScale;
  const megaY = cardY + cardH - 184 * megaScale;

  return (
    <g>
      {/* Outer mat frame */}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={palette.outerFrameFill}
        stroke={palette.outerFrameStroke ?? 'none'}
        strokeWidth={palette.outerFrameStrokeWidth}
      />

      {/* Inner white poster card */}
      <rect
        x={cardX}
        y={cardY}
        width={cardW}
        height={cardH}
        fill={palette.cardFill}
        stroke={palette.cardBorderStroke}
        strokeWidth={palette.cardBorderWidth}
      />

      {/* Top-left tilted company banner ribbon */}
      {hasCompany ? (
        <g transform={`rotate(-10.5 ${ribbonCx} ${ribbonCy})`}>
          <rect
            x={ribbonCx - ribbonW / 2}
            y={ribbonCy - ribbonH / 2}
            width={ribbonW}
            height={ribbonH}
            fill={palette.ribbonFill}
            stroke={palette.ribbonStroke ?? 'none'}
            strokeWidth={palette.ribbonStroke ? 1.5 : 0}
          />
          <text
            x={ribbonCx}
            y={ribbonCy + ribbonFontSize * 0.34}
            fill={palette.ribbonTextFill}
            fontFamily={palette.displayFont}
            fontSize={ribbonFontSize}
            fontWeight={700}
            fontStyle="italic"
            letterSpacing={1.1}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {ribbonText}
          </text>
        </g>
      ) : null}

      {/* Playful 4-point sparkles echoing the reference composition */}
      <Sparkle
        cx={cardX + cardW * 0.16}
        cy={cardY - matY * 0.48}
        rx={15}
        ry={16}
        fill={palette.sparkleFill}
        stroke={palette.sparkleStroke}
        strokeWidth={palette.sparkleStrokeWidth}
      />
      <Sparkle
        cx={cardX}
        cy={cardY + cardH * 0.095}
        rx={24}
        ry={27}
        fill={palette.sparkleFill}
        stroke={palette.sparkleStroke}
        strokeWidth={palette.sparkleStrokeWidth}
      />
      <Sparkle
        cx={cardX + 2}
        cy={cardY + cardH * 0.285}
        rx={15}
        ry={17}
        fill={palette.sparkleFill}
        stroke={palette.sparkleStroke}
        strokeWidth={palette.sparkleStrokeWidth}
      />
      <Sparkle
        cx={cardX + cardW * 0.43}
        cy={cardY}
        rx={12}
        ry={14}
        fill={palette.sparkleFill}
        stroke={palette.sparkleStroke}
        strokeWidth={palette.sparkleStrokeWidth}
      />
      <Sparkle
        cx={cardX + cardW * 0.89}
        cy={cardY}
        rx={18}
        ry={20}
        fill={palette.sparkleFill}
        stroke={palette.sparkleStroke}
        strokeWidth={palette.sparkleStrokeWidth}
      />
      <Sparkle
        cx={cardX + cardW}
        cy={cardY + cardH * 0.14}
        rx={21}
        ry={24}
        fill={palette.sparkleFill}
        stroke={palette.sparkleStroke}
        strokeWidth={palette.sparkleStrokeWidth}
      />
      <Sparkle
        cx={cardX + cardW * 0.85}
        cy={headlineAnchorY - 38}
        rx={12}
        ry={14}
        fill={palette.sparkleFill}
        stroke={palette.sparkleStroke}
        strokeWidth={palette.sparkleStrokeWidth}
      />

      {/* Giant tilted 2-line display headline + tagline */}
      <g transform={`rotate(-10 ${headlineAnchorX} ${headlineAnchorY})`}>
        <text
          x={headlineAnchorX}
          y={headlineAnchorY - 22}
          fill={palette.headlineFill}
          stroke={palette.headlineFill}
          strokeWidth={Math.max(1.8, topFontSize * 0.032)}
          strokeLinejoin="round"
          fontFamily={palette.displayFont}
          fontSize={topFontSize}
          fontWeight={700}
          letterSpacing={1.5}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {topLine}
        </text>
        <text
          x={headlineAnchorX}
          y={headlineAnchorY + bottomFontSize * 0.94}
          fill={palette.headlineFill}
          stroke={palette.headlineFill}
          strokeWidth={Math.max(1.6, bottomFontSize * 0.03)}
          strokeLinejoin="round"
          fontFamily={palette.displayFont}
          fontSize={bottomFontSize}
          fontWeight={700}
          letterSpacing={1}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {bottomLine}
        </text>
        {data.tagline ? (
          <text
            x={headlineAnchorX}
            y={headlineAnchorY + bottomFontSize * 0.94 + 38}
            fill={palette.taglineFill}
            fontFamily={palette.bodyFont}
            fontSize={taglineFontSize}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {data.tagline}
          </text>
        ) : null}
      </g>

      {/* Optional Open Roles & Perks band (unboxed, clean typographic hierarchy) */}
      {hasDetails ? (
        <g>
          {data.rolesHeading ? (
            <>
              <text
                x={detailsLeftX}
                y={detailsTopY}
                fill={palette.accentLabelFill}
                fontFamily={palette.displayFont}
                fontSize={9.5}
                fontWeight={700}
                letterSpacing={1.6}
                dominantBaseline="alphabetic"
              >
                {data.rolesHeading.toUpperCase()}
              </text>
              <line
                x1={detailsLeftX}
                y1={detailsTopY + 6}
                x2={detailsLeftX + 36}
                y2={detailsTopY + 6}
                stroke={palette.accentRuleStroke}
                strokeWidth={2}
                strokeLinecap="round"
              />
            </>
          ) : null}

          {data.roles.map((role, idx) => {
            const roleY = detailsTopY + (data.rolesHeading ? 25 : 8) + idx * 19;
            const roleFontSize = fitFontSize(role, cardW * 0.48, 12.5, 9.5, 0.56);
            return (
              <g key={`${role}-${idx}`}>
                <circle
                  cx={detailsLeftX + 3.5}
                  cy={roleY - 4}
                  r={2.5}
                  fill={palette.headlineFill}
                />
                <text
                  x={detailsLeftX + 13}
                  y={roleY}
                  fill={palette.bodyTextFill}
                  fontFamily={palette.detailFont}
                  fontSize={roleFontSize}
                  fontWeight={700}
                  dominantBaseline="alphabetic"
                >
                  {role}
                </text>
              </g>
            );
          })}

          {perksLines.length > 0 ? (
            <g>
              {perksLines.map((line, idx) => {
                const perksStartY =
                  detailsTopY +
                  (data.rolesHeading ? 25 : 8) +
                  data.roles.length * 19 +
                  (data.roles.length > 0 ? 7 : 0);
                return (
                  <text
                    key={`perk-${idx}`}
                    x={detailsLeftX}
                    y={perksStartY + idx * 14}
                    fill={palette.mutedTextFill}
                    fontFamily={palette.bodyFont}
                    fontSize={10.5}
                    fontWeight={400}
                    dominantBaseline="alphabetic"
                  >
                    {line}
                  </text>
                );
              })}
            </g>
          ) : null}
        </g>
      ) : null}

      {/* Bottom-left contact CTA block */}
      <g>
        {data.ctaLabel ? (
          <text
            x={contactLeftX}
            y={contactBaseY}
            fill={palette.ctaLabelFill}
            fontFamily={palette.displayFont}
            fontSize={ctaFontSize}
            fontWeight={700}
            fontStyle="italic"
            letterSpacing={0.6}
            dominantBaseline="alphabetic"
          >
            {data.ctaLabel.toUpperCase()}
          </text>
        ) : null}
        {data.contactPrimary ? (
          <text
            x={contactLeftX}
            y={contactBaseY + 21}
            fill={palette.contactFill}
            fontFamily={palette.bodyFont}
            fontSize={primaryContactSize}
            fontWeight={400}
            dominantBaseline="alphabetic"
          >
            {data.contactPrimary}
          </text>
        ) : null}
        {hasSecondaryContact ? (
          <text
            x={contactLeftX}
            y={contactBaseY + 37}
            fill={palette.mutedTextFill}
            fontFamily={palette.bodyFont}
            fontSize={secondaryContactSize}
            fontWeight={400}
            dominantBaseline="alphabetic"
          >
            {data.contactSecondary}
          </text>
        ) : null}
      </g>

      {/* Bottom-right signature pure vector megaphone illustration */}
      <MegaphoneIllustration
        x={megaX}
        y={megaY}
        scale={megaScale}
        palette={palette}
      />
    </g>
  );
}

/**
 * Dedicated 2-Up landscape half-page flyer layout so both halves print cleanly
 * with balanced proportions and zero squishing.
 */
function HalfPageFlyer({
  x,
  y,
  w,
  h,
  data,
  palette,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  data: FlyerContentData;
  palette: FlyerVectorPalette;
}) {
  const matX = 22;
  const matY = 18;
  const cardX = x + matX;
  const cardY = y + matY;
  const cardW = w - matX * 2;
  const cardH = h - matY * 2;

  const hasCompany = data.companyName.length > 0;
  const hasDetails =
    data.showDetails && (data.roles.length > 0 || data.perksLine.length > 0);
  const hasSecondaryContact = data.contactSecondary.length > 0;

  // Ribbon at top-left
  const ribbonText = data.companyName.toUpperCase();
  const ribbonFontSize = fitFontSize(ribbonText, cardW * 0.4, 11.5, 8.5, 0.62);
  const ribbonW = Math.min(
    cardW * 0.46,
    Math.max(115, ribbonText.length * ribbonFontSize * 0.68 + 26)
  );
  const ribbonH = 24;
  const ribbonCx = cardX + cardW * 0.25;
  const ribbonCy = cardY + 14;

  // Left-column giant tilted headline
  const topLine = (data.headlineTop || 'NOW').toUpperCase();
  const bottomLine = (data.headlineBottom || 'HIRING').toUpperCase();
  const headlineColW = hasDetails ? cardW * 0.54 : cardW * 0.64;
  const topFontSize = fitFontSize(topLine, headlineColW * 0.86, 58, 28, 0.7);
  const bottomFontSize = fitFontSize(bottomLine, headlineColW * 0.92, 54, 26, 0.68);
  const taglineFontSize = fitFontSize(
    data.tagline || 'We want your talent!',
    headlineColW * 0.9,
    15,
    10,
    0.54
  );

  const headlineAnchorX = cardX + headlineColW * 0.54;
  const headlineAnchorY = cardY + cardH * 0.4;

  // Bottom-left contact block
  const contactLeftX = cardX + 22;
  const contactBaseY = hasSecondaryContact
    ? cardY + cardH - 42
    : cardY + cardH - 30;
  const ctaFontSize = fitFontSize(data.ctaLabel, cardW * 0.52, 12.5, 9, 0.62);
  const primaryContactSize = fitFontSize(
    data.contactPrimary,
    cardW * 0.52,
    11.5,
    8.5,
    0.55
  );
  const secondaryContactSize = fitFontSize(
    data.contactSecondary,
    cardW * 0.52,
    9.2,
    7.8,
    0.54
  );

  // Right-column details (upper right, clear of megaphone at lower right)
  const detailsLeftX = cardX + cardW * 0.59;
  const detailsTopY = cardY + 34;
  const perksLines = wrapTextLines(data.perksLine, 26, 2);
  const visibleRoles = data.roles.slice(0, 3);

  // Megaphone in bottom-right corner
  const megaScale = 0.66;
  const megaX = cardX + cardW - 188 * megaScale;
  const megaY = cardY + cardH - 178 * megaScale;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={palette.outerFrameFill}
        stroke={palette.outerFrameStroke ?? 'none'}
        strokeWidth={palette.outerFrameStrokeWidth}
      />

      <rect
        x={cardX}
        y={cardY}
        width={cardW}
        height={cardH}
        fill={palette.cardFill}
        stroke={palette.cardBorderStroke}
        strokeWidth={Math.max(1.8, palette.cardBorderWidth * 0.8)}
      />

      {/* Tilted company ribbon */}
      {hasCompany ? (
        <g transform={`rotate(-7.5 ${ribbonCx} ${ribbonCy})`}>
          <rect
            x={ribbonCx - ribbonW / 2}
            y={ribbonCy - ribbonH / 2}
            width={ribbonW}
            height={ribbonH}
            fill={palette.ribbonFill}
            stroke={palette.ribbonStroke ?? 'none'}
            strokeWidth={palette.ribbonStroke ? 1.2 : 0}
          />
          <text
            x={ribbonCx}
            y={ribbonCy + ribbonFontSize * 0.34}
            fill={palette.ribbonTextFill}
            fontFamily={palette.displayFont}
            fontSize={ribbonFontSize}
            fontWeight={700}
            fontStyle="italic"
            letterSpacing={0.9}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {ribbonText}
          </text>
        </g>
      ) : null}

      {/* Accent sparkles around half-page perimeter */}
      <Sparkle
        cx={cardX}
        cy={cardY + cardH * 0.24}
        rx={14}
        ry={16}
        fill={palette.sparkleFill}
        stroke={palette.sparkleStroke}
        strokeWidth={palette.sparkleStrokeWidth * 0.85}
      />
      <Sparkle
        cx={cardX + cardW * 0.9}
        cy={cardY}
        rx={12}
        ry={13}
        fill={palette.sparkleFill}
        stroke={palette.sparkleStroke}
        strokeWidth={palette.sparkleStrokeWidth * 0.85}
      />
      <Sparkle
        cx={cardX + cardW}
        cy={cardY + cardH * 0.3}
        rx={13}
        ry={15}
        fill={palette.sparkleFill}
        stroke={palette.sparkleStroke}
        strokeWidth={palette.sparkleStrokeWidth * 0.85}
      />
      <Sparkle
        cx={cardX + cardW * 0.5}
        cy={cardY + 12}
        rx={8.5}
        ry={9.5}
        fill={palette.sparkleFill}
        stroke={palette.sparkleStroke}
        strokeWidth={palette.sparkleStrokeWidth * 0.85}
      />

      {/* Giant tilted headline + tagline */}
      <g transform={`rotate(-7.5 ${headlineAnchorX} ${headlineAnchorY})`}>
        <text
          x={headlineAnchorX}
          y={headlineAnchorY - 12}
          fill={palette.headlineFill}
          stroke={palette.headlineFill}
          strokeWidth={Math.max(1.2, topFontSize * 0.03)}
          strokeLinejoin="round"
          fontFamily={palette.displayFont}
          fontSize={topFontSize}
          fontWeight={700}
          letterSpacing={1.2}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {topLine}
        </text>
        <text
          x={headlineAnchorX}
          y={headlineAnchorY + bottomFontSize * 0.9}
          fill={palette.headlineFill}
          stroke={palette.headlineFill}
          strokeWidth={Math.max(1.1, bottomFontSize * 0.028)}
          strokeLinejoin="round"
          fontFamily={palette.displayFont}
          fontSize={bottomFontSize}
          fontWeight={700}
          letterSpacing={0.8}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {bottomLine}
        </text>
        {data.tagline ? (
          <text
            x={headlineAnchorX}
            y={headlineAnchorY + bottomFontSize * 0.9 + 22}
            fill={palette.taglineFill}
            fontFamily={palette.bodyFont}
            fontSize={taglineFontSize}
            fontWeight={400}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {data.tagline}
          </text>
        ) : null}
      </g>

      {/* Right-column open roles & perks */}
      {hasDetails ? (
        <g>
          {data.rolesHeading ? (
            <>
              <text
                x={detailsLeftX}
                y={detailsTopY}
                fill={palette.accentLabelFill}
                fontFamily={palette.displayFont}
                fontSize={8.5}
                fontWeight={700}
                letterSpacing={1.3}
                dominantBaseline="alphabetic"
              >
                {data.rolesHeading.toUpperCase()}
              </text>
              <line
                x1={detailsLeftX}
                y1={detailsTopY + 5}
                x2={detailsLeftX + 28}
                y2={detailsTopY + 5}
                stroke={palette.accentRuleStroke}
                strokeWidth={1.6}
                strokeLinecap="round"
              />
            </>
          ) : null}

          {visibleRoles.map((role, idx) => {
            const roleY = detailsTopY + (data.rolesHeading ? 21 : 8) + idx * 15.5;
            const roleFontSize = fitFontSize(role, cardW * 0.34, 10.5, 8.5, 0.56);
            return (
              <g key={`half-role-${idx}`}>
                <circle
                  cx={detailsLeftX + 3}
                  cy={roleY - 3.5}
                  r={2}
                  fill={palette.headlineFill}
                />
                <text
                  x={detailsLeftX + 10.5}
                  y={roleY}
                  fill={palette.bodyTextFill}
                  fontFamily={palette.detailFont}
                  fontSize={roleFontSize}
                  fontWeight={700}
                  dominantBaseline="alphabetic"
                >
                  {role}
                </text>
              </g>
            );
          })}

          {perksLines.length > 0 ? (
            <g>
              {perksLines.map((line, idx) => {
                const startY =
                  detailsTopY +
                  (data.rolesHeading ? 21 : 8) +
                  visibleRoles.length * 15.5 +
                  (visibleRoles.length > 0 ? 5 : 0);
                return (
                  <text
                    key={`half-perk-${idx}`}
                    x={detailsLeftX}
                    y={startY + idx * 12}
                    fill={palette.mutedTextFill}
                    fontFamily={palette.bodyFont}
                    fontSize={9}
                    fontWeight={400}
                    dominantBaseline="alphabetic"
                  >
                    {line}
                  </text>
                );
              })}
            </g>
          ) : null}
        </g>
      ) : null}

      {/* Bottom-left contact CTA */}
      <g>
        {data.ctaLabel ? (
          <text
            x={contactLeftX}
            y={contactBaseY}
            fill={palette.ctaLabelFill}
            fontFamily={palette.displayFont}
            fontSize={ctaFontSize}
            fontWeight={700}
            fontStyle="italic"
            letterSpacing={0.5}
            dominantBaseline="alphabetic"
          >
            {data.ctaLabel.toUpperCase()}
          </text>
        ) : null}
        {data.contactPrimary ? (
          <text
            x={contactLeftX}
            y={contactBaseY + 16}
            fill={palette.contactFill}
            fontFamily={palette.bodyFont}
            fontSize={primaryContactSize}
            fontWeight={400}
            dominantBaseline="alphabetic"
          >
            {data.contactPrimary}
          </text>
        ) : null}
        {hasSecondaryContact ? (
          <text
            x={contactLeftX}
            y={contactBaseY + 29}
            fill={palette.mutedTextFill}
            fontFamily={palette.bodyFont}
            fontSize={secondaryContactSize}
            fontWeight={400}
            dominantBaseline="alphabetic"
          >
            {data.contactSecondary}
          </text>
        ) : null}
      </g>

      {/* Bottom-right megaphone */}
      <MegaphoneIllustration
        x={megaX}
        y={megaY}
        scale={megaScale}
        palette={palette}
      />
    </g>
  );
}

export function FlyerCanvas({
  companyName,
  headlineTop,
  headlineBottom,
  tagline,
  showDetails,
  rolesHeading,
  openRoles,
  perksLine,
  ctaLabel,
  contactPrimary,
  contactSecondary,
  layoutMode,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: FlyerCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;

  // Reserve clean bottom footer breathing room only when Free watermark is shown
  const watermarkReserve = showFreeWatermark ? 16 : 0;
  const usableH = innerH - watermarkReserve;
  const watermarkY = innerY + innerH - 3;

  const data: FlyerContentData = {
    companyName: companyName.trim(),
    headlineTop: headlineTop.trim(),
    headlineBottom: headlineBottom.trim(),
    tagline: tagline.trim(),
    showDetails,
    rolesHeading: rolesHeading.trim(),
    roles: parseRoles(openRoles, layoutMode === 'two-up' ? 3 : 4),
    perksLine: perksLine.trim(),
    ctaLabel: ctaLabel.trim(),
    contactPrimary: contactPrimary.trim(),
    contactSecondary: contactSecondary.trim(),
  };

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // 2-Up half-page geometry
  const cutGap = 18;
  const halfH = (usableH - cutGap) / 2;
  const cutLineY = innerY + halfH + cutGap / 2;

  const ariaTitle = [data.companyName, data.headlineTop, data.headlineBottom]
    .filter(Boolean)
    .join(' - ');

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${ariaTitle || 'Now Hiring Flyer'} (${paper.shortLabel})`}
      >
        {/* Crisp white full-sheet background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {layoutMode === 'full' ? (
          <FullPageFlyer
            x={innerX}
            y={innerY}
            w={innerW}
            h={usableH}
            data={data}
            palette={palette}
          />
        ) : (
          <g>
            <HalfPageFlyer
              x={innerX}
              y={innerY}
              w={innerW}
              h={halfH}
              data={data}
              palette={palette}
            />

            {/* Crisp dashed vector cut line between top and bottom handouts */}
            <ScissorIcon x={innerX} y={cutLineY} stroke={palette.cutLineStroke} />
            <line
              x1={innerX + 19}
              y1={cutLineY}
              x2={innerX + innerW}
              y2={cutLineY}
              stroke={palette.cutLineStroke}
              strokeWidth={0.9}
              strokeDasharray="5 4"
            />

            <HalfPageFlyer
              x={innerX}
              y={innerY + halfH + cutGap}
              w={innerW}
              h={halfH}
              data={data}
              palette={palette}
            />
          </g>
        )}

        {/* Conditional Free-Tier Centered Footer Watermark (NEVER rendered on Pro themes) */}
        {showFreeWatermark ? (
          <text
            x={centerX}
            y={watermarkY}
            fill="#888888"
            fontFamily={palette.displayFont}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
