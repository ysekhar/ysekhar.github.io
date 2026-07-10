# Support native FSM state and arc coverage

This commit add the initial v1 implementation for native FSM coverage reporting. The reporting of coverage also provides an improved coverage summary for code coverage data

Example view:
Coverage Summary:
line : 94.2% (2847/3022)
toggle : 87.6% (1401/1599)
branch : 91.0% (728/ 800)
expr : 83.4% (401/ 481)
fsm_state : 75.0% (3/4) <- S_ERR never entered
fsm_arc : 83.3% (5/6) <- one arc not taken

[verilator_fsm_coverage_impl_record_v1.4.pdf](https://github.com/user-attachments/files/26661827/verilator_fsm_coverage_impl_record_v1.4.pdf)
[verilator_fsm_coverage_spec_v3.4.pdf](https://github.com/user-attachments/files/26661828/verilator_fsm_coverage_spec_v3.4.pdf)
