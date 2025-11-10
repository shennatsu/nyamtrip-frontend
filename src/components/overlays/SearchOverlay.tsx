import { Sheet, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Search, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  onTokoClick: () => void;
}

const SAMPLE_SHOPS = [
  { id: 1, name: "Nama Toko", category: "Kategori", favorite: true },
  { id: 2, name: "Nama Toko", category: "Kategori", favorite: false },
  { id: 3, name: "Nama Toko", category: "Kategori", favorite: false },
  { id: 4, name: "Nama Toko", category: "Kategori", favorite: false },
  { id: 5, name: "Nama Toko", category: "Kategori", favorite: false },
  { id: 6, name: "Nama Toko", category: "Kategori", favorite: false },
];

export const SearchOverlay = ({ open, onClose, onTokoClick }: SearchOverlayProps) => {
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
            <h3 className="text-sm font-medium mb-4">Searching</h3>
            <div className="space-y-3">
              {SAMPLE_SHOPS.map((shop) => (
                <div
                  key={shop.id}
                  onClick={() => {
                    onTokoClick();
                    onClose();
                  }}
                  className="flex items-start gap-3 p-3 bg-card rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 bg-muted rounded-lg flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-sm">{shop.name}</p>
                        <p className="text-xs text-muted-foreground">{shop.category}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 -mt-1"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            shop.favorite ? "fill-yellow-400 text-yellow-400" : ""
                          }`}
                        />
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
