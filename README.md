# release-2605-solid

## Oura Ring 4 DIY Plan — MVP

This MVP is a lightweight single-page app to start tracking core wellness signals:

- Sleep duration (hours)
- Resting heart rate (RHR)
- Activity minutes

### What it does

- Lets you log one daily entry.
- Stores entries in browser `localStorage`.
- Shows a rolling 7-day average summary.
- Lists recent entries.

### Run locally

Because this is a static app, you can run it with any local static server.

Example with Python:

```bash
python3 -m http.server 8080
```

Then open:

```text
http://localhost:8080
```

### Notes

The shared ChatGPT link content is login-gated in this environment, so this MVP is a practical starter implementation that can be adapted once detailed requirements are provided.
