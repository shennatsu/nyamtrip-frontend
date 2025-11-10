import { Sheet, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Search, Medal } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface LeaderboardOverlayProps {
  open: boolean;
  onClose: () => void;
}

const LEADERBOARD_TABS = ["Reviewer", "Terbite Food", "Minuman Best", "Emosi", "Terenak"];

const TOP_USERS = [
  { id: 1, rank: 1, username: "Username000", type: "Semesta Terbait" },
  { id: 2, rank: 2, username: "Username000", type: "Tim Daging Food" },
  { id: 3, rank: 3, username: "Username000", type: "Fire Makanan Burn" },
  { id: 4, rank: 4, username: "Username000", type: "Fire Dessert" },
  { id: 5, rank: 5, username: "Username000", type: "Tim Minadu" },
];

export const LeaderboardOverlay = ({ open, onClose }: LeaderboardOverlayProps) => {
  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:w-[400px] p-0">
        <div className="h-full flex flex-col bg-background">
          <SheetHeader className="p-4 border-b border-border">
            <div className="relative mb-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Hinzu! search text"
                className="pl-10 bg-secondary border-0"
              />
            </div>
          </SheetHeader>

          <div className="flex-1 overflow-hidden">
            <Tabs defaultValue="Reviewer" className="h-full flex flex-col">
              <TabsList className="w-full rounded-none border-b overflow-x-auto flex-nowrap justify-start">
                {LEADERBOARD_TABS.map((tab) => (
                  <TabsTrigger
                    key={tab}
                    value={tab}
                    className="flex-shrink-0"
                  >
                    {tab}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="Reviewer" className="flex-1 overflow-y-auto p-4 m-0">
                <div className="space-y-3">
                  {TOP_USERS.map((user, index) => (
                    <div
                      key={user.id}
                      className="flex items-center gap-3 p-3 bg-card rounded-lg border border-border"
                    >
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted">
                        {index < 3 ? (
                          <Medal className={`h-5 w-5 ${
                            index === 0 ? "text-yellow-500" :
                            index === 1 ? "text-gray-400" :
                            "text-amber-600"
                          }`} />
                        ) : (
                          <span className="font-semibold">#{user.rank}</span>
                        )}
                      </div>
                      
                      <div className="w-10 h-10 bg-muted rounded-full flex-shrink-0" />
                      
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">#{user.rank} {user.username}</p>
                        <p className="text-xs text-muted-foreground truncate">{user.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              {LEADERBOARD_TABS.slice(1).map((tab) => (
                <TabsContent key={tab} value={tab} className="flex-1 overflow-y-auto p-4 m-0">
                  <div className="space-y-3">
                    {TOP_USERS.map((user) => (
                      <div
                        key={user.id}
                        className="flex items-center gap-3 p-3 bg-card rounded-lg border border-border"
                      >
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted">
                          <span className="font-semibold">#{user.rank}</span>
                        </div>
                        
                        <div className="w-10 h-10 bg-muted rounded-full flex-shrink-0" />
                        
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm">#{user.rank} {user.username}</p>
                          <p className="text-xs text-muted-foreground truncate">{user.type}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};