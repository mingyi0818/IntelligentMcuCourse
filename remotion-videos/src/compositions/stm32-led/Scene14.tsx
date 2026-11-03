import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s14 两个新手坑
export const Scene14: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="避坑指南">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <SceneTitle
          index="13 / 血泪经验"
          title="两个最常见的坑"
          sub="踩过一次就忘不掉"
          startFrame={frame}
        />

        <div style={{ marginTop: 50, display: "flex", flexDirection: "column", gap: 30, flex: 1 }}>
          {[
            {
              t: "忘记配置 Serial Wire",
              s: "症状",
              sd: "下载一次程序后，第二次连不上芯片",
              f: "修复",
              fd: "把 BOOT0 拉高进入系统存储器启动模式，用 ST-Link 连接后全片擦除，再恢复",
              c: COLORS.red,
            },
            {
              t: "代码写在 USER CODE 区外",
              s: "症状",
              sd: "重新生成工程后，自己写的代码凭空消失",
              f: "预防",
              fd: "所有自写代码放进 USER CODE BEGIN / END 块内；重要改动前先备份",
              c: COLORS.orange,
            },
          ].map((x, i) => (
            <div
              key={x.t}
              style={{
                ...fadeSlideUp(frame, 26 + i * 26),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderLeft: `5px solid ${x.c}`,
                borderRadius: 16,
                padding: "26px 32px",
              }}
            >
              <div style={{ color: x.c, fontSize: 32, fontWeight: 800, marginBottom: 20 }}>{x.t}</div>
              <div style={{ display: "flex", gap: 40 }}>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "inline-block",
                      padding: "4px 14px",
                      borderRadius: 999,
                      background: `${COLORS.red}26`,
                      color: COLORS.red,
                      fontSize: 21,
                      marginBottom: 10,
                    }}
                  >
                    {x.s}
                  </div>
                  <div style={{ color: COLORS.text, fontSize: 25, lineHeight: 1.5 }}>{x.sd}</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "inline-block",
                      padding: "4px 14px",
                      borderRadius: 999,
                      background: `${COLORS.green}26`,
                      color: COLORS.green,
                      fontSize: 21,
                      marginBottom: 10,
                    }}
                  >
                    {x.f}
                  </div>
                  <div style={{ color: COLORS.text, fontSize: 25, lineHeight: 1.5 }}>{x.fd}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 26 }}>
          <Note color={COLORS.yellow} frame={frame} start={128}>
            另外：<span style={{ fontWeight: 700 }}>永远不要用 HAL_Delay 做精确计时</span>，要精确定时请上定时器
          </Note>
        </div>
      </div>
    </Frame>
  );
};
