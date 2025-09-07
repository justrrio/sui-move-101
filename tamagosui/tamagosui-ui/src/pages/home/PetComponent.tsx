// PetComponent.tsx (Revisi untuk Menerapkan Warna)
import { useEffect, useState } from "react";
import {
  CoinsIcon,
  HeartIcon,
  StarIcon,
  Loader2Icon,
  BatteryIcon,
  DrumstickIcon,
  PlayIcon,
  BedIcon,
  BriefcaseIcon,
  ZapIcon,
  ChevronUpIcon,
  WarehouseIcon,
  ShirtIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { StatDisplay } from "./components/StatDisplay";
import { ActionButton } from "./components/ActionButton"; // Pastikan path ini benar
import WardrobeModal from "./components/WardrobeModal";

import { useMutateCheckAndLevelUp } from "@/hooks/useMutateCheckLevel";
import { useMutateFeedPet } from "@/hooks/useMutateFeedPet";
import { useMutateLetPetSleep } from "@/hooks/useMutateLetPetSleep";
import { useMutatePlayWithPet } from "@/hooks/useMutatePlayWithPet";
import { useMutateWakeUpPet } from "@/hooks/useMutateWakeUpPet";
import { useMutateWorkForCoins } from "@/hooks/useMutateWorkForCoins";
import { useQueryGameBalance } from "@/hooks/useQueryGameBalance";

import type { PetStruct } from "@/types/Pet";

type PetDashboardProps = {
  pet: PetStruct;
};

export default function PetComponent({ pet }: PetDashboardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: gameBalance, isLoading: isLoadingGameBalance } =
    useQueryGameBalance();

  const [displayStats, setDisplayStats] = useState(pet.stats);

  const { mutate: mutateFeedPet, isPending: isFeeding } = useMutateFeedPet();
  const { mutate: mutatePlayWithPet, isPending: isPlaying } =
    useMutatePlayWithPet();
  const { mutate: mutateWorkForCoins, isPending: isWorking } =
    useMutateWorkForCoins();
  const { mutate: mutateLetPetSleep, isPending: isSleeping } =
    useMutateLetPetSleep();
  const { mutate: mutateWakeUpPet, isPending: isWakingUp } =
    useMutateWakeUpPet();
  const { mutate: mutateLevelUp, isPending: isLevelingUp } =
    useMutateCheckAndLevelUp();

  useEffect(() => {
    setDisplayStats(pet.stats);
  }, [pet.stats]);

  useEffect(() => {
    if (pet.isSleeping && !isWakingUp && gameBalance) {
      const intervalId = setInterval(() => {
        setDisplayStats((prev) => {
          const energyPerSecond =
            1000 / Number(gameBalance.sleep_energy_gain_ms);
          const hungerLossPerSecond =
            1000 / Number(gameBalance.sleep_hunger_loss_ms);
          const happinessLossPerSecond =
            1000 / Number(gameBalance.sleep_happiness_loss_ms);

          return {
            energy: Math.min(
              gameBalance.max_stat,
              prev.energy + energyPerSecond
            ),
            hunger: Math.max(0, prev.hunger - hungerLossPerSecond),
            happiness: Math.max(0, prev.happiness - happinessLossPerSecond),
          };
        });
      }, 1000);
      return () => clearInterval(intervalId);
    }
  }, [pet.isSleeping, isWakingUp, gameBalance]);

  if (isLoadingGameBalance || !gameBalance)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <h1 className="text-2xl">Loading Game Rules...</h1>
      </div>
    );

  const isAnyActionPending =
    isFeeding || isPlaying || isSleeping || isWorking || isLevelingUp;

  const canFeed =
    !pet.isSleeping &&
    pet.stats.hunger < gameBalance.max_stat &&
    pet.game_data.coins >= Number(gameBalance.feed_coins_cost);
  const canPlay =
    !pet.isSleeping &&
    pet.stats.energy >= gameBalance.play_energy_loss &&
    pet.stats.hunger >= gameBalance.play_hunger_loss;
  const canWork =
    !pet.isSleeping &&
    pet.stats.energy >= gameBalance.work_energy_loss &&
    pet.stats.happiness >= gameBalance.work_happiness_loss &&
    pet.stats.hunger >= gameBalance.work_hunger_loss;
  const canLevelUp =
    !pet.isSleeping &&
    pet.game_data.experience >=
      pet.game_data.level * Number(gameBalance.exp_per_level);

  return (
    <TooltipProvider>
      <div className="relative w-full max-w-sm">
        {/* Desain "Tali" Nametag */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-8 bg-gray-400 rounded-t-lg z-0 flex justify-center items-center">
          <div className="w-10 h-4 bg-gray-300 rounded-full border border-gray-500"></div>
        </div>

        <Card className="w-full max-w-sm overflow-hidden border-4 border-slate-800 bg-gradient-to-br from-slate-200 to-slate-300 shadow-[8px_8px_0px_rgba(0,0,0,0.8)] relative z-10 pt-4">
          {" "}
          {/* Menambahkan padding-top untuk "tali" */}
          {/* Tombol mengapung untuk Store & Wardrobe */}
          <div className="absolute top-3 right-3 z-10 flex gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="icon"
                  onClick={() => setIsModalOpen(true)}
                  className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 text-white border-2 border-blue-700 hover:from-blue-400 hover:to-blue-500 shadow-[2px_2px_0px_rgba(0,0,0,0.8)] transform hover:scale-110 transition-all"
                >
                  <WarehouseIcon className="w-5 h-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Store</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="icon"
                  onClick={() => setIsModalOpen(true)}
                  className="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 text-white border-2 border-purple-700 hover:from-purple-400 hover:to-purple-500 shadow-[2px_2px_0px_rgba(0,0,0,0.8)] transform hover:scale-110 transition-all"
                >
                  <ShirtIcon className="w-5 h-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Wardrobe</p>
              </TooltipContent>
            </Tooltip>
          </div>
          <CardContent className="p-4 space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 p-1.5 bg-white rounded-lg border-4 border-slate-800 shadow-[4px_4px_0px_rgba(0,0,0,0.8)]">
                <img
                  src={pet.image_url}
                  alt={pet.name}
                  className="w-24 h-24 rounded border-2 border-slate-400 object-cover"
                />
              </div>
              <div className="flex-grow">
                <h1 className="text-4xl font-bold text-slate-800 drop-shadow-[2px_2px_0px_rgba(0,0,0,0.2)]">
                  {pet.name}
                </h1>
                <p className="font-semibold text-yellow-600 text-lg drop-shadow-[1px_1px_0px_rgba(0,0,0,0.2)]">
                  Level {pet.game_data.level}
                </p>
              </div>
            </div>

            <div className="space-y-3 bg-slate-100/80 p-3 rounded-lg border-2 border-slate-300 shadow-inner">
              <div className="flex justify-around items-center text-lg">
                <Tooltip>
                  <TooltipTrigger className="flex items-center gap-2 text-yellow-600 font-bold">
                    <CoinsIcon className="w-5 h-5" />
                    <span>{pet.game_data.coins}</span>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Coins</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger className="flex items-center gap-2 text-purple-600 font-bold">
                    <span>{pet.game_data.experience}</span>
                    <StarIcon className="w-5 h-5" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Experience (XP)</p>
                  </TooltipContent>
                </Tooltip>
              </div>

              <div className="space-y-2">
                <StatDisplay
                  icon={<BatteryIcon className="text-green-500" />}
                  label="Energy"
                  value={displayStats.energy}
                />
                <StatDisplay
                  icon={<HeartIcon className="text-pink-500" />}
                  label="Happiness"
                  value={displayStats.happiness}
                />
                <StatDisplay
                  icon={<DrumstickIcon className="text-orange-500" />}
                  label="Hunger"
                  value={displayStats.hunger}
                />
              </div>
            </div>

            {/* Grup Tombol Aksi dengan Warna Baru */}
            <div className="space-y-3">
              <Button
                onClick={() => mutateLevelUp({ petId: pet.id })}
                disabled={!canLevelUp || isAnyActionPending}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 border-4 border-green-700 shadow-[4px_4px_0px_rgba(0,0,0,0.8)] font-bold text-white transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isLevelingUp ? (
                  <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <ChevronUpIcon className="mr-2 h-4 w-4" />
                )}
                Level Up!
              </Button>

              <div className="grid grid-cols-2 gap-3">
                <ActionButton
                  onClick={() => mutateFeedPet({ petId: pet.id })}
                  disabled={!canFeed || isAnyActionPending}
                  isPending={isFeeding}
                  label="Feed"
                  icon={<DrumstickIcon />}
                  colorScheme="red" // Terapkan warna merah
                />
                <ActionButton
                  onClick={() => mutatePlayWithPet({ petId: pet.id })}
                  disabled={!canPlay || isAnyActionPending}
                  isPending={isPlaying}
                  label="Play"
                  icon={<PlayIcon />}
                  colorScheme="pink" // Terapkan warna pink
                />
              </div>

              <ActionButton
                onClick={() => mutateWorkForCoins({ petId: pet.id })}
                disabled={!canWork || isAnyActionPending}
                isPending={isWorking}
                label="Work"
                icon={<BriefcaseIcon />}
                colorScheme="yellow" // Terapkan warna kuning
              />

              {pet.isSleeping ? (
                <Button
                  onClick={() => mutateWakeUpPet({ petId: pet.id })}
                  disabled={isWakingUp}
                  className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 border-4 border-yellow-700 shadow-[4px_4px_0px_rgba(0,0,0,0.8)] font-bold text-white transform hover:scale-105 transition-all"
                >
                  {isWakingUp ? (
                    <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <ZapIcon className="mr-2 h-4 w-4" />
                  )}{" "}
                  Wake Up!
                </Button>
              ) : (
                <Button
                  onClick={() => mutateLetPetSleep({ petId: pet.id })}
                  disabled={isAnyActionPending}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-600 border-4 border-blue-800 shadow-[4px_4px_0px_rgba(0,0,0,0.8)] font-bold text-white transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {isSleeping ? (
                    <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <BedIcon className="mr-2 h-4 w-4" />
                  )}{" "}
                  Sleep
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <WardrobeModal
          pet={pet}
          isAnyActionPending={isAnyActionPending}
          isOpen={isModalOpen}
          onOpenChange={setIsModalOpen}
        />
      </div>
    </TooltipProvider>
  );
}
