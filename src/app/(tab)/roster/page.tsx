"use client";

import { Roster } from "@/components/roster";
import { RosterContext } from "@/context/roster-context";
import { useContext } from "react";
import { useRouter } from "next/navigation";

export default function Page() {
  const { generateBattingOrder } = useContext(RosterContext);
  const router = useRouter();

  const handleGenerateLineup = () => {
    generateBattingOrder();

    // redirect to lineup page
    router.push("/lineup");
  };

  return (
    <div>
      <Roster />

      <div className="h-4 md:h-8" />

      <div className="flex">
        <button
          className="items-center bg-home-navy hover:bg-primary-container mx-auto md:px-8 rounded-sm w-full md:w-auto h-12 font-semibold text-on-primary text-center transition-colors"
          onClick={handleGenerateLineup}
        >
          Generate Lineup
        </button>
      </div>
    </div>
  );
}
