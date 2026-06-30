import { useState } from "react";
import { ChevronDown, CheckCircle2, Circle } from "lucide-react";
import { DaySchedule, UNITS } from "@/lib/timetableData";
import { cn } from "@/lib/utils";

interface DayCardProps {
  day: DaySchedule;
  isCompleted: boolean;
  onToggleComplete: (dayNumber: number) => void;
}

export function DayCard({ day, isCompleted, onToggleComplete }: DayCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const unitNames = day.units.map(unitId => {
    const unit = UNITS.find(u => u.id === unitId);
    return unit?.name || `Unit ${unitId}`;
  });

  const unitColors = day.units.map(unitId => {
    const unit = UNITS.find(u => u.id === unitId);
    return unit?.color || "#6b7280";
  });

  const totalHours = day.lectureHours + day.tutorialHours;

  return (
    <div
      className={cn(
        "rounded-lg border transition-all duration-300",
        isCompleted
          ? "border-green-200 bg-green-50 shadow-sm"
          : "border-border bg-card hover:shadow-lg hover:border-primary/30"
      )}
    >
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-6 py-5 flex items-center justify-between hover:bg-muted/40 transition-colors"
      >
        <div className="flex items-center gap-4 flex-1 text-left">
          {/* Completion Checkbox */}
          <button
            onClick={e => {
              e.stopPropagation();
              onToggleComplete(day.day);
            }}
            className="flex-shrink-0 transition-colors hover:scale-110"
          >
            {isCompleted ? (
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            ) : (
              <Circle className="w-6 h-6 text-muted-foreground hover:text-foreground" />
            )}
          </button>

          {/* Day Info */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="font-semibold text-lg text-foreground">
                {day.date}
              </h3>
              <span className="text-sm font-medium text-muted-foreground">
                {totalHours}h total
              </span>
            </div>

            {/* Unit Badges */}
            <div className="flex flex-wrap gap-2">
              {unitNames.map((name, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold text-white shadow-sm"
                  style={{ backgroundColor: unitColors[idx] }}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: "rgba(255,255,255,0.7)" }}
                  ></span>
                  {name.split(",")[0]}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Expand Icon */}
        <ChevronDown
          className={cn(
            "w-5 h-5 text-muted-foreground transition-transform duration-200",
            isExpanded && "rotate-180"
          )}
        />
      </button>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="border-t border-border px-6 py-5 bg-muted/20 space-y-4 animate-in fade-in duration-200">
          {/* Topics */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide text-primary/80">
              Topics to Cover
            </h4>
            <ul className="space-y-2">
              {day.topics.map((topic, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-primary font-bold text-sm mt-1">•</span>
                  <span className="text-sm text-foreground leading-relaxed">
                    {topic}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Time Allocation */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Lecture Hours
              </p>
              <p className="text-lg font-semibold text-foreground mt-1">
                {day.lectureHours}h
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Tutorial Hours
              </p>
              <p className="text-lg font-semibold text-foreground mt-1">
                {day.tutorialHours}h
              </p>
            </div>
          </div>

          {/* Notes */}
          {day.notes && (
            <div className="p-4 bg-background rounded-lg border border-border/50">
              <p className="text-sm text-foreground leading-relaxed">
                {day.notes}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
