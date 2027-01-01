export default function activate({ React }) {
  function Notes() {
    const [text, setText] = React.useState("");
    return React.createElement("textarea", {
      value: text,
      onChange: (event) => setText(event.target.value),
      placeholder: "Copy your notes before leaving this tab. They won’t be saved.",
      title: "Notes disappear when this view closes.",
      "aria-description": "Copy your notes before leaving this tab. They won’t be saved.",
      "aria-label": "Temporary notes",
      rows: 6,
      style: { width: "100%", padding: "12px", border: "1px solid currentColor" },
    });
  }
  return {
    id: "project-notes",
    contribute: {
      toolsTabs: [{ id: "notes", label: "Notes", hashSegment: "project-notes", Component: Notes }],
    },
  };
}
