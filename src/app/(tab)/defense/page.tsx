import { DefensiveGrid } from "@/components/defensive-grid";
import { PlayingTime } from "@/components/playing-time";
import { FieldView } from "@/components/field-view";

export default function Page() {
  return (
    <div className="space-y-6">
      <FieldView />
      <DefensiveGrid />
      <PlayingTime />
    </div>
  );
}
