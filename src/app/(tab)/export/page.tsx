"use client";

export default function Page() {
  return (
    <div className="bg-surface p-4 rounded-lg">
      <h1
        className="font-bold text-[24px] text-text-main leading-tight"
        style={{ fontFamily: "var(--font-archivo-narrow)" }}
      >
        Export
      </h1>
      <p className="mt-2 text-[15px] text-on-surface-variant leading-6">
        Export your roster and batting order as JSON to share with others or use
        in other applications.
      </p>
      <button
        type="button"
        onClick={() => {
          const data = {
            roster: JSON.parse(localStorage.getItem("roster") || "[]"),
            battingOrder: JSON.parse(
              localStorage.getItem("battingOrder") || "[]",
            ),
          };
          const blob = new Blob([JSON.stringify(data, null, 2)], {
            type: "application/json",
          });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "lineup-export.json";
          a.click();
          URL.revokeObjectURL(url);
        }}
        className="inline-flex justify-center items-center gap-2 bg-home-navy hover:bg-primary-container mt-4 px-4 rounded-sm w-full md:w-auto h-12 font-semibold text-on-primary transition-colors"
      >
        <span
          className="text-[20px] material-symbols-outlined"
          aria-hidden="true"
        >
          download
        </span>
        Export Lineup
      </button>
    </div>
  );
}
