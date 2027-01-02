import type { PluginChat } from "t3code-plugins-sdk/types";
import { useSourceControlActionRunning } from "~/state/sourceControlActions";
import { ChangesList } from "./ChangesList";
import { CommitBox } from "./CommitBox";
import { type Checkout, useChanges, useRepositoryStatus } from "./host";
import { useKept } from "./kept";
import { RepositoryList } from "./RepositoryList";
import type { Repository } from "./repositories";
import { useRepositories } from "./useRepositories";

function OpenRepository({
  checkout,
  chat,
  repositories,
  refreshId,
}: {
  checkout: Checkout;
  chat: PluginChat;
  repositories: readonly Repository[];
  refreshId: number;
}) {
  const status = useRepositoryStatus(checkout, true);
  const changes = useChanges(checkout, status.data, chat.threadId, refreshId);
  const root = status.data?.workingTree.rootPath;
  const others = new Set(repositories.map((r) => r.cwd));
  const nested = new Set(
    (changes.files ?? []).flatMap((f) =>
      // Git resolves symlinks in its root. The list can keep the path as typed.
      f.changeType === "new" &&
      [root, checkout.cwd].some((base) => others.has(`${base}/${f.path.replace(/\/$/, "")}`))
        ? [f.path]
        : [],
    ),
  );
  const running = useSourceControlActionRunning(checkout, ["runStackedAction", "pull"]);
  return (
    <div className="space-y-3 px-3 pb-3">
      {status.error && (
        <p role="alert" className="text-xs text-destructive wrap-anywhere">
          {status.error}
        </p>
      )}
      {status.data && (
        <CommitBox
          checkout={checkout}
          status={status.data}
          // Untracked files arrive last. A commit before then would leave them out.
          files={
            changes.data?.incomplete
              ? null
              : (changes.files?.filter((f) => !nested.has(f.path)) ?? null)
          }
          threadId={chat.threadId}
          projectId={chat.projectId ?? null}
          refresh={changes.refresh}
        />
      )}
      <ChangesList
        checkout={checkout}
        changes={changes}
        nested={nested}
        viewKey={JSON.stringify([chat.threadId, checkout.environmentId, checkout.cwd])}
        disabled={running}
      />
    </div>
  );
}

export function Panel({ chat }: { chat: PluginChat }) {
  const found = useRepositories(chat);
  const [open, setOpen] = useKept<string | null | undefined>(
    `open:${JSON.stringify([chat.environmentId, chat.threadId])}`,
    undefined,
  );
  return (
    <div className="h-full overflow-y-auto">
      <RepositoryList found={found} open={open} onOpenChange={setOpen}>
        {(checkout) => (
          <OpenRepository
            key={JSON.stringify([checkout.environmentId, checkout.cwd])}
            checkout={checkout}
            chat={chat}
            repositories={found.repositories ?? []}
            refreshId={found.refreshId}
          />
        )}
      </RepositoryList>
    </div>
  );
}
