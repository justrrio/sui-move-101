// index.tsx (Refactored)
import { useQueryOwnedPet } from "@/hooks/useQueryOwnedPet";
import { useCurrentAccount } from "@mysten/dapp-kit";

import AdoptComponent from "./AdoptComponent";
import PetComponent from "./PetComponent";
import Header from "@/components/Header";
// Tidak perlu lagi import useState, WardrobeModal, Button, atau ikon di sini

export default function HomePage() {
  const currentAccount = useCurrentAccount();
  const { data: ownedPet, isPending: isOwnedPetLoading } = useQueryOwnedPet();

  // State dan tombol untuk modal telah dipindahkan ke PetComponent

  const renderContent = () => {
    if (!currentAccount) {
      return (
        <div className="text-center p-8 border-4 border-primary bg-background shadow-[8px_8px_0px_#000]">
          <h2 className="text-4xl uppercase">Please Connect Wallet</h2>
        </div>
      );
    }

    if (isOwnedPetLoading) {
      return (
        <div className="text-center p-8 border-4 border-primary bg-background shadow-[8px_8px_0px_#000]">
          <h2 className="text-4xl uppercase">Loading Pet...</h2>
        </div>
      );
    }

    if (ownedPet) {
      // Cukup render PetComponent. Semua logika terkait pet ada di dalamnya.
      return <PetComponent pet={ownedPet} />;
    }

    return <AdoptComponent />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <Header />
      <main className="flex-grow flex items-center justify-center p-4 pt-24">
        {renderContent()}
      </main>
    </div>
  );
}
