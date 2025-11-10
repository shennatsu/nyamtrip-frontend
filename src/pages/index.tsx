import { useState } from "react";
import { Header } from "@/components/Header";
import { SearchOverlay } from "@/components/overlays/SearchOverlay";
import { TokoOverlay } from "@/components/overlays/TokoOverlay";
import { TokoDrawer } from "@/components/overlays/TokoDrawer";
import { MenuOverlay } from "@/components/overlays/MenuOverlay";
import { LeaderboardOverlay } from "@/components/overlays/LeaderboardOverlay";
import { ProfileOverlay } from "@/components/overlays/ProfileOverlay";

const Index = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [tokoOpen, setTokoOpen] = useState(false);
  const [tokoDrawerOpen, setTokoDrawerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header
        onSearchClick={() => setSearchOpen(true)}
        onFilterClick={() => setTokoOpen(true)}
        onTokoClick={() => setMenuOpen(true)}
        onProfileClick={() => setProfileOpen(true)}
        onLeaderboardClick={() => setLeaderboardOpen(true)}
      />

      {/* Main Content Area - Will be map background later */}
      <main className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center text-muted-foreground">
          <p className="text-sm">Interactive map background akan ditambahkan di sini</p>
          <p className="text-xs mt-2">Gunakan icon di header untuk membuka overlay</p>
        </div>
      </main>

      {/* Overlays */}
      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onTokoClick={() => setTokoDrawerOpen(true)}
      />

      <TokoOverlay
        open={tokoOpen}
        onClose={() => setTokoOpen(false)}
        onMenuClick={() => setMenuOpen(true)}
      />

      <TokoDrawer
        open={tokoDrawerOpen}
        onClose={() => setTokoDrawerOpen(false)}
        onMenuClick={() => setMenuOpen(true)}
      />

      <MenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      <LeaderboardOverlay
        open={leaderboardOpen}
        onClose={() => setLeaderboardOpen(false)}
      />

      <ProfileOverlay
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
      />
    </div>
  );
};

export default Index;
