import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";

const members = [
  { name: "John Doe", membership: "Premium", status: "active", lastVisit: "Today" },
  { name: "Jane Smith", membership: "Standard", status: "active", lastVisit: "Yesterday" },
  { name: "Robert Brown", membership: "Premium", status: "active", lastVisit: "2 days ago" },
  { name: "Emily Davis", membership: "Standard", status: "inactive", lastVisit: "1 week ago" },
  { name: "Michael Wilson", membership: "Premium", status: "active", lastVisit: "Today" },
];

export const MembersList = () => {
  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">Recent Members</h2>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search members..."
            className="pl-10 bg-secondary border-border"
          />
        </div>
      </div>
      <div className="space-y-3">
        {members.map((member, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
          >
            <div className="flex items-center gap-4">
              <Avatar>
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.membership} Plan</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">{member.lastVisit}</span>
              <Badge variant={member.status === "active" ? "default" : "secondary"}>
                {member.status}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
