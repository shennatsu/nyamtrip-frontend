import { Sheet, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Search, Star, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TokoOverlayProps {
  open: boolean;
  onClose: () => void;
  onMenuClick: () => void;
}

const SAMPLE_ITEMS = [
  { id: 1, name: "Nama Toko", category: "Kategori", favorite: false },
  { id: 2, name: "Nama Toko", category: "Kategori", favorite: false },
];

export const TokoOverlay = ({ open, onClose, onMenuClick }: TokoOverlayProps) => {
  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="left" className="w-full sm:w-[400px] p-0">
        <div className="h-full flex flex-col bg-background">
          <SheetHeader className="p-4 border-b border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Hinzu! search text"
                className="pl-10 bg-secondary border-0"
              />
            </div>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto p-4">
            <h3 className="text-sm font-medium mb-4">Toko</h3>
            
            {/* Toko Info */}
            <div 
              onClick={() => {
                onMenuClick();
                onClose();
              }}
              className="mb-4 p-4 bg-card rounded-lg border border-border cursor-pointer hover:border-accent transition-colors"
            >
              <div className="flex gap-3 mb-3">
                <div className="w-24 h-24 bg-muted rounded-lg flex-shrink-0" />
                <div className="w-20 h-24 bg-muted rounded-lg flex-shrink-0" />
              </div>
              
              <div className="flex items-center gap-2 mb-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <MapPin className="h-3 w-3 mr-1" />
                  Lokasi
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Phone className="h-3 w-3 mr-1" />
                  Kontak
                </Button>
              </div>
              
              <div className="text-sm text-muted-foreground">
                Click to view menu
              </div>
            </div>

            {/* Favorite Items */}
            <div className="space-y-3">
              {SAMPLE_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3 p-3 bg-card rounded-lg border border-border"
                >
                  <div className="w-12 h-12 bg-muted rounded-lg flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.category}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 -mt-1"
                      >
                        <Star className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
