function Slider({ value }: { value: number }) {
  return (
    <span className="row">
      <span className="code" style={{ padding: "3px 8px", borderRadius: 6, background: "var(--row-selected)" }}>
        {value}%
      </span>
      <span style={{ position: "relative", width: 96, height: 4, borderRadius: 9, background: "var(--faint)" }}>
        <span style={{ position: "absolute", inset: 0, width: value + "%", borderRadius: 9, background: "var(--primary)" }} />
        <span
          style={{ position: "absolute", top: -5, left: `calc(${value}% - 7px)`, width: 14, height: 14, borderRadius: 9, background: "#fff", boxShadow: "0 0 0 1px var(--faint)" }}
        />
      </span>
    </span>
  );
}

const rows = [
  {
    title: "Contrast",
    description: "Adjust the contrast of colors and borders across the interface.",
    control: <Slider value={50} />,
  },
  {
    title: "Glass opacity",
    description: "Higher values make menus, dialogs, and the composer more solid.",
    control: <Slider value={80} />,
  },
  {
    title: "Shared panel width",
    description: "Use one right panel width in every thread. When off, each thread keeps its own width.",
    control: <span className="switch" data-on />,
  },
  {
    title: "Effort display",
    description: "Show reasoning effort in the composer as its name, such as High, or as bars.",
    control: <span className="button outline">Word</span>,
  },
];

/** Stands in for the host's Appearance page, which needs T3's own modules. */
export function SettingsSurfaces() {
  return (
    <div className="scene">
      <div className="settings-page" style={{ padding: "22px 20px" }}>
        <h2>Interface</h2>
        <div className="settings-group">
          {rows.map(({ title, description, control }) => (
            <div key={title} className="settings-row">
              <div className="grow">
                <h3>{title}</h3>
                <p className="muted small">{description}</p>
              </div>
              {control}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
