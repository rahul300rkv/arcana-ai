export interface InfoItem {
  label: string;
  value: string;
}

/** Unified hairline key/value grid used for card correspondences and lucky attributes. */
export function InfoGrid({ items, columns = 3 }: { items: InfoItem[]; columns?: 2 | 3 }) {
  if (items.length === 0) return null;
  const total = items.length;
  const colsLg = columns === 2 ? 2 : 3;

  return (
    <dl
      className={`rounded-2xl liquid-chrome-card overflow-hidden grid ${
        columns === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-2 lg:grid-cols-3"
      }`}
    >
      {items.map((item, idx) => {
        const isLast = idx === total - 1;
        const smLastRowStart = total - ((total % 2) || 2);
        const lgLastRowStart = total - ((total % colsLg) || colsLg);

        const borderClasses =
          columns === 2
            ? [
                !isLast ? "border-b" : "",
                idx < smLastRowStart ? "sm:border-b" : "sm:border-b-0",
                idx % 2 === 0 ? "sm:border-r" : "sm:border-r-0",
              ]
            : [
                idx < smLastRowStart ? "border-b" : "border-b-0",
                idx < lgLastRowStart ? "lg:border-b" : "lg:border-b-0",
                idx % 2 === 0 ? "border-r" : "border-r-0",
                idx % 3 !== 2 ? "lg:border-r" : "lg:border-r-0",
              ];

        return (
          <div
            key={item.label}
            className={`p-4 sm:p-5 border-[#f5e7d0]/15 ${borderClasses.join(" ")}`}
          >
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ead9c3]">
              {item.label}
            </dt>
            <dd className="mt-1.5 text-sm font-semibold text-[#faf2e4]">{item.value}</dd>
          </div>
        );
      })}
    </dl>
  );
}
