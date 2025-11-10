import { Menu, Search, Store, User, Trophy, Film } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onSearchClick: () => void;
  onFilterClick: () => void;
  onTokoClick: () => void;
  onProfileClick: () => void;
  onLeaderboardClick: () => void;
}

export const Header = ({
  onSearchClick,
  onFilterClick,
  onTokoClick,
  onProfileClick,
  onLeaderboardClick,
}: HeaderProps) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-card border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={onSearchClick}
          >
            <Menu className="h-5 w-5" />
          </Button>
          
          <div 
            className="flex-1 max-w-md bg-secondary rounded-full px-4 py-2 flex items-center gap-2 cursor-pointer hover:bg-secondary/80 transition-colors"
            onClick={onSearchClick}
          >
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Hinzu! search text"
              className="bg-transparent border-none outline-none text-sm flex-1"
              readOnly
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={onFilterClick}
          >
            <Store className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={onTokoClick}
          >
            <Film className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={onLeaderboardClick}
          >
            <Trophy className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={onProfileClick}
          >
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};
