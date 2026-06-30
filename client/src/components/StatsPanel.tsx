import { Card } from "@/components/ui/card";
import {
  TOTAL_HOURS,
  TOTAL_LECTURE_HOURS,
  TOTAL_TUTORIAL_HOURS,
} from "@/lib/timetableData";
import { Clock, BookOpen, Users } from "lucide-react";

interface StatsPanelProps {
  completedDays: number;
  totalDays: number;
  remainingDays: number;
}

export function StatsPanel({
  completedDays,
  totalDays,
  remainingDays,
}: StatsPanelProps) {
  const stats = [
    {
      label: "Total Hours",
      value: TOTAL_HOURS.toFixed(1),
      icon: Clock,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      label: "Lecture Hours",
      value: TOTAL_LECTURE_HOURS.toFixed(1),
      icon: BookOpen,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
    },
    {
      label: "Tutorial Hours",
      value: TOTAL_TUTORIAL_HOURS.toFixed(1),
      icon: Users,
      color: "text-teal-600",
      bgColor: "bg-teal-50",
    },
  ];

  return (
    <div className="space-y-4">
      {/* Progress Summary */}
      <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
        <h3 className="text-sm font-semibold text-foreground mb-4">
          Study Progress
        </h3>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">
                Days Completed
              </span>
              <span className="text-sm font-semibold text-foreground">
                {completedDays} / {totalDays}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-primary to-teal-500 h-full transition-all duration-500"
                style={{ width: `${(completedDays / totalDays) * 100}%` }}
              ></div>
            </div>
          </div>
          <p className="text-xs text-muted-foreground pt-2">
            {remainingDays} days remaining to complete the course
          </p>
        </div>
      </Card>

      {/* Statistics Cards */}
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <Card key={idx} className="p-4">
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium text-muted-foreground uppercase">
                  {stat.label}
                </p>
                <p className="text-xl font-bold text-foreground">
                  {stat.value}h
                </p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
