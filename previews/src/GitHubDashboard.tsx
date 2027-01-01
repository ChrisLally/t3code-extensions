import page from "../../plugins/github-dashboard/com.christopherlally.t3code-plugins/index.html?raw";

const pulls = [
  ["Remember the selected inbox filter", false],
  ["Show linked issues in the thread header", false],
  ["Draft the keyboard navigation guide", true],
  ["Keep panel width after a restart", false],
  ["Group archived threads by project", false],
  ["Explain missing provider credentials", true],
  ["Reduce work while the window is hidden", false],
].map(([title, draft], index) => ({
  title,
  draft,
  number: 107 - index,
  user: { login: "sample-user" },
  created_at: new Date(Date.UTC(2026, 0, 12 - index, 12)).toISOString(),
}));

// Runs the plugin's real page. Only its network response and the theme are supplied.
export function GitHubDashboard() {
  const style = getComputedStyle(document.documentElement);
  const theme = ["background", "foreground", "border", "muted", "muted-foreground", "destructive"]
    .map((name) => `--${name}:${style.getPropertyValue("--" + name)}`)
    .join(";");
  const setup = `<style>:root{color-scheme:${style.colorScheme};${theme}}</style>
    <script>window.fetch = async () => Response.json(${JSON.stringify(pulls)});</script>`;
  const html = page.replace("<head>", () => "<head>" + setup);
  if (html === page) throw Error("The GitHub page no longer has a <head> tag.");
  return <iframe title="GitHub" sandbox="allow-scripts" srcDoc={html} style={{ flex: 1, border: 0 }} />;
}
