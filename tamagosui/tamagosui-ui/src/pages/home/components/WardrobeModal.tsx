// src/components/WardrobeModal.tsx

import { useState } from "react";
import {
  GlassesIcon,
  Loader2Icon,
  WarehouseIcon,
  ShirtIcon, // Mengganti BinocularsIcon agar lebih relevan dengan "Cape"
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { useMutateMintAccessory } from "@/hooks/useMutateMintAccessory";
import { UseMutateEquipAccessory } from "@/hooks/useMutateEquipAccessory";
import { UseMutateUnequipAccessory } from "@/hooks/useMutateUnequipAccessory";
import { useQueryOwnedAccessories } from "@/hooks/useQueryOwnedAccessories";
import { useQueryEquippedAccessory } from "@/hooks/useQueryEquippedAccessory";

import type { PetStruct } from "@/types/Pet";

type WardrobeModalProps = {
  pet: PetStruct;
  isAnyActionPending: boolean;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

// --- Penjelasan ---
// Kita memindahkan semua logic dari WardrobeManager ke sini.
// Komponen ini sekarang menerima props `isOpen` dan `onOpenChange` untuk dikontrol dari luar (halaman utama).

export default function WardrobeModal({
  pet,
  isAnyActionPending,
  isOpen,
  onOpenChange,
}: WardrobeModalProps) {
  const [activeTab, setActiveTab] = useState<"store" | "wardrobe">("store");

  // --- Hooks (sama seperti sebelumnya) ---
  const { mutate: mutateMint, isPending: isMinting } = useMutateMintAccessory();
  const { mutate: mutateEquip, isPending: isEquipping } =
    UseMutateEquipAccessory();
  const { mutate: mutateUnequip, isPending: isUnequipping } =
    UseMutateUnequipAccessory();

  const { data: ownedAccessories, isLoading: isLoadingAccessories } =
    useQueryOwnedAccessories();
  const { data: equippedAccessory, isLoading: isLoadingEquipped } =
    useQueryEquippedAccessory({ petId: pet.id });

  const isProcessingWardrobe = isMinting || isEquipping || isUnequipping;
  const isLoading = isLoadingAccessories || isLoadingEquipped;

  const handleMutateMint = (accessoryType: string) => {
    mutateMint({ type_name: accessoryType });
  };

  const renderStoreContent = () => (
    <div className="flex flex-col gap-4 w-full pt-4">
      <Button
        onClick={() => handleMutateMint("glasses")}
        disabled={isAnyActionPending || isProcessingWardrobe}
        className="w-full cursor-pointer bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 border-4 border-green-700 shadow-[4px_4px_0px_rgba(0,0,0,0.8)] font-bold text-white transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        {isMinting ? (
          <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <GlassesIcon className="mr-2 h-4 w-4" />
        )}
        Mint Cool Glasses
      </Button>
      <Button
        onClick={() => handleMutateMint("cape")}
        disabled={isAnyActionPending || isProcessingWardrobe}
        className="w-full cursor-pointer bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-400 hover:to-rose-500 border-4 border-red-700 shadow-[4px_4px_0px_rgba(0,0,0,0.8)] font-bold text-white transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        {isMinting ? (
          <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <ShirtIcon className="mr-2 h-4 w-4" />
        )}
        Mint Cool Cape
      </Button>
    </div>
  );

  const renderWardrobeContent = () => {
    if (isLoading) {
      return (
        <p className="text-sm text-center text-slate-500">
          Loading wardrobe...
        </p>
      );
    }
    if (equippedAccessory) {
      return (
        <div className="flex items-center justify-between w-full bg-slate-100 p-3 rounded-lg border-2 border-slate-400 shadow-inner">
          <div className="flex items-center gap-3">
            <img
              src={equippedAccessory.image_url}
              alt={equippedAccessory.name}
              className="w-12 h-12 rounded border-2 border-slate-300 bg-white p-1"
            />
            <p className="text-sm font-semibold text-slate-700">
              Equipped:{" "}
              <strong className="text-purple-600">
                {equippedAccessory.name}
              </strong>
            </p>
          </div>
          <Button
            className="cursor-pointer bg-red-500 hover:bg-red-600 border-2 border-red-700 shadow-md font-bold text-white transform hover:scale-105 transition-all"
            onClick={() => mutateUnequip({ petId: pet.id })}
            disabled={isAnyActionPending || isProcessingWardrobe}
            size="sm"
          >
            {isUnequipping && (
              <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
            )}{" "}
            Unequip
          </Button>
        </div>
      );
    }
    if (ownedAccessories && ownedAccessories.length > 0) {
      // Note: This logic only shows the first accessory. A better UI would be a carousel or grid.
      return (
        <div className="flex items-center justify-between w-full bg-slate-100 p-3 rounded-lg border-2 border-slate-400 shadow-inner">
          <div className="flex items-center gap-3">
            <img
              src={ownedAccessories[0].image_url}
              alt={ownedAccessories[0].name}
              className="w-12 h-12 rounded border-2 border-slate-300 bg-white p-1"
            />
            <p className="text-sm font-semibold text-slate-700">
              In Wardrobe:{" "}
              <strong className="text-blue-600">
                {ownedAccessories[0].name}
              </strong>
            </p>
          </div>
          <Button
            className="cursor-pointer bg-green-500 hover:bg-green-600 border-2 border-green-700 shadow-md font-bold text-white transform hover:scale-105 transition-all"
            onClick={() =>
              mutateEquip({
                petId: pet.id,
                accessoryId: ownedAccessories[0].id.id,
              })
            }
            disabled={isAnyActionPending || isProcessingWardrobe}
            size="sm"
          >
            {isEquipping && (
              <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
            )}{" "}
            Equip
          </Button>
        </div>
      );
    }
    return (
      <p className="text-slate-600 font-semibold text-center px-4 py-6 bg-yellow-100 rounded-lg border-2 border-yellow-300">
        You don't own any accessories yet. Visit the Store to mint one!
      </p>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-slate-200 border-4 border-slate-800 shadow-[8px_8px_0px_rgba(0,0,0,0.8)]">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-center text-slate-800 drop-shadow-sm">
            Store & Wardrobe
          </DialogTitle>
          <DialogDescription className="text-center text-slate-600">
            Mint new accessories or equip the ones you own.
          </DialogDescription>
        </DialogHeader>

        {/* Tab Buttons */}
        <div className="flex justify-center gap-4 w-full p-1 bg-slate-300/80 rounded-lg border-2 border-slate-400">
          <Button
            onClick={() => setActiveTab("store")}
            className={`w-full font-bold transition-all ${
              activeTab === "store"
                ? "bg-blue-500 text-white border-blue-700 shadow-md"
                : "bg-slate-200 text-slate-600"
            }`}
          >
            <WarehouseIcon size={16} className="mr-2" /> STORE
          </Button>
          <Button
            onClick={() => setActiveTab("wardrobe")}
            className={`w-full font-bold transition-all ${
              activeTab === "wardrobe"
                ? "bg-purple-500 text-white border-purple-700 shadow-md"
                : "bg-slate-200 text-slate-600"
            }`}
          >
            <ShirtIcon size={16} className="mr-2" /> WARDROBE
          </Button>
        </div>

        {/* Content Area */}
        <div className="min-h-[150px] flex items-center justify-center p-4 bg-white/50 rounded-lg border-2 border-slate-400 shadow-inner">
          {activeTab === "store"
            ? renderStoreContent()
            : renderWardrobeContent()}
        </div>
      </DialogContent>
    </Dialog>
  );
}
