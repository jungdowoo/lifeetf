"import { useState, useMemo } from "react";
import type { Asset, InvestmentStyle } from "@lifeetf/shared-types";
import { formatKrw, formatPercent } from "../lib/format";

interface Props {
  assets: Asset[];
  country?: "US" | "KR";  // 고정 국가 필터 (페이지에서 미리 필터된 경우)
}

// ── 성향 필터 정의 ──────────────────────────────
interface StyleFilter {
  key: InvestmentStyle | "all";
  label: string;
  emoji: string;
  description: string;
  color: string;
}

const STYLE_FILTERS: StyleFilter[] = [
  { key: "all",          label: "전체",      emoji: "📊", description: "모든 종목",                     color: "#6b7280" },
  { key: "conservative", label: "안정형",    emoji: "🛡️", description: "저변동·우량주·배당성장",         color: "#10B981" },
  { key: "aggressive",   label: "공격형",    emoji: "⚡", description: "고수익·고위험·BDC",             color: "#ef4444" },
  { key: "monthly",      label: "월배당",    emoji: "📅", description: "매월 배당금 지급",               color: "#8B5CF6" },
  { key: "quarterly",    label: "분기배당",  emoji: "🗓️", description: "분기마다 배당금 지급",           color: "#3b82f6" },
  { key: "highYield",    label: "고배당",    emoji: "💰", description: "배당수익률 5% 이상",             color: "#f59e0b" },
  { key: "growth",       label: "배당성장",  emoji: "📈", description: "배당금 꾸준히 증가하는 종목",     color: "#06b6d4" },
  { key: "reit",         label: "리츠",      emoji: "🏢", description: "부동산 간접투자",                color: "#f97316" },
  { key: "coveredCall",  label: "커버드콜",  emoji: "🔄", description: "옵션 프리미엄으로 고배당 추구",   color: "#ec4899" },
];

type SortKey = "popularity" | "yield" | "price" | "m
<truncated 16675 bytes>