import { FileDiffIcon, TriangleAlertIcon, XIcon } from "lucide-react";
import { AppSidebar } from "./AppSidebar";

export function EditWarnings() {
  return (
    <div className="scene">
      <AppSidebar />
      <main className="chat">
        <div className="chat-header">
          <span className="muted">Atlas</span>
          <span className="muted">›</span>
          <strong>Review inbox filters</strong>
        </div>
        <div className="chat-body" style={{ paddingTop: 132 }}>
          <p className="user-message">Keep the selected filter when the inbox reloads.</p>
          <p>The list now reads the saved filter before it loads threads.</p>
          <div className="settings-group row" style={{ marginTop: 16, padding: "11px 14px" }}>
            <FileDiffIcon size={15} className="muted" />
            <span className="code grow">src/components/ThreadList.tsx</span>
            <span className="code added">+18</span>
            <span className="code removed">−6</span>
          </div>
        </div>
        <div className="composer muted">Ask anything…</div>
      </main>
      {/* Same wording as the toast in plugins/same-file-edit-warning/src/entry.tsx. */}
      <div
        role="status"
        style={{
          position: "absolute",
          top: 56,
          right: 16,
          width: 370,
          display: "flex",
          gap: 9,
          padding: "13px 14px",
          border: "1px solid var(--line)",
          borderRadius: 10,
          background: "var(--popover)",
          boxShadow: "0 12px 30px rgb(0 0 0 / 22%)",
        }}
      >
        <TriangleAlertIcon size={16} color="var(--warning)" style={{ marginTop: 2 }} />
        <div className="grow">
          <p style={{ fontWeight: 500 }}>Overlapping edits</p>
          <p className="muted" style={{ marginTop: 2 }}>
            Main agent and Polish thread list both edited src/components/ThreadList.tsx within five
            minutes. Check the diff before continuing.
          </p>
        </div>
        <XIcon size={14} className="muted" />
      </div>
    </div>
  );
}
