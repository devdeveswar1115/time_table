import { UNITS } from '@/lib/timetableData';
import { Card } from '@/components/ui/card';

interface UnitLegendProps {
  selectedUnit?: number;
  onSelectUnit?: (unitId: number | undefined) => void;
}

export function UnitLegend({ selectedUnit, onSelectUnit }: UnitLegendProps) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Course Units</h3>
      <div className="space-y-3">
        {UNITS.map((unit) => (
          <button
            key={unit.id}
            onClick={() => onSelectUnit?.(selectedUnit === unit.id ? undefined : unit.id)}
            className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
              selectedUnit === unit.id
                ? 'ring-2 ring-offset-2 ring-primary'
                : 'hover:bg-muted'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className="w-4 h-4 rounded-full flex-shrink-0 mt-1"
                style={{ backgroundColor: unit.color }}
              ></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">Unit {unit.id}</p>
                <p className="text-xs text-muted-foreground truncate">{unit.name}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {unit.lectureHours}L + {unit.tutorialHours}T hours
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </Card>
  );
}
