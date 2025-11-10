import { Sheet, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { User, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ProfileOverlayProps {
  open: boolean;
  onClose: () => void;
}

export const ProfileOverlay = ({ open, onClose }: ProfileOverlayProps) => {
  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:w-[400px] p-0">
        <div className="h-full flex flex-col bg-background">
          <SheetHeader className="p-4 border-b border-border">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold">Profile</h2>
              <Button variant="ghost" size="icon" className="ml-auto">
                <Settings className="h-5 w-5" />
              </Button>
            </div>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto p-4">
            <div className="flex flex-col items-center mb-6">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-3">
                <User className="h-12 w-12 text-muted-foreground" />
              </div>
              <Button variant="outline" size="sm">
                Change Photo
              </Button>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Username</Label>
                <Input placeholder="Enter username" />
              </div>

              <div className="space-y-2">
                <Label>Login</Label>
                <Input placeholder="Email or phone" />
              </div>

              <div className="space-y-2">
                <Label>Badge</Label>
                <div className="flex flex-wrap gap-2">
                  <div className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
                    Food Lover
                  </div>
                  <div className="px-3 py-1 bg-secondary rounded-full text-sm">
                    Reviewer
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Favourite</Label>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="aspect-square bg-muted rounded-lg" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-border">
            <Button className="w-full">Save Changes</Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
