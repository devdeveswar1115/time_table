import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ResourceCard } from "@/components/ResourceCard";
import { UNITS, Unit } from "@/lib/timetableData";
import { getResourcesByUnit, Resource } from "@/lib/resourcesData";

interface ResourcesModalProps {
  isOpen: boolean;
  onClose: () => void;
  unitId?: number;
}

export function ResourcesModal({
  isOpen,
  onClose,
  unitId,
}: ResourcesModalProps) {
  if (!unitId) return null;

  const unit = UNITS.find(u => u.id === unitId);
  const resources = getResourcesByUnit(unitId);

  if (!unit) return null;

  const videoResources = resources.filter(r => r.type === "video");
  const textbookResources = resources.filter(r => r.type === "textbook");
  const paperResources = resources.filter(r => r.type === "paper");
  const tutorialResources = resources.filter(r => r.type === "tutorial");
  const courseResources = resources.filter(r => r.type === "course");

  const allTabs = [
    { label: "All", count: resources.length },
    { label: "Videos", count: videoResources.length },
    { label: "Textbooks", count: textbookResources.length },
    { label: "Papers", count: paperResources.length },
    { label: "Tutorials", count: tutorialResources.length },
    { label: "Courses", count: courseResources.length },
  ].filter(tab => tab.count > 0);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            <span className="flex items-center gap-2">
              <span
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: unit.color }}
              ></span>
              Unit {unit.id}: {unit.name}
            </span>
          </DialogTitle>
        </DialogHeader>

        <div className="mt-6">
          <Tabs defaultValue="All" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 mb-6">
              {allTabs.map(tab => (
                <TabsTrigger
                  key={tab.label}
                  value={tab.label}
                  className="text-xs"
                >
                  {tab.label}
                  <span className="ml-1 text-xs font-semibold">
                    ({tab.count})
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="All" className="space-y-3">
              {resources.map(resource => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </TabsContent>

            {videoResources.length > 0 && (
              <TabsContent value="Videos" className="space-y-3">
                {videoResources.map(resource => (
                  <ResourceCard key={resource.id} resource={resource} />
                ))}
              </TabsContent>
            )}

            {textbookResources.length > 0 && (
              <TabsContent value="Textbooks" className="space-y-3">
                {textbookResources.map(resource => (
                  <ResourceCard key={resource.id} resource={resource} />
                ))}
              </TabsContent>
            )}

            {paperResources.length > 0 && (
              <TabsContent value="Papers" className="space-y-3">
                {paperResources.map(resource => (
                  <ResourceCard key={resource.id} resource={resource} />
                ))}
              </TabsContent>
            )}

            {tutorialResources.length > 0 && (
              <TabsContent value="Tutorials" className="space-y-3">
                {tutorialResources.map(resource => (
                  <ResourceCard key={resource.id} resource={resource} />
                ))}
              </TabsContent>
            )}

            {courseResources.length > 0 && (
              <TabsContent value="Courses" className="space-y-3">
                {courseResources.map(resource => (
                  <ResourceCard key={resource.id} resource={resource} />
                ))}
              </TabsContent>
            )}
          </Tabs>
        </div>

        {/* Unit Learning Outcome */}
        <div className="mt-8 p-4 bg-muted/30 rounded-lg border border-border">
          <h4 className="font-semibold text-foreground mb-2">
            Learning Outcome
          </h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {unit.learningOutcome}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
