# Cache Clock

Cache Clock adds a small reading beside the title of a server chat. Install it from **Settings → Plugins** on a plugins frontend with chat header support. Hover over the reading or focus it with Tab for token counts and an explanation.

- **Ctx** shows the share of the active provider’s context in use. When the provider supplies no limit, it shows a token count. A missing reading means the data is unavailable.
- The clock counts down to the provider’s estimated prompt cache expiry. It appears only with a valid future estimate for the current conversation. A follow-up can still miss the cache. The estimate disappears at expiry, during a provider handoff or when T3 can no longer match it to the current turn.
- The reading uses T3’s existing usage data and environment clock. It sends no messages, renews no cache and stores no history. Hidden windows pause the timer. A server without a clock sample can display an inaccurate countdown.

Disable or remove Cache Clock in **Settings → Plugins** to remove the reading.

Run `pnpm test` and `pnpm run build` in this directory. The SDK preview shows a sample header with a fixed reading and an example tooltip.
