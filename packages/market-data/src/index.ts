import type { Asset, AssetType, Country, Currency, InvestmentStyle, LifeGoal } from "@lifeetf/shared-types";

// ────────────────────────────────────────────
// 1. 생활비 목표 카드 (10개)
// ────────────────────────────────────────────
export const goals: LifeGoal[] = [
  {
    slug: "coffee",
    title: "커피값 벌기",
    emoji: "☕",
    monthlyTargetAmount: 30000,
    description: "월 3만원 배당금으로 매일 아메리카노 한 잔을 즐기세요.",
    displayOrder: 1,
    isActive: true,
    recommendedSymbols: ["JEPI", "O", "SPHD", "316140", "055550"],
    accentColor: "#a16207",
  },
  {
    slug: "mobile-bill",
    title: "통신비 벌기",
    emoji: "📱",
    monthlyTargetAmount: 70000,
    description: "월 7만원 배당금으로 통신비를 배당금이 대신 내줍니다.",
    displayOrder: 2,
    isActive: true,
    recommendedSymbols: ["JEPI", "SCHD", "O", "105560", "055550"],
    accentColor: "#1d4ed8",
  },
  {
    slug: "transport",
    title: "교통비 벌기",
    emoji: "🚇",
    monthlyTargetAmount: 100000,
    description: "월 10만원 배당금으로 버스·지하철 교통비를 해결하세요.",
    displayOrder: 3,
    isActive: true,
    recommendedSymbols: ["SCHD", "VYM", "JEPI", "105560", "086790"],
    accentColor: "#0891b2",
  },
  {
    slug: "gas",
    title: "주유비 벌기",
    emoji: "⛽",
    monthlyTargetAmount: 200000,
    description: "월 20만원 배당금으로 주유비 걱정 없이 드라이브하세요.",
    displayOrder: 4,
    isActive: true,
    recommendedSymbols: ["SCHD", "VYM", "DVY", "105560", "086790"],
    accentColor: "#dc2626",
  },
  {
    slug: "grocery",
    title: "장보기 비용 벌기",
    emoji: "🛒",
    monthlyTargetAmount: 300000,
    description: "월 30만원 배당금으로 마트 장보기를 배당금으로 해결합니다.",
    displayOrder: 5,
    isActive: true,
    recommendedSymbols: ["SCHD", "VYM", "KO", "105560", "033780"],
    accentColor: "#16a34a",
  },
  {
    slug: "dining",
    title: "외식비 벌기",
    emoji: "🍽️",
    monthlyTargetAmount: 500000,
    description: "월 50만원 배당금으로 가족과의 외식을 여유롭게 즐기세요.",
    displayOrder: 6,
    isActive: true,
    recommendedSymbols: ["VYM", "DVY", "SCHD", "086790", "267250"],
    accentColor: "#ea580c",
  },
  {
    slug: "travel",
    title: "해외여행 자금 만들기",
    emoji: "✈️",
    monthlyTargetAmount: 500000,
    description: "배당금을 모아 매년 해외여행 비용을 마련하세요.",
    displayOrder: 7,
    isActive: true,
    recommendedSymbols: ["VYM", "DVY", "SCHD", "267250", "033780"],
    accentColor: "#7c3aed",
  },
  {
    slug: "rent",
    title: "월세 보태기",
    emoji: "🏠",
    monthlyTargetAmount: 700000,
    description: "월 70만원 배당금으로 주거비 부담을 크게 줄이세요.",
    displayOrder: 8,
    isActive: true,
    recommendedSymbols: ["VYM", "DVY", "O", "161510", "267250"],
    accentColor: "#0f766e",
  },
  {
    slug: "education",
    title: "학원비 벌기",
    emoji: "🎓",
    monthlyTargetAmount: 1000000,
    description: "월 100만원 배당금으로 자녀 교육비를 안정적으로 마련하세요.",
    displayOrder: 9,
    isActive: true,
    recommendedSymbols: ["VYM", "SCHD", "DVY", "161510", "105560"],
    accentColor: "#9333ea",
  },
  {
    slug: "retirement",
    title: "은퇴 준비하기",
    emoji: "💰",
    monthlyTargetAmount: 3000000,
    description: "월 300만원 배당금으로 노후 걱정 없는 경제적 자유를 목표하세요.",
    displayOrder: 10,
    isActive: true,
    recommendedSymbols: ["SCHD", "VYM", "DVY", "JEPI", "161510"],
    accentColor: "#b45309",
  },
];

import assetsData from './assets.json';
import metaData from './meta.json';

export const assets: Asset[] = assetsData as Asset[];
export const lastUpdatedAt = metaData.lastUpdatedAt;
export const currentUsdToKrw = metaData.currentUsdToKrw;

export const findAsset = (symbol: string): Asset | undefined =>
  assets.find((a) => a.symbol.toUpperCase() === symbol.toUpperCase());

export const findGoal = (slug: string): LifeGoal | undefined =>
  goals.find((g) => g.slug === slug);
