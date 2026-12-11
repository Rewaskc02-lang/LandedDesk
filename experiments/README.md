# Reproduce the product tests

On an Apple Silicon Mac with macOS 26 and an available Apple Intelligence model, run this command from the workspace root. The runner needs access to the Mac's on-device model service.

```sh
swift experiments/run.swift > /tmp/newyproj-results.json
```

The runner prints each case to stderr and writes case-level evidence, expected outcomes, and model selections to stdout. Errors from the model service cause a nonzero exit. Cases where the model selects the wrong evidence remain in the report for inspection. The committed [results](results.json) show the final completed development run. The tests use synthetic content and send no data to an external model API.
