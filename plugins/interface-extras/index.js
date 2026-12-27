export default function activate() {
  return {
    id: "interface-extras",
    contribute: {
      appearanceToggles: [
        {
          id: "sticky-settings-search",
          title: "Keep settings search visible",
          description: "Keep the search field at the top while scrolling the settings sidebar.",
          searchTerms: ["sticky", "pin", "fixed", "sidebar"],
          layout: "settingsSidebar.fixedSearch",
        },
      ],
    },
  };
}
