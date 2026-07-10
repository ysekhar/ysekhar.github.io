# Enhance FSM Detection when state variables are non-enums

## Summary

Extends FSM coverage detection to non-enum state encodings using localparam/parameter-style source identifiers and bare numeric literal state values. (Builds on #7490)

This builds on the FSM register/transition pairing work. Enum-backed FSMs remain unchanged. The new path recognizes plain integral state variables when the transition case uses folded constant case items that form a clear sparse state space.

Named constants are reported using recoverable source-token labels such as `IDLE`. Bare literal states use literal-style labels such as `2'h0`.

No CLI, `.dat`, or `verilator_coverage` format changes are introduced.

For this slice, non-enum encodings wider than 32 bits are warned and skipped rather than supported, because the current detection and lowering paths still have several `int` / `uint32_t` choke points.

## Scope

In scope:
- localparam-backed state encodings
- parameter-backed state encodings
- bare numeric literal state encodings
- one-block FSMs
- two-process and three-block FSMs
- reset arcs to known inferred state values
- transition-target validation against the inferred case-item state space
- warnings for wide non-enum values, target-only values, and duplicate labels

Out of scope:
- width-aware sparse encodings wider than 32 bits
- one-hot FSMs
- `case (1'b1)` bit-select FSMs
- top-level if/else-chain FSM detection without a `case (state)` selector
- OpenTitan primitive or macro-specific tracing
- cross-module state-register inference
- new CLI flags, pragmas, `.dat` format changes, or reporting changes

## Acceptance Criteria

- localparam/parameter-style and bare-literal FSMs are detected in supported one-block and two-process forms
- recoverable source identifiers produce named state labels
- bare literals produce literal-style state labels
- unsupported non-enum ambiguity warns with `COVERIGN`
- reset arcs work for known inferred state values
- enum-backed and 2 process FSM behavior remains unchanged
