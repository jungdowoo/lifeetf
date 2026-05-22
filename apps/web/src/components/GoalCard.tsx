import type { LifeGoal } from "@lifeetf/shared-types";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { formatKrwKorean } from "../lib/format";

interface GoalCardProps {
  goal: LifeGoal;
}

export default function GoalCard({ goal }: GoalCardProps) {
  return (
    <a
      href={`/goals/${goal.slug}/`}
      className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
    >
      <Card
        className="relative overflow-hidden border-white/5 bg-[#161B22]/70 backdrop-blur-xl transition-all duration-500 hover:border-white/15 hover:shadow-2xl"
        style={{
          boxShadow: `0 0 0 0 ${goal.accentColor}00`,
        }}
      >
        {/* Accent glow on hover */}
        <div
          className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20"
          style={{ backgroundColor: goal.accentColor }}
        />

        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <span className="text-3xl transition-transform duration-300 group-hover:scale-110">
              {goal.emoji}
            </span>
            <Badge className="border-white/10 bg-white/5 text-xs text-gray-300">
              월 {formatKrwKorean(goal.monthlyTargetAmount)}
            </Badge>
          </div>
          <h3 className="mt-2 text-lg font-bold text-white transition-colors duration-300 group-hover:text-emerald-400">
            {goal.title}
          </h3>
        </CardHeader>

        <CardContent>
          <p className="text-sm leading-relaxed text-gray-400">
            {goal.description}
          </p>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-emerald-500/70 transition-colors duration-300 group-hover:text-emerald-400">
            <span>자세히 보기</span>
            <svg
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </CardContent>
      </Card>
    </a>
  );
}