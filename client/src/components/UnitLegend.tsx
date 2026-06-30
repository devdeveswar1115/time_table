import { UNITS } from "@/lib/timetableData";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";

interface UnitLegendProps {
  selectedUnit?: number;
  onSelectUnit?: (unitId: number | undefined) => void;
  onViewResources?: (unitId: number) => void;
}

export function UnitLegend({
  selectedUnit,
  onSelectUnit,
  onViewResources,
}: UnitLegendProps) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">
        Course Units
      </h3>
      <div className="space-y-3">
        {UNITS.map(unit => (
          <div
            key={unit.id}
            className={`p-3 rounded-lg transition-all duration-200 border ${
              selectedUnit === unit.id
                ? "ring-2 ring-offset-2 ring-primary border-primary"
                : "border-border hover:border-primary/30"
            }`}
          >
            <button
              onClick={() =>
                onSelectUnit?.(selectedUnit === unit.id ? undefined : unit.id)
              }
              className="w-full text-left mb-2"
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-4 h-4 rounded-full flex-shrink-0 mt-1"
                  style={{ backgroundColor: unit.color }}
                ></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">
                    Unit {unit.id}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {unit.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {unit.lectureHours}L + {unit.tutorialHours}T hours
                  </p>
                </div>
              </div>
            </button>
            <Button
              onClick={() => onViewResources?.(unit.id)}
              variant="ghost"
              size="sm"
              className="w-full justify-start text-xs h-8"
            >
              <BookOpen className="w-3 h-3 mr-2" />
              View Resources
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}
