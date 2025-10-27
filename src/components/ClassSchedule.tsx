import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users } from "lucide-react";

const classes = [
  { time: "08:00", name: "Morning Yoga", instructor: "Sarah Johnson", spots: 5, total: 15 },
  { time: "10:00", name: "HIIT Training", instructor: "Mike Chen", spots: 3, total: 20 },
  { time: "14:00", name: "CrossFit", instructor: "David Smith", spots: 8, total: 12 },
  { time: "18:00", name: "Spin Class", instructor: "Emma Wilson", spots: 2, total: 18 },
  { time: "19:30", name: "Boxing", instructor: "Alex Rodriguez", spots: 6, total: 10 },
];

export const ClassSchedule = () => {
  return (
    <Card className="p-6 bg-card border-border">
      <h2 className="text-2xl font-bold text-foreground mb-6">Today's Classes</h2>
      <div className="space-y-4">
        {classes.map((classItem, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-primary font-semibold min-w-[60px]">
                <Clock className="h-4 w-4" />
                {classItem.time}
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{classItem.name}</h3>
                <p className="text-sm text-muted-foreground">{classItem.instructor}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>
                  {classItem.spots}/{classItem.total}
                </span>
              </div>
              <Badge variant={classItem.spots > 3 ? "default" : "destructive"}>
                {classItem.spots > 3 ? "Available" : "Limited"}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
