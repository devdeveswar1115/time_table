import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RotateCcw, CheckCircle2, GraduationCap } from "lucide-react";
import { DayCard } from "@/components/DayCard";
import { ProgressRing } from "@/components/ProgressRing";
import { StatsPanel } from "@/components/StatsPanel";
import { UnitLegend } from "@/components/UnitLegend";
import { ResourcesModal } from "@/components/ResourcesModal";
import { useTimetable } from "@/hooks/useTimetable";
import { UNITS } from "@/lib/timetableData";

export default function Home() {
  const {
    schedule,
    completedDays,
    toggleDayCompletion,
    markAllComplete,
    resetProgress,
    getProgressPercentage,
    getRemainingDays,
    getDayStatus,
  } = useTimetable();
  const [selectedUnit, setSelectedUnit] = useState<number | undefined>();
  const [mounted, setMounted] = useState(false);
  const [resourcesUnitId, setResourcesUnitId] = useState<number | undefined>();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const filteredSchedule = selectedUnit
    ? schedule.filter(day => day.units.includes(selectedUnit))
    : schedule;

  const progressPercentage = getProgressPercentage();
  const remainingDays = getRemainingDays();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30">
      {/* Hero Section */}
      <div
        className="relative py-16 px-4 sm:px-6 lg:px-8 bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage: "url(https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=2073&ixlib=rb-4.0.3)",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/50"></div>
        <div className="relative max-w-7xl mx-auto">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 bg-primary/20 backdrop-blur-md rounded-xl shadow-lg flex items-center justify-center border border-white/20">
              <GraduationCap className="w-12 h-12 text-white" />
            </div>
            <div>
              <h1 className="text-5xl sm:text-6xl font-bold text-white mb-3 leading-tight">
                NCSC502
              </h1>
              <p className="text-xl text-gray-100 font-light">
                Computing Techniques and Mathematical Tools
              </p>
            </div>
          </div>
          <p className="text-lg text-gray-200 max-w-3xl leading-relaxed font-light">
            Master mathematical and statistical techniques essential for
            academic and research excellence. This comprehensive 20-day study
            plan transforms your syllabus into achievable daily goals with
            visual progress tracking.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* Left Sidebar - Progress & Stats */}
          <div className="lg:col-span-1 space-y-6 sticky top-6 h-fit">
            {/* Progress Ring */}
            <Card className="p-6 text-center">
              <ProgressRing percentage={progressPercentage} />
            </Card>

            {/* Stats Panel */}
            <StatsPanel
              completedDays={completedDays.length}
              totalDays={schedule.length}
              remainingDays={remainingDays}
            />

            {/* Action Buttons */}
            <div className="space-y-2">
              <Button
                onClick={markAllComplete}
                className="w-full bg-green-600 hover:bg-green-700 text-white"
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Mark All Complete
              </Button>
              <Button
                onClick={resetProgress}
                variant="outline"
                className="w-full"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset Progress
              </Button>
            </div>
          </div>

          {/* Main Content - Timetable */}
          <div className="lg:col-span-2">
            {/* Unit Filter */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-4">
                Filter by Unit
              </h3>
              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={() => setSelectedUnit(undefined)}
                  variant={selectedUnit === undefined ? "default" : "outline"}
                  size="sm"
                >
                  All Units
                </Button>
                {UNITS.map(unit => (
                  <Button
                    key={unit.id}
                    onClick={() =>
                      setSelectedUnit(
                        selectedUnit === unit.id ? undefined : unit.id
                      )
                    }
                    variant={selectedUnit === unit.id ? "default" : "outline"}
                    size="sm"
                    className={selectedUnit === unit.id ? "text-white" : ""}
                    style={{
                      backgroundColor:
                        selectedUnit === unit.id ? unit.color : undefined,
                      borderColor: unit.color,
                      color: selectedUnit === unit.id ? "white" : unit.color,
                    }}
                  >
                    Unit {unit.id}
                  </Button>
                ))}
              </div>
            </div>

            {/* Timetable */}
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                {selectedUnit
                  ? `Unit ${selectedUnit} Schedule`
                  : "20-Day Study Schedule"}
              </h2>
              {filteredSchedule.length > 0 ? (
                filteredSchedule.map(day => (
                  <DayCard
                    key={day.day}
                    day={day}
                    isCompleted={getDayStatus(day.day)}
                    onToggleComplete={toggleDayCompletion}
                  />
                ))
              ) : (
                <Card className="p-8 text-center">
                  <p className="text-muted-foreground">
                    No days scheduled for this unit.
                  </p>
                </Card>
              )}
            </div>
          </div>

          {/* Right Sidebar - Unit Legend */}
          <div className="lg:col-span-1 sticky top-6 h-fit">
            <UnitLegend
              selectedUnit={selectedUnit}
              onSelectUnit={setSelectedUnit}
              onViewResources={setResourcesUnitId}
            />
          </div>
        </div>
      </div>

      {/* Resources Modal */}
      <ResourcesModal
        isOpen={resourcesUnitId !== undefined}
        onClose={() => setResourcesUnitId(undefined)}
        unitId={resourcesUnitId}
      />
    </div>
  );
}
