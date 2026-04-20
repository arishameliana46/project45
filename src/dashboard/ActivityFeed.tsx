import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ScrollArea } from "../components/ui/scroll-area";
import { AlertTriangle, Clock } from "lucide-react";
import { cn } from "../lib/utils";

interface Activity {
  id: string;
  type: "flagged" | "pending" | "approved";
  snippet: string;
  time: string;
  user: string;
}

const mockActivities: Activity[] = [
  {
    id: "1",
    type: "flagged",
    snippet: "Best hotel ever! Perfect in every way...",
    time: "2 min ago",
    user: "suspicious@email.com",
  },
  {
    id: "2",
    type: "pending",
    snippet: "Absolutely fantastic experience...",
    time: "15 min ago",
    user: "newuser@email.com",
  },
  {
    id: "3",
    type: "flagged",
    snippet: "Amazing service, highly recommend...",
    time: "1 hour ago",
    user: "guest456@email.com",
  },
  {
    id: "4",
    type: "approved",
    snippet: "Nice stay, comfortable rooms...",
    time: "2 hours ago",
    user: "john.doe@email.com",
  },
];

export const ActivityFeed = () => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[500px] pr-4">
          <div className="space-y-4">
            {mockActivities.map((activity) => (
              <div
                key={activity.id}
                className={cn(
                  "p-4 rounded-lg border cursor-pointer transition-all hover:shadow-md",
                  activity.type === "flagged" && "border-destructive/50 bg-destructive/5",
                  activity.type === "pending" && "border-warning/50 bg-warning/5",
                  activity.type === "approved" && "border-success/50 bg-success/5"
                )}
              >
                <div className="flex items-start justify-between mb-2">
                  <Badge
                    variant={activity.type === "flagged" ? "destructive" : "secondary"}
                    className={cn(
                      activity.type === "pending" && "bg-warning text-warning-foreground",
                      activity.type === "approved" && "bg-success text-success-foreground"
                    )}
                  >
                    {activity.type === "flagged" && <AlertTriangle className="h-3 w-3 mr-1" />}
                    {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{activity.time}</span>
                </div>
                <p className="text-sm mb-1 line-clamp-2">{activity.snippet}</p>
                <p className="text-xs text-muted-foreground">{activity.user}</p>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};
