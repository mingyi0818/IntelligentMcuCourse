/*
 * Project: 11-breathing-led Software PWM Breathing LED
 * Platform: STC89C52RC
 * Crystal: 11.0592 MHz
 * Function: STC89C52RC has no hardware PWM, so Timer0 fires every 100us and a
 *           software counter compares against the duty value, producing a 100Hz
 *           PWM on P3.5 (LED1). The duty ramps 0 -> 100 -> 0 to create the
 *           breathing effect; the brightness step is updated every 20ms.
 * Pin: P3.5 -> LED1 (active low, common anode board)
 */
#include <reg52.h>

sbit LED1 = P3^5;

/* ---- PWM 参数 ---- */
#define PWM_PERIOD      100    /* 一个 PWM 周期 = 100 次 100us 中断 → 100Hz，无频闪 */
#define PWM_STEP_TICKS  200    /* 每 200 次中断（= 20ms）调整一次占空比 */

/*
 * 为什么取 100us：若 PWM 周期取 100 个 1ms，频率仅 10Hz，肉眼可见闪烁；
 * 改为 100 个 100us（100Hz）后无频闪，亮度调节仍靠累计 20ms 实现。
 *
 * 机器周期 = 12 / 11.0592MHz ≈ 1.085us
 * 定时 100us 需要 100 / 1.085 ≈ 92 个机器周期
 * 初值 = 65536 - 92 = 65444 = 0xFFA4
 * ∴ TH0 = 0xFF, TL0 = 0xA4
 */
#define T0H  0xFF
#define T0L  0xA4

/* ---- 全局状态 ---- */
unsigned char pwm_cnt  = 0;   /* PWM 周期内计数 0~99 */
unsigned char duty     = 0;   /* 当前占空比 0~100 */
signed   char  dir     = 1;   /* 亮度变化方向：+1 变亮，-1 变暗 */
unsigned int   step_tick = 0; /* 用于累计 20ms */

/*
 * Timer0 初始化：方式 1（16 位定时），100us 中断一次
 */
void Timer0_Init(void)
{
    TMOD &= 0xF0;    /* 保留 T1 设置，清空 T0 的 M1/M0 */
    TMOD |= 0x01;    /* T0 方式 1：16 位定时器 */
    TH0 = T0H;
    TL0 = T0L;
    ET0 = 1;         /* 开 T0 中断 */
    TR0 = 1;         /* 启动 T0 */
    EA  = 1;         /* 开总中断 */
}

/*
 * T0 中断服务程序：每 100us 进入一次
 * 1) 生成 PWM：pwm_cnt 小于 duty 则输出低电平（点亮），否则输出高电平（熄灭）
 * 2) 每 20ms 调整一次 duty，实现呼吸渐变
 */
void Timer0_ISR(void) interrupt 1
{
    /* 重装初值 */
    TH0 = T0H;
    TL0 = T0L;

    /* ---- 产生 PWM 波形 ---- */
    if (pwm_cnt < duty)
        LED1 = 0;    /* 导通：共阳板为低电平点亮 */
    else
        LED1 = 1;    /* 截止：熄灭 */

    pwm_cnt++;
    if (pwm_cnt >= PWM_PERIOD)   /* 一个完整 PWM 周期结束 */
        pwm_cnt = 0;

    /* ---- 每 20ms 调整一次占空比 ---- */
    step_tick++;
    if (step_tick >= PWM_STEP_TICKS)   /* 200 × 100us = 20ms */
    {
        step_tick = 0;

        if (dir > 0)
        {
            if (duty >= 100)
            {
                duty = 100;
                dir = -1;        /* 到顶，转为变暗 */
            }
            else
                duty++;
        }
        else
        {
            if (duty == 0)
                dir = 1;         /* 到底，转为变亮 */
            else
                duty--;
        }
    }
}

void main(void)
{
    /* 上电先熄灭 LED，避免随机状态 */
    LED1 = 1;

    Timer0_Init();

    while (1)
    {
        /* 所有工作都在中断里完成，主循环空转 */
    }
}
