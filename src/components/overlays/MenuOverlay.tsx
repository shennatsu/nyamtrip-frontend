import { Sheet, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Search, Star } from "lucide-react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { Button } from "@/components/ui/button";

// Tabs setup (bisa kamu pindah ke file `ui/tabs.tsx` kalau mau reuse)
export const Tabs = TabsPrimitive.Root;
export const TabsList = TabsPrimitive.List;
export const TabsTrigger = TabsPrimitive.Trigger;
export const TabsContent = TabsPrimitive.Content;

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
}

const MENU_CATEGORIES = ["Menu", "Reels", "Review"];

const SIGNATURE_FOODS = [
  { id: 1, name: "Item 1" },
  { id: 2, name: "Item 2" },
  { id: 3, name: "Item 3" },
];

// Opsi B → looping otomatis kategori makanan
const FOOD_CATEGORIES = [
  { title: "Signature/Favourite", items: SIGNATURE_FOODS },
  { title: "Sehat/Jajanan", items: SIGNATURE_FOODS },
  { title: "Food", items: SIGNATURE_FOODS },
  { title: "Drink", items: SIGNATURE_FOODS },
];

export const MenuOverlay = ({ open, onClose }: MenuOverlayProps) => {
  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:w-[500px] p-0">
        <div className="h-full flex flex-col bg-background">
          {/* Header */}
          <SheetHeader className="p-4 border-b border-border">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-muted rounded-lg flex-shrink-0" />
              <div>
                <p className="font-semibold">Nama Toko</p>
                <p className="text-xs text-muted-foreground">Rating</p>
              </div>
              <Button variant="ghost" size="icon" className="ml-auto">
                <Star className="h-5 w-5" />
              </Button>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Hinzu! search text"
                className="pl-10 bg-secondary border-0"
              />
            </div>
          </SheetHeader>

          {/* Tabs */}
          <div className="flex-1 overflow-hidden">
            <Tabs defaultValue="Menu" className="h-full flex flex-col">
              {/* Tabs Menu */}
              <TabsList className="w-full rounded-none border-b">
                {MENU_CATEGORIES.map((category) => (
                  <TabsTrigger key={category} value={category} className="flex-1">
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>

              {/* Tab: Menu */}
              <TabsContent value="Menu" className="flex-1 overflow-y-auto p-4 m-0">
                {FOOD_CATEGORIES.map(({ title, items }) => (
                  <div key={title} className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold">{title}</h3>
                      <span className="text-xs text-muted-foreground">
                        {items.length} items
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className="aspect-square bg-muted rounded-lg flex items-center justify-center text-xs text-muted-foreground"
                        >
                          {item.name}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </TabsContent>

              {/* Tab: Reels */}
              <TabsContent value="Reels" className="flex-1 overflow-y-auto p-4 m-0">
                <div className="grid grid-cols-2 gap-3">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="aspect-[9/16] bg-muted rounded-lg" />
                  ))}
                </div>
              </TabsContent>

              {/* Tab: Review */}
              <TabsContent value="Review" className="flex-1 overflow-y-auto p-4 m-0">
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="p-4 bg-card rounded-lg border border-border">
                      <p className="text-sm mb-2">Review content here...</p>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-muted rounded-full" />
                        <span className="text-xs text-muted-foreground">
                          Username
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1">
                Lokasi
              </Button>
              <Button variant="outline" className="flex-1">
                Kontak
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
