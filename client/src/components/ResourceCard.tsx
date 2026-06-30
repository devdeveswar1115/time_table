import { ExternalLink, BookOpen, Video, FileText, Code } from "lucide-react";
import { Resource } from "@/lib/resourcesData";
import { Badge } from "@/components/ui/badge";

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  const getIcon = () => {
    switch (resource.type) {
      case "video":
        return <Video className="w-5 h-5" />;
      case "textbook":
        return <BookOpen className="w-5 h-5" />;
      case "paper":
        return <FileText className="w-5 h-5" />;
      case "tutorial":
        return <Code className="w-5 h-5" />;
      case "course":
        return <BookOpen className="w-5 h-5" />;
      default:
        return <ExternalLink className="w-5 h-5" />;
    }
  };

  const getTypeColor = () => {
    switch (resource.type) {
      case "video":
        return "bg-red-100 text-red-800";
      case "textbook":
        return "bg-blue-100 text-blue-800";
      case "paper":
        return "bg-purple-100 text-purple-800";
      case "tutorial":
        return "bg-green-100 text-green-800";
      case "course":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getDifficultyColor = () => {
    switch (resource.difficulty) {
      case "beginner":
        return "bg-green-50 text-green-700 border-green-200";
      case "intermediate":
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
      case "advanced":
        return "bg-red-50 text-red-700 border-red-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block p-4 rounded-lg border border-border hover:border-primary/50 hover:shadow-md transition-all duration-200 group"
    >
      <div className="flex items-start gap-3 mb-3">
        <div className={`p-2 rounded-lg ${getTypeColor()}`}>{getIcon()}</div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
            {resource.title}
          </h4>
          {resource.author && (
            <p className="text-xs text-muted-foreground mt-1">
              {resource.author}
            </p>
          )}
        </div>
        <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary flex-shrink-0 mt-1" />
      </div>

      {resource.description && (
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {resource.description}
        </p>
      )}

      <div className="flex items-center justify-between gap-2 flex-wrap">
        <Badge variant="outline" className="text-xs capitalize">
          {resource.type}
        </Badge>
        {resource.source && (
          <Badge variant="secondary" className="text-xs">
            {resource.source}
          </Badge>
        )}
        {resource.difficulty && (
          <Badge
            className={`text-xs capitalize border ${getDifficultyColor()}`}
          >
            {resource.difficulty}
          </Badge>
        )}
      </div>
    </a>
  );
}
