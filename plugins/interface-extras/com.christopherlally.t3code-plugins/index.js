export default function activate() {
  return {
    id: "interface-extras",
    contribute: {
      appearanceToggles: [
        {
          id: "sticky-settings-search",
          title: "Keep settings search visible",
          description: "Pin search to the top of the Settings sidebar. You’ll see the effect when the list is long enough to scroll.",
          searchTerms: ["sticky", "pin", "fixed", "sidebar"],
          layout: "settingsSidebar.fixedSearch",
          css: `
            [data-slot="scroll-area-viewport"]:has([data-slot="settings-sidebar-search"]) {
              --search-inset: var(--sidebar-content-inset);
              scroll-padding-top: calc(2rem + 2 * var(--search-inset));
              mask-image: none;
            }
            /* Keep the viewport as the sticky scroll container. */
            [data-slot="sidebar-content"]:has([data-slot="settings-sidebar-search"]) {
              overflow: clip visible;
            }
            [data-slot="settings-sidebar-search"] {
              position: sticky;
              top: var(--search-inset);
              z-index: 1;
              background-color: var(--sidebar);
              box-shadow: 0 0 0 var(--search-inset) var(--sidebar);
            }
            [data-slot="settings-sidebar-search"]:hover {
              background-image: linear-gradient(var(--contrast-sidebar-row-hover), var(--contrast-sidebar-row-hover));
            }
          `,
        },
        {
          id: "thread-spacing",
          title: "Add space between sidebar threads",
          description: "Separate the selected thread from the one you’re hovering over. Fewer threads fit on screen.",
          searchTerms: ["spacing", "gap", "padding", "density", "rows"],
          layout: "mainSidebar.threadSpacing",
          // T3 leaves 1px between rows, so this makes 4px. Cards already have padding, and outline
          // rows draw connector lines that a wider gap would break.
          css: `
            [data-thread-item]:has([data-testid="sidebar-row-slim"], [data-testid="sidebar-row-folder"])
              + [data-thread-item]:has([data-testid="sidebar-row-slim"], [data-testid="sidebar-row-folder"]) {
              margin-top: 3px;
            }
          `,
        },
        {
          id: "hide-wrapped",
          title: "Hide Wrapped in the sidebar",
          description: "Remove the gift button from the bottom of the sidebar. You can still open Wrapped from the command palette.",
          searchTerms: ["wrapped", "gift", "2026", "recap", "footer", "remove"],
          layout: "mainSidebar.wrapped",
          css: `
            [data-sidebar-entry="wrapped"] {
              display: none;
            }
          `,
        },
      ],
    },
  };
}
