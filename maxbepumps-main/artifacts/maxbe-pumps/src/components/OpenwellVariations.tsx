const openwellColumns = [
  "SL.NO",
  "MODEL",
  "KW",
  "HP",
  "PIPE SIZE IN INCHES",
  "SUCTION TO DELIVERY",
];

const openwellRows = [
  ["1", "MHW", "0.37", "0.5", '1"X1"', "80 FT"],
  ["2", "MHW", "0.75", "1", '1"X1"', "100 FT"],
  ["3", "MHW", "1.5", "2", '2"X2"', "75 FT"],
  ["4", "MHW", "1.5", "2 (CI)", '2"X2"', "75 FT"],
];

const horizontalOpenwellVariation = {
  title: "C.I. BODY HEAVY TYPE",
  subtitle: "C.I. BODY HEAVY TYPE",
  image: "/images/monoblock/horizontal-monoblock.jpg",
  imageAlt: "MAXBEE Single Phase Horizontal Monoblock Pump",
  columns: [
    "SL.NO",
    "MODEL",
    "KW",
    "HP",
    "PIPE SIZE IN INCHES",
    "SUCTION TO DELIVERY",
  ],
  rows: [
    ["1", "MHOW", "2.2", "3", '2" × 2"', "75 FT"],
    ["2", "MHOW", "2.2", "3", '2.5" × 2"', "75 FT"],
    ["3", "MHOW", "2.2", "3", '3" × 2.5"', "75 FT"],
    ["4", "MHOW", "2.2", "3", '4" × 3"', "75 FT"],
    ["5", "MHOW", "3.7", "5", '2" × 2"', "100 FT"],
    ["6", "MHOW", "3.7", "5", '2.5" × 2"', "75 FT"],
    ["7", "MHOW", "3.7", "5", '3" × 2.5"', "50 FT"],
    ["8", "MHOW", "3.7", "5", '4" × 3"', "50 FT"],
    ["9", "MHOW", "5.5", "7.5", '2.5" × 2"', "125 FT"],
    ["10", "MHOW", "5.5", "7.5", '3" × 2.5"', "100 FT"],
    ["11", "MHOW", "5.5", "7.5", '4" × 3"', "75 FT"],
    ["12", "MHOW", "7.5", "10", '2" × 2"', "150 FT"],
    ["13", "MHOW", "7.5", "10", '2.5" × 2"', "150 FT"],
    ["14", "MHOW", "7.5", "10", '3" × 2.5"', "120 FT"],
    ["15", "MHOW", "7.5", "10", '4" × 3"', "90 FT"],
    ["16", "MHOW", "7.5", "10", '4" × 4"', "90 FT"],
  ],
};

export function OpenwellVariationsSection({
  showHeader = true,
  showMovedSlide = false,
}: {
  showHeader?: boolean;
  showMovedSlide?: boolean;
}) {
  const variation = showMovedSlide
    ? horizontalOpenwellVariation
    : {
        title: "Single Phase Openwell 230 Voltage",
        subtitle: "Single Phase Openwell · 230 Voltage",
        image: "/images/openwell/openwell-submersible.jpg",
        imageAlt: "MAXBEE Single Phase Openwell Submersible Pump",
        columns: openwellColumns,
        rows: openwellRows,
      };
  return (
    <section
      className="monoblock-variations openwell-variations"
      aria-labelledby={showHeader ? "openwell-variations-title" : undefined}
    >
      {showHeader && (
        <div className="monoblock-variations-head">
          <span className="eyebrow">OPENWELL VARIATIONS</span>
          <h2 id="openwell-variations-title">
            Open Well Pump Categories &amp; Specifications
          </h2>
          <p>
            Explore MAXBEE&apos;s Single Phase Openwell pump range alongside its
            published model specifications.
          </p>
        </div>
      )}

      <div className="monoblock-variations-list">
        <article className="monoblock-variation-card">
          <figure className="monoblock-variation-media">
            <div className="monoblock-variation-img-wrap">
              <img
                src={variation.image}
                alt={variation.imageAlt}
                width={992}
                height={1019}
                decoding="async"
              />
            </div>
            <figcaption>
              <span>01</span>
              {variation.subtitle}
            </figcaption>
          </figure>

          <div className="monoblock-variation-table-panel">
            <div className="monoblock-variation-title-row">
              <h3>{variation.title}</h3>
            </div>
            <div className="monoblock-table-scroll">
              <table
                className={`monoblock-spec-table ${
                  showMovedSlide ? "horizontal-openwell-spec-table" : ""
                }`}
              >
                <thead>
                  <tr>
                    {variation.columns.map((col) => (
                      <th scope="col" key={col}>
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {variation.rows.map((row, rowIdx) => (
                    <tr key={`openwell-${rowIdx}`}>
                      {row.map((cell, cellIdx) => (
                        <td
                          key={`openwell-${rowIdx}-${cellIdx}`}
                          data-label={variation.columns[cellIdx]}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

