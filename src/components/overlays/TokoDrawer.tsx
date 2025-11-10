import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TokoDrawerProps {
  open: boolean;
  onClose: () => void;
  onMenuClick: () => void;
}

export const TokoDrawer = ({ open, onClose, onMenuClick }: TokoDrawerProps) => {
  return (
    <Drawer open={open} onOpenChange={onClose}>
      <DrawerContent className="max-h-[85vh]">
        <div className="mx-auto w-full max-w-md">
          <DrawerHeader>
            <DrawerTitle className="text-center">Nama Toko</DrawerTitle>
          </DrawerHeader>
          
          <div className="p-4 overflow-y-auto">
            {/* Store Images */}
            <div 
              onClick={() => {
                onMenuClick();
                onClose();
              }}
              className="mb-4 cursor-pointer"
            >
              <div className="flex gap-3 mb-3">
                <div className="w-32 h-32 bg-muted rounded-lg flex-shrink-0" />
                <div className="w-24 h-32 bg-muted rounded-lg flex-shrink-0" />
              </div>
              
              <div className="flex items-center gap-2 mb-3">
                <Button variant="outline" size="sm" className="flex-1">
                  <MapPin className="h-3 w-3 mr-1" />
                  Lokasi
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Phone className="h-3 w-3 mr-1" />
                  Kontak
                </Button>
              </div>
              
              <p className="text-sm text-muted-foreground text-center">
                Tap untuk lihat menu
              </p>
            </div>

            {/* Additional Info */}
            <div className="space-y-3 pb-4">
              <div className="p-3 bg-card rounded-lg border border-border">
                <p className="text-sm font-medium mb-1">Kategori</p>
                <p className="text-xs text-muted-foreground">Makanan & Minuman</p>
              </div>
              <div className="p-3 bg-card rounded-lg border border-border">
                <p className="text-sm font-medium mb-1">Jam Buka</p>
                <p className="text-xs text-muted-foreground">08:00 - 22:00</p>
              </div>
            </div>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
};
