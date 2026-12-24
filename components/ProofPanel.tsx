const bars = [
  { label: "Basic", value: "35,8%", width: "100%", dim: false },
  { label: "Premium", value: "19,2%", width: "54%", dim: true },
  { label: "Plus", value: "12,8%", width: "36%", dim: true },
] as const;

const minis = [
  { value: "58/162", label: "pelanggan Basic yang churn" },
  { value: "Rp2,84 jt", label: "kerugian Basic per bulan" },
  { value: "3 cara", label: "angka dibuktikan ulang" },
] as const;

const methods = ["PivotTable", "SQL", "pandas", "Power BI"] as const;

export function ProofPanel() {
  return (
    <div className="proof-panel" aria-label="Bukti analisis churn pelanggan">
      <div className="proof-panel__head">
        <strong>Bukti, bukan klaim</strong>
        <span className="label">analisis churn · 300 pelanggan</span>
      </div>
      <div className="proof-bars">
        {bars.map((bar) => (
          <div className="proof-bar" key={bar.label}>
            <span>{bar.label}</span>
            <span className="proof-bar__track" aria-hidden="true">
              <span
                className={bar.dim ? "proof-bar__fill proof-bar__fill--dim" : "proof-bar__fill"}
                style={{ "--bar-width": bar.width } as React.CSSProperties}
              />
            </span>
            <span className="proof-bar__value num">{bar.value}</span>
          </div>
        ))}
      </div>
      <div className="proof-minis">
        {minis.map((mini) => (
          <div className="proof-mini" key={mini.label}>
            <strong>{mini.value}</strong>
            <span>{mini.label}</span>
          </div>
        ))}
      </div>
      <ul className="proof-methods">
        {methods.map((method) => (
          <li key={method}>{method}</li>
        ))}
      </ul>
    </div>
  );
}
