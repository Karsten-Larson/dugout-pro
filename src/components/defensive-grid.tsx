import { defensiveRows } from "@/data/lineup";
import { AssignmentCell } from "./lineup/lineup-components";

export function DefensiveGrid() {
  return (
    <section className="space-y-4 bg-surface-container-lowest shadow-[0_16px_32px_rgba(4,22,47,0.06)] p-5 border border-border-subtle rounded-[4px]">
      <div>
        <h2
          className="font-bold text-[24px] text-text-main leading-tight"
          style={{ fontFamily: "var(--font-archivo-narrow)" }}
        >
          Defensive Grid
        </h2>
      </div>

      <div className="bg-surface-container-low border border-border-subtle rounded-[4px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-separate border-spacing-0">
            <thead>
              <tr className="bg-home-navy text-on-primary">
                <th className="left-0 z-10 sticky bg-home-navy px-4 py-3 border-home-navy border-b font-semibold text-[12px] text-left uppercase tracking-[0.18em]">
                  Position
                </th>
                <th className="px-4 py-3 border-home-navy border-b font-semibold text-[12px] text-center uppercase tracking-[0.18em]">
                  Inning 1
                </th>
                <th className="px-4 py-3 border-home-navy border-b font-semibold text-[12px] text-center uppercase tracking-[0.18em]">
                  Inning 2
                </th>
                <th className="px-4 py-3 border-home-navy border-b font-semibold text-[12px] text-center uppercase tracking-[0.18em]">
                  Inning 3
                </th>
              </tr>
            </thead>
            <tbody>
              {defensiveRows.map((row) => (
                <tr
                  key={row.position}
                  className={
                    row.bench ? "bg-surface-container-low" : "bg-surface"
                  }
                >
                  <th
                    scope="row"
                    className={`sticky left-0 z-10 border-b border-border-subtle px-4 py-3 text-left text-[13px] font-semibold uppercase tracking-[0.16em] ${
                      row.bench ? "bg-surface-container-low" : "bg-surface"
                    }`}
                  >
                    {row.position}
                  </th>
                  {row.innings.map((value, index) => (
                    <td
                      key={`${row.position}-${value}-${index}`}
                      className="px-4 py-3 border-border-subtle border-b text-center"
                    >
                      <AssignmentCell value={value} bench={row.bench} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
