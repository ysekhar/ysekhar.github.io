# Hier Coverage - preserve generated coverage counters per hierarchy instance

## Summary

Add `--coverage-per-instance` to preserve generated coverage counters per hierarchy instance.

Today Verilator collapses coverage for repeated module instances by using the first instance as the real counter owner and routing additional instances through the existing collapsed coverage path. That keeps the default coverage database compact, but it also means instance-specific coverage information is lost before `verilator_coverage` ever reads the `.dat`.

This PR adds an explicit compile-time option for users who need per-instance coverage data:

```text
--coverage-per-instance
```

The default behavior is unchanged unless this option is provided.

## Motivation

The motivating use case is hierarchy-aware coverage analysis.

For larger SoC designs, the same RTL block often appears multiple times. A flat coverage summary can show that a source line, toggle, expression, branch, FSM state, or FSM arc was covered somewhere, but it cannot answer whether a specific instance was covered.

Examples:

- Did `top.u_soc.u_uart0` and `top.u_soc.u_uart1` both get meaningful coverage?
- Which instance has the coverage hole?
- Can `verilator_coverage` later produce a useful hierarchy report from the `.dat`?
- Can downstream tooling distinguish coverage from repeated IP instances?

Once non-first instance counters are suppressed or collapsed during generated model construction, this information cannot be reconstructed later by `verilator_coverage`. Therefore this has to be controlled when Verilating the model, not as a post-processing option.

## Approach

When `--coverage-per-instance` is enabled:

- generated coverage uses per-instance coverage storage;
- repeated instances retain real counters instead of relying only on the collapsed global coverage array;
- `.dat` records can preserve distinct hierarchy paths for generated coverage points.

This covers generated coverage points that use the common `AstCoverOtherDecl` / `__vlCoverInsert` path, including line, branch, expression, user coverage, and FSM `fsm_state` / `fsm_arc` coverage. Toggle coverage uses its own generated insert helper, and is also handled by the per-instance storage path.

This is implemented as a compile-time Verilator option because it affects generated coverage storage and counter selection. It is intentionally not a `verilator_coverage` option or runtime plusarg.

The existing default coverage behavior remains unchanged.

## Scope

This PR only adds the per-instance coverage data foundation.

It does not add hierarchy reporting, hierarchy-aware merge, instance mapping, or new `.dat` metadata. Those will be built separately on top of this once per-instance data is available.

## Documentation

Documented `--coverage-per-instance` as a coverage instrumentation option that must be passed when Verilating the model. The documentation also notes that it may increase generated model size, counter memory, coverage write time, and `.dat` file size.

## Validation

Added `t_vlcov_hier_per_instance` to exercise generated per-instance coverage counters across the generated coverage paths covered by this PR.

The test builds a small design with repeated module instances that are intentionally driven differently:

- counter-style child instances, `top.t.u_a` and `top.t.u_b`;
- FSM child instances, `t.u_fsm_a.state` and `t.u_fsm_b.state`;
- an `empty_child` instance with coverage disabled, to cover header/emission behavior for modules with no local coverage bins.

The regression compiles with:

```text
--coverage-line --coverage-toggle --coverage-fsm --coverage-per-instance
```

It verifies that:

- the generated `.dat` contains separate per-instance records;
- line, branch, toggle, `fsm_state`, and `fsm_arc` records are covered;
- matching points across repeated instances can have different counts;
- collapsed instance names such as `t.u*` are not emitted;
- the full generated `coverage.dat` matches `t_vlcov_hier_per_instance.dat.out`.

Existing `t_cover_lib` coverage-library checks continue to cover the runtime `VerilatedCovContext::forcePerInstance(true)` path and the existing manually inserted `per_instance` metadata behavior.

Assisted by: Codex & ChatGPT 5.5
Signed off: Yogish Sekhar
