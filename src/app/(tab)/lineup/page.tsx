import { BattingOrder } from "@/components/batting-order";
import Link from "next/link";

export default function Page() {
  return (
    <div>
      <BattingOrder />

      <div className="h-4 md:h-8" />

      <div className="flex justify-center items-center space-x-16">
        <Link
          className="flex items-center bg-home-navy hover:bg-primary-container md:px-8 rounded-sm w-full md:w-auto h-12 font-semibold text-on-primary text-center transition-colors"
          href="/roster"
        >
          Manage Roster
        </Link>
        <Link
          className="flex items-center bg-home-navy hover:bg-primary-container md:px-8 rounded-sm w-full md:w-auto h-12 font-semibold text-on-primary text-center transition-colors"
          href="/defense"
        >
          Manage Defense
        </Link>
      </div>
    </div>
  );
}
