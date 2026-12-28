type MonoblockVariation = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  columns: string[];
  rows: string[][];
};

const monoblockVariations: MonoblockVariation[] = [
  {
    id: "self-priming-aluminium",
    title: "Self Priming Monoblock (Aluminium Body) Pumpset",
    subtitle: "Domestical Pumpset · Single Phase",
    image: "/images/monoblock/self-priming-aluminium.jpg",
    imageAlt: "MAXBEE Self Priming Monoblock (Aluminium Body) Pumpset",
    columns: ["SL.NO", "MODEL", "PUMP TYPE", "KW", "HP", "PIPE SIZE IN INCHES"],
    rows: [
      ["1", "MSP", "SELF PRI", "0.37", "0.5 (MINI)", '1"X1"'],
      ["2", "MSP", "SELF PRI", "0.37", "0.5", '1"X1"'],
      ["3", "MSP", "SELF PRI", "0.75", "1", '1"X1"'],
    ],
  },
  {
    id: "self-priming-casting",
    title: "Self Priming Monoblock (Casting Body) Pumpset",
    subtitle: "Domestical Pumpset · Single Phase",
    image: "/images/monoblock/self-priming-casting.jpg",
    imageAlt: "MAXBEE Self Priming Monoblock (Casting Body) Pumpset",
    columns: ["SL.NO", "MODEL", "PUMP TYPE", "KW", "HP", "PIPE SIZE IN INCHES"],
    rows: [
      ["1", "MSP", "SELF PRI", "0.37", "0.5", '1"X1"'],
      ["2", "MSP", "SELF PRI", "0.75", "1", '1"X1"'],
    ],
  },
  {
    id: "dms-self-priming",
    title: "DMS Self Priming Monoblock Pumpset",
    subtitle: "DMS Series · Single Phase",
    image: "/images/monoblock/dms-self-priming.jpg",
    imageAlt: "MAXBEE DMS Self Priming Monoblock Pumpset",
    columns: [
      "SL",
      "MODEL",
      "PUMP TYPE",
      "KW",
      "HP",
      "STAGE",
      "PIPE SIZE IN INCHES",
      "PHASE",
    ],
    rows: [
      ["1", "DMS1", "SELF PRI", "0.37", "0.5", "1", "25x25", "1"],
      ["1", "DMS2", "SELF PRI", "0.37", "0.5", "1", "25x25", "1"],
      ["2", "DMS3", "SELF PRI", "0.75", "1.0", "1", "25x25", "1"],
    ],
  },
  {
    id: "single-phase-horizontal-monoblock",
    title: "Single Phase Horizontal Monoblock",
    subtitle: "Horizontal Monoblock · Single Phase",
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
      ["1", "MMP", "1.5", "2", '2"X2"', "65 FT"],
      ["2", "MMP", "1.5", "2", '2.5X2"', "65 FT"],
    ],
  },
  {
    id: "single-phase-openwell-230-voltage",
    title: "Single Phase Openwell 230 Voltage",
    subtitle: "Single Phase Openwell · 230 Voltage",
    image: "/images/openwell/openwell-submersible.jpg",
    imageAlt: "MAXBEE Single Phase Openwell Submersible Pump",
    columns: [
      "SL.NO",
      "MODEL",
      "KW",
      "HP",
      "PIPE SIZE IN INCHES",
      "SUCTION TO DELIVERY",
    ],
    rows: [
      ["1", "MHW", "0.37", "0.5", '1"X1"', "80 FT"],
      ["2", "MHW", "0.75", "1", '1"X1"', "100 FT"],
      ["3", "MHW", "1.5", "2", '2"X2"', "75 FT"],
      ["4", "MHW", "1.5", "2 (CI)", '2"X2"', "75 FT"],
    ],
  },
];

export function MonoblockVariationsHeader() {
  return (
    <div className="monoblock-variations-head">
      <span className="eyebrow">Monoblock Variations</span>
      <h2 id="monoblock-variations-title">
        Monoblock Pump Categories &amp; Specifications
      </h2>
      <p>
        Compare each MAXBEE monoblock pumpset variation alongside its published
        model specifications.
      </p>
    </div>
  );
}

export function MonoblockVariationsSection({
  showHeader = true,
}: {
  showHeader?: boolean;
}) {
  return (
    <section
      className="monoblock-variations"
      aria-labelledby="monoblock-variations-title"
    >
      {showHeader && <MonoblockVariationsHeader />}

      <div className="monoblock-variations-list">
        {monoblockVariations.map((variation, idx) => (
          <article className="monoblock-variation-card" key={variation.id}>
            <figure className="monoblock-variation-media">
              <div className="monoblock-variation-img-wrap">
                <img
                  src={variation.image}
                  alt={variation.imageAlt}
                  loading={idx === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              </div>
              <figcaption>
                <span>{String(idx + 1).padStart(2, "0")}</span>
                {variation.subtitle}
              </figcaption>
            </figure>

            <div className="monoblock-variation-table-panel">
              <div className="monoblock-variation-title-row">
                <h3>{variation.title}</h3>
              </div>
              <div className="monoblock-table-scroll">
                <table className="monoblock-spec-table">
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
                      <tr key={`${variation.id}-${rowIdx}`}>
                        {row.map((cell, cellIdx) => (
                          <td
                            key={`${variation.id}-${rowIdx}-${cellIdx}`}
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
        ))}
      </div>
    </section>
  );
}
