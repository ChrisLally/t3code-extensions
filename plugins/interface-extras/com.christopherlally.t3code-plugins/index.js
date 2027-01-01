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
      ],
    },
  };
}
