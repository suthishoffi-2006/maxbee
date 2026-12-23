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

export function OpenwellVariationsSection() {
  return (
    <section
      className="monoblock-variations openwell-variations"
      aria-labelledby="openwell-variations-title"
    >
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

      <div className="monoblock-variations-list">
        <article className="monoblock-variation-card">
          <figure className="monoblock-variation-media">
            <div className="monoblock-variation-img-wrap">
              <img
                src="/images/openwell/openwell-submersible.jpg"
                alt="MAXBEE Single Phase Openwell Submersible Pump"
                width={992}
                height={1019}
                decoding="async"
              />
            </div>
            <figcaption>
              <span>01</span>
              Single Phase Openwell · 230 Voltage
            </figcaption>
          </figure>

          <div className="monoblock-variation-table-panel">
            <div className="monoblock-variation-title-row">
              <h3>Single Phase Openwell 230 Voltage</h3>
            </div>
            <div className="monoblock-table-scroll">
              <table className="monoblock-spec-table">
                <thead>
                  <tr>
                    {openwellColumns.map((col) => (
                      <th scope="col" key={col}>
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {openwellRows.map((row, rowIdx) => (
                    <tr key={`openwell-${rowIdx}`}>
                      {row.map((cell, cellIdx) => (
                        <td
                          key={`openwell-${rowIdx}-${cellIdx}`}
                          data-label={openwellColumns[cellIdx]}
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
