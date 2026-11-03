import React from "react";
import { VIDEO_SIZE } from "./_shared/design-base";
import { VIDEO as V1 } from "./stc89c52-led/design";
import { VIDEO as V_avatar_lip_test } from "./avatar-lip-test/design";
import { AvatarLipTestComposition as C_avatar_lip_test } from "./avatar-lip-test/VideoComposition";
import { VIDEO as V_stc89c52_uart } from "./stc89c52-uart/design";
import { Stc89c52UartComposition as C_stc89c52_uart } from "./stc89c52-uart/VideoComposition";
import { VIDEO as V_app_energy_monitor } from "./app-energy-monitor/design";
import { AppEnergyMonitorComposition as C_app_energy_monitor } from "./app-energy-monitor/VideoComposition";
import { VIDEO as V_app_smart_car } from "./app-smart-car/design";
import { AppSmartCarComposition as C_app_smart_car } from "./app-smart-car/VideoComposition";
import { VIDEO as V_app_greenhouse } from "./app-greenhouse/design";
import { AppGreenhouseComposition as C_app_greenhouse } from "./app-greenhouse/VideoComposition";
import { VIDEO as V_app_smart_home } from "./app-smart-home/design";
import { AppSmartHomeComposition as C_app_smart_home } from "./app-smart-home/VideoComposition";
import { VIDEO as V_theory_c51 } from "./theory-c51/design";
import { TheoryC51Composition as C_theory_c51 } from "./theory-c51/VideoComposition";
import { VIDEO as V_theory_sfr } from "./theory-sfr/design";
import { TheorySfrComposition as C_theory_sfr } from "./theory-sfr/VideoComposition";
import { VIDEO as V_theory_mcu_circuit } from "./theory-mcu-circuit/design";
import { TheoryMcuCircuitComposition as C_theory_mcu_circuit } from "./theory-mcu-circuit/VideoComposition";
import { VIDEO as V_toolchain_compare } from "./toolchain-compare/design";
import { ToolchainCompareComposition as C_toolchain_compare } from "./toolchain-compare/VideoComposition";
import { VIDEO as V_stm32_printf } from "./stm32-printf/design";
import { Stm32PrintfComposition as C_stm32_printf } from "./stm32-printf/VideoComposition";
import { VIDEO as V_stm32_button } from "./stm32-button/design";
import { Stm32ButtonComposition as C_stm32_button } from "./stm32-button/VideoComposition";
import { VIDEO as V_stm32_breathing } from "./stm32-breathing/design";
import { Stm32BreathingComposition as C_stm32_breathing } from "./stm32-breathing/VideoComposition";
import { VIDEO as V_stm32_led } from "./stm32-led/design";
import { Stm32LedComposition as C_stm32_led } from "./stm32-led/VideoComposition";
import { VIDEO as V_stc_matrix_keypad } from "./stc-matrix-keypad/design";
import { StcMatrixKeypadComposition as C_stc_matrix_keypad } from "./stc-matrix-keypad/VideoComposition";
import { VIDEO as V_stc_timer_interrupt } from "./stc-timer-interrupt/design";
import { StcTimerInterruptComposition as C_stc_timer_interrupt } from "./stc-timer-interrupt/VideoComposition";
import { VIDEO as V_stc89c52_breathing } from "./stc89c52-breathing/design";
import { Stc89c52BreathingComposition as C_stc89c52_breathing } from "./stc89c52-breathing/VideoComposition";
import { VIDEO as V_stc_pio_workflow } from "./stc-pio-workflow/design";
import { StcPioWorkflowComposition as C_stc_pio_workflow } from "./stc-pio-workflow/VideoComposition";
import { VIDEO as V_stc89c52_button } from "./stc89c52-button/design";
import { Stc89c52ButtonComposition as C_stc89c52_button } from "./stc89c52-button/VideoComposition";
import { VIDEO as V_theory_mcu_intro } from "./theory-mcu-intro/design";
import { TheoryMcuIntroComposition as C_theory_mcu_intro } from "./theory-mcu-intro/VideoComposition";
import { LipCalib } from "./_shared/LipCalib";
import { Stc89c52Composition as Stc89c52Comp } from "./stc89c52-led/VideoComposition";

// 全部组合注册表：每支视频在此登记 id / 组件 / 时长（时长来自各自 timings.generated.json）
export const COMPOSITIONS: {
  id: string;
  component: React.FC;
  durationInFrames: number;
}[] = [
  { id: "stc89c52-led", component: Stc89c52Comp, durationInFrames: V1.durationInFrames },
  { id: "lipcalib", component: LipCalib, durationInFrames: 30 },
  { id: "theory-mcu-intro", component: C_theory_mcu_intro, durationInFrames: V_theory_mcu_intro.durationInFrames },
  { id: "stc89c52-button", component: C_stc89c52_button, durationInFrames: V_stc89c52_button.durationInFrames },
  { id: "stc-pio-workflow", component: C_stc_pio_workflow, durationInFrames: V_stc_pio_workflow.durationInFrames },
  { id: "stc89c52-breathing", component: C_stc89c52_breathing, durationInFrames: V_stc89c52_breathing.durationInFrames },
  { id: "stc-timer-interrupt", component: C_stc_timer_interrupt, durationInFrames: V_stc_timer_interrupt.durationInFrames },
  { id: "stc-matrix-keypad", component: C_stc_matrix_keypad, durationInFrames: V_stc_matrix_keypad.durationInFrames },
  { id: "stm32-led", component: C_stm32_led, durationInFrames: V_stm32_led.durationInFrames },
  { id: "stm32-breathing", component: C_stm32_breathing, durationInFrames: V_stm32_breathing.durationInFrames },
  { id: "stm32-button", component: C_stm32_button, durationInFrames: V_stm32_button.durationInFrames },
  { id: "stm32-printf", component: C_stm32_printf, durationInFrames: V_stm32_printf.durationInFrames },
  { id: "toolchain-compare", component: C_toolchain_compare, durationInFrames: V_toolchain_compare.durationInFrames },
  { id: "theory-mcu-circuit", component: C_theory_mcu_circuit, durationInFrames: V_theory_mcu_circuit.durationInFrames },
  { id: "theory-sfr", component: C_theory_sfr, durationInFrames: V_theory_sfr.durationInFrames },
  { id: "theory-c51", component: C_theory_c51, durationInFrames: V_theory_c51.durationInFrames },
  { id: "app-smart-home", component: C_app_smart_home, durationInFrames: V_app_smart_home.durationInFrames },
  { id: "app-greenhouse", component: C_app_greenhouse, durationInFrames: V_app_greenhouse.durationInFrames },
  { id: "app-smart-car", component: C_app_smart_car, durationInFrames: V_app_smart_car.durationInFrames },
  { id: "app-energy-monitor", component: C_app_energy_monitor, durationInFrames: V_app_energy_monitor.durationInFrames },
  { id: "stc89c52-uart", component: C_stc89c52_uart, durationInFrames: V_stc89c52_uart.durationInFrames },
  { id: "avatar-lip-test", component: C_avatar_lip_test, durationInFrames: V_avatar_lip_test.durationInFrames },
];

export const FPS = 30;
export const VIDEO_W = VIDEO_SIZE.width;
export const VIDEO_H = VIDEO_SIZE.height;
