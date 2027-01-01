import { FolderIcon, MessageSquareIcon, SquarePenIcon } from "lucide-react";

export function AppSidebar() {
  return (
    <aside className="sidebar" style={{ padding: 8 }}>
      <div className="sidebar-item">
        <SquarePenIcon size={15} /> New thread
      </div>
      <div className="sidebar-heading">Projects</div>
      <div className="sidebar-item" style={{ color: "var(--foreground)" }}>
        <FolderIcon size={15} /> Atlas
      </div>
      <div className="sidebar-item" data-active>
        <MessageSquareIcon size={14} /> Review inbox filters
      </div>
      <div className="sidebar-item">
        <MessageSquareIcon size={14} /> Polish thread list
      </div>
      <div className="sidebar-item">
        <MessageSquareIcon size={14} /> Update navigation docs
      </div>
    </aside>
  );
}
