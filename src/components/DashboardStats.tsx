import { Card } from "@/components/ui/card";
import { Users, Calendar, TrendingUp, Activity } from "lucide-react";

const stats = [
  { label: "Active Members", value: "1,234", icon: Users, change: "+12%" },
  { label: "Classes Today", value: "18", icon: Calendar, change: "+3" },
  { label: "Attendance Rate", value: "87%", icon: TrendingUp, change: "+5%" },
  { label: "Check-ins Today", value: "342", icon: Activity, change: "+28" },
];

export const DashboardStats = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card
            key={stat.label}
            className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,87,34,0.2)]"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <span className="text-sm font-medium text-primary">{stat.change}</span>
            </div>
            <h3 className="text-3xl font-bold text-foreground mb-1">{stat.value}</h3>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </Card>
        );
      })}
    </div>
  );
};
