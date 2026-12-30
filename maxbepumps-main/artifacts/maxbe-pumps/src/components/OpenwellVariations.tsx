const openwellColumns = [
  "SL.NO",
  "MODEL",
  "KW",
  "HP",
  "STAGE",
];

const openwellRows = [
  ["1", "MVOW", "2.2", "3", "1"],
  ["2", "MVOW", "2.2", "3", "2"],
  ["3", "MVOW", "3.7", "5", "2"],
  ["4", "MVOW", "3.7", "5", "3"],
  ["5", "MVOW", "5.5", "7.5", "2"],
  ["6", "MVOW", "5.5", "7.5", "3"],
  ["7", "MVOW", "5.5", "7.5", "4"],
  ["8", "MVOW", "7.5", "10", "2"],
  ["9", "MVOW", "7.5", "10", "3"],
  ["10", "MVOW", "7.5", "10", "4"],
  ["11", "MVOW", "7.5", "10", "5"],
  ["12", "MVOW", "7.5", "10", "6"],
  ["13", "MVOW", "9.3", "12.5", "3"],
  ["14", "MVOW", "9.3", "12.5", "4"],
  ["15", "MVOW", "9.3", "12.5", "5"],
  ["16", "MVOW", "9.3", "12.5", "6"],
  ["17", "MVOW", "11", "15", "3"],
  ["18", "MVOW", "11", "15", "4"],
  ["19", "MVOW", "11", "15", "5"],
  ["20", "MVOW", "11", "15", "6"],
  ["21", "MVOW", "11", "15", "7"],
  ["22", "MVOW", "15", "20", "6"],
  ["23", "MVOW", "15", "20", "7"],
  ["24", "MVOW", "15", "20", "8"],
];

const horizontalOpenwellVariation = {
  title: "C.I. BODY HEAVY TYPE",
  subtitle: "HORIZONTAL OPENWELL",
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
        title: "C.I. BODY HEAVY TYPE",
        subtitle: "VERTICAL OPENWELL",
        image: "/images/openwell/vertical-openwell-pump.png",
        imageAlt: "MAXBEE Vertical Openwell Three Phase Copper Rotor Pump",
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
            Explore MAXBEE&apos;s three-phase Vertical Openwell pumps with copper
            rotors and their published specifications.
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
                  showMovedSlide
                    ? "horizontal-openwell-spec-table"
                    : "vertical-openwell-spec-table"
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

