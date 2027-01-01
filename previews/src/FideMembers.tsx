import {
  ChevronsUpDownIcon,
  CircleUserIcon,
  LayersIcon,
  PlusIcon,
  UsersIcon,
  WrenchIcon,
  XIcon,
} from "lucide-react";
import { AppSidebar } from "./AppSidebar";

const members = [
  { name: "Alex Rivera (you)", detail: "alex@example.com · Owner", actions: ["Leave"] },
  { name: "Sam Chen", detail: "sam@example.com · Admin", actions: ["Demote to Member", "Remove"] },
  { name: "Jordan Lee", detail: "jordan@example.com · Member", actions: ["Promote to Admin", "Remove"] },
];

const line = { borderTop: "1px solid var(--line)" };

/** Stands in for the signed-in Members page, which needs a Fide account and T3's own modules. */
export function FideMembers() {
  return (
    <div className="scene">
      <AppSidebar />
      <main className="chat" />
      <div style={{ position: "absolute", inset: 0, background: "rgb(0 0 0 / 32%)" }} />
      <div
        role="dialog"
        aria-label="Account"
        style={{
          position: "absolute",
          inset: "44px 50px",
          display: "flex",
          overflow: "hidden",
          border: "1px solid var(--line)",
          borderRadius: 16,
          background: "var(--background)",
          boxShadow: "0 24px 60px rgb(0 0 0 / 30%)",
        }}
      >
        <nav style={{ width: 220, padding: "26px 12px", background: "var(--row-selected)" }}>
          <div className="row" style={{ gap: 8, padding: "0 10px 14px", fontSize: 16, fontWeight: 700 }}>
            <svg aria-hidden viewBox="-2 -2 114 114" width="18" height="18" fill="currentColor">
              <rect width="26" height="110" rx="13" />
              <rect x="42" width="68" height="26" rx="13" />
              <circle cx="55" cy="55" r="13" />
            </svg>
            Fide
          </div>
          <div className="sidebar-item">
            <CircleUserIcon size={15} /> Profile
          </div>
          <div className="sidebar-heading row">
            <span className="grow">Workspace</span>
            <PlusIcon size={14} />
          </div>
          <div className="button outline" style={{ display: "flex", margin: "4px 0 8px" }}>
            <span
              style={{ width: 18, height: 18, borderRadius: 5, background: "linear-gradient(135deg, oklch(0.55 0.13 190), oklch(0.4 0.1 230))" }}
            />
            <span className="grow">Atlas team</span>
            <ChevronsUpDownIcon size={14} className="muted" />
          </div>
          <div className="sidebar-item">
            <LayersIcon size={15} /> Workspace details
          </div>
          <div className="sidebar-item" data-active>
            <UsersIcon size={15} /> Members
          </div>
          <div className="sidebar-item">
            <WrenchIcon size={15} /> Tools
          </div>
        </nav>
        <div className="grow" style={{ padding: 32 }}>
          <div className="row" style={{ paddingBottom: 16, paddingRight: 24 }}>
            <h2 className="grow" style={{ fontSize: 20, fontWeight: 600 }}>
              Members
            </h2>
            <span style={{ color: "var(--info-foreground)", fontWeight: 500 }}>Invite member</span>
          </div>
          {members.map(({ name, detail, actions }) => (
            <div key={name} className="row" style={{ ...line, gap: 18, padding: "18px 0" }}>
              <div className="grow">
                <h3 style={{ fontSize: 14, fontWeight: 500 }}>{name}</h3>
                <p className="muted small">{detail}</p>
              </div>
              {actions.map((action) => (
                <span key={action} style={{ color: "var(--info-foreground)" }}>
                  {action}
                </span>
              ))}
            </div>
          ))}
          <h2 style={{ ...line, paddingTop: 24, fontSize: 20, fontWeight: 600 }}>Pending invitations</h2>
          <div className="row" style={{ ...line, gap: 18, marginTop: 16, padding: "18px 0" }}>
            <h3 className="grow" style={{ fontSize: 14, fontWeight: 500 }}>
              taylor@example.com
            </h3>
            <span style={{ color: "var(--info-foreground)" }}>Copy link</span>
            <span style={{ color: "var(--info-foreground)" }}>Resend</span>
          </div>
        </div>
        <XIcon size={16} className="muted" style={{ position: "absolute", top: 14, right: 14 }} />
      </div>
    </div>
  );
}
