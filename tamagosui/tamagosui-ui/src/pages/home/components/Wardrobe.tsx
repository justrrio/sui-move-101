import { useState } from "react"; // Tambahkan import ini

import {
  GlassesIcon,
  Loader2Icon,
  WarehouseIcon,
  BinocularsIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { CardFooter } from "@/components/ui/card";

import { UseMutateEquipAccessory } from "@/hooks/useMutateEquipAccessory";
import { useMutateMintAccessory } from "@/hooks/useMutateMintAccessory";
import { UseMutateUnequipAccessory } from "@/hooks/useMutateUnequipAccessory";
import { useQueryEquippedAccessory } from "@/hooks/useQueryEquippedAccessory";
import { useQueryOwnedAccessories } from "@/hooks/useQueryOwnedAccessories";

import type { PetStruct } from "@/types/Pet";

type WardrobeManagerProps = {
  pet: PetStruct;
  isAnyActionPending: boolean;
};

export function WardrobeManager({
  pet,
  isAnyActionPending,
}: WardrobeManagerProps) {
  // --- Hooks for Actions ---
  const { mutate: mutateMint, isPending: isMinting } = useMutateMintAccessory();
  const { mutate: mutateEquip, isPending: isEquipping } =
    UseMutateEquipAccessory();
  const { mutate: mutateUnequip, isPending: isUnequipping } =
    UseMutateUnequipAccessory();

  // --- Wardrobe Data Fetching Hooks ---
  const { data: ownedAccessories, isLoading: isLoadingAccessories } =
    useQueryOwnedAccessories();
  const { data: equippedAccessory, isLoading: isLoadingEquipped } =
    useQueryEquippedAccessory({ petId: pet.id });

  // A specific loading state for wardrobe actions to disable buttons.
  const isProcessingWardrobe = isMinting || isEquipping || isUnequipping;
  const isLoading = isLoadingAccessories || isLoadingEquipped;

  const [isWardrobe, setIsWardrobe] = useState(false);

  const handleMutateMint = (accessoryType: string) => {
    mutateMint({ type_name: accessoryType });
  };

  const renderContent = () => {
    // Priority 1: Handle the loading state first to prevent UI flicker.
    if (isLoading) {
      return (
        <p className="text-sm text-muted-foreground">Loading wardrobe...</p>
      );
    }

    // Check if wardrobe or store is selected
    if (!isWardrobe) {
      return (
        <>
          <div className="flex flex-col gap-3 w-full">
            <Button
              onClick={() => handleMutateMint("glasses")}
              disabled={isAnyActionPending || isProcessingWardrobe}
              className="w-full cursor-pointer bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 border-4 border-green-700 shadow-[4px_4px_0px_rgba(0,0,0,0.8)] font-bold text-white transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isMinting ? (
                <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <GlassesIcon className="mr-2 h-4 w-4" />
              )}{" "}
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
                <BinocularsIcon className="mr-2 h-4 w-4" />
              )}{" "}
              Mint Cool Cape
            </Button>
          </div>
        </>
      );
    }

    // Priority 2: Check if an accessory is currently equipped. If so, show the "Unequip" UI.
    if (equippedAccessory) {
      return (
        <div className="flex items-center justify-between w-full bg-gradient-to-r from-slate-600 to-slate-700 p-3 rounded border-4 border-slate-800 shadow-[2px_2px_0px_rgba(0,0,0,0.8)]">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={equippedAccessory.image_url}
                alt={equippedAccessory.name}
                className="w-12 h-12 rounded border-2 border-slate-400 bg-white p-1"
              />
            </div>
            <p className="text-sm font-semibold text-white drop-shadow-sm">
              Equipped:{" "}
              <strong className="text-yellow-300">
                {equippedAccessory.name}
              </strong>
            </p>
          </div>
          <Button
            className="cursor-pointer bg-gradient-to-r from-red-500 to-red-600 hover:from-red-400 hover:to-red-500 border-2 border-red-700 shadow-[2px_2px_0px_rgba(0,0,0,0.8)] font-bold text-white transform hover:scale-105 transition-all"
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
    // Priority 3: If nothing is equipped, check the user's wallet inventory.
    if (ownedAccessories && ownedAccessories.length > 0) {
      return (
        <div className="flex items-center justify-between w-full bg-gradient-to-r from-blue-600 to-indigo-700 p-3 rounded border-4 border-blue-800 shadow-[2px_2px_0px_rgba(0,0,0,0.8)]">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={ownedAccessories[0].image_url}
                alt={ownedAccessories[0].name}
                className="w-12 h-12 rounded border-2 border-slate-400 bg-white p-1"
              />
            </div>
            <p className="text-sm font-semibold text-white drop-shadow-sm">
              <strong className="text-yellow-300">
                {ownedAccessories[0].name}
              </strong>
            </p>
          </div>
          <Button
            className="cursor-pointer bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 border-2 border-green-700 shadow-[2px_2px_0px_rgba(0,0,0,0.8)] font-bold text-white transform hover:scale-105 transition-all"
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
    // Priority 4: If nothing is equipped and inventory is empty, show the "Mint" button.
    return (
      <>
        <p className="text-slate-600 font-semibold text-center px-4 py-2 bg-yellow-200 rounded border-2 border-yellow-400 shadow-[2px_2px_0px_rgba(0,0,0,0.3)]">
          🎮 Mint a new accessory for your pet!
        </p>
      </>
    );
  };

  return (
    <CardFooter className="flex-col items-start gap-4 border-t-4 border-slate-800 pt-4 bg-gradient-to-b from-slate-200/90 to-slate-300/90 relative">
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.2)_1px,transparent_0)] bg-[length:15px_15px]"></div>
      <div className="flex justify-between w-full relative z-10">
        <Button
          className={`font-bold flex items-center gap-2 mx-auto transition-all duration-300 border-4 shadow-[4px_4px_0px_rgba(0,0,0,0.8)] transform hover:scale-105 ${
            !isWardrobe
              ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white border-blue-700 hover:from-blue-400 hover:to-blue-500"
              : "bg-gradient-to-r from-slate-300 to-slate-400 text-slate-700 border-slate-500 hover:from-slate-200 hover:to-slate-300"
          }`}
          onClick={() => setIsWardrobe(false)}
        >
          <WarehouseIcon size={16} /> STORE
        </Button>
        <Button
          className={`font-bold flex items-center gap-2 mx-auto transition-all duration-300 border-4 shadow-[4px_4px_0px_rgba(0,0,0,0.8)] transform hover:scale-105 ${
            isWardrobe
              ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white border-purple-700 hover:from-purple-400 hover:to-purple-500"
              : "bg-gradient-to-r from-slate-300 to-slate-400 text-slate-700 border-slate-500 hover:from-slate-200 hover:to-slate-300"
          }`}
          onClick={() => setIsWardrobe(true)}
        >
          <WarehouseIcon size={16} /> WARDROBE
        </Button>
      </div>
      <div className="w-full text-center p-4 bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg border-4 border-slate-600 shadow-[4px_4px_0px_rgba(0,0,0,0.8)] min-h-[72px] flex items-center justify-center relative z-10">
        {renderContent()}
      </div>
    </CardFooter>
  );
}
