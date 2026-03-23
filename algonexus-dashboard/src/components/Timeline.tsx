import { Check } from "lucide-react";

interface TimelineItem {
  title: string;
  description: string;
  completed: boolean;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline = ({ items }: TimelineProps) => {
  return (
    <div className="relative pl-8">
      <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-border" />
      {items.map((item, i) => (
        <div key={i} className="relative mb-6 last:mb-0">
          <div
            className={`absolute -left-5 w-6 h-6 rounded-full flex items-center justify-center ${
              item.completed ? "gradient-bg" : "bg-muted border border-border"
            }`}
          >
            {item.completed && <Check size={12} className="text-primary-foreground" />}
          </div>
          <div className="ml-4">
            <h4 className={`text-sm font-medium ${item.completed ? "text-foreground" : "text-muted-foreground"}`}>
              {item.title}
            </h4>
            <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
