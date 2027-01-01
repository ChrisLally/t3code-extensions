# Cache Clock

Open a chat after enabling Cache Clock in **Settings → Plugins**. Hover over **Ctx** beside the chat title or focus it with Tab for the token count and cache estimate.

## What does Ctx mean?

**Ctx 64%** means the conversation uses about 64% of the provider’s context window. If T3 knows the token count but not the window size, you’ll see a count instead. When neither usage nor a cache estimate is available, the header stays empty.

## Why is there no countdown?

T3 currently estimates expiry for Claude only. With Codex and other providers, seeing just **Ctx** is expected. Even with Claude, the timer needs a cache creation report and a request start time. A cache read alone gives no new deadline.

The timer disappears when the estimate expires or T3 can no longer match it to the current turn, such as after a provider switch. A missing timer doesn’t tell you whether anything is still cached.

## Why five minutes or one hour?

Claude reports how many tokens it wrote to each cache duration. T3 adds that duration to the **start of the request**, so time spent waiting for the reply already counts. If Claude reports both durations, T3 shows the one-hour estimate. Some parts can expire sooner, and a follow-up may miss the cache.

Cache Clock uses the environment’s clock. An unsynchronized remote clock can affect the estimate. The plugin sends no messages, renews no cache and saves no history. Disable it in **Settings → Plugins** to hide the reading.
