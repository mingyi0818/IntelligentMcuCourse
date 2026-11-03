import React from "react";
import { loadFont } from "@remotion/google-fonts/JetBrainsMono";
import { COLORS } from "./design-base";

const { fontFamily: mono } = loadFont();

// 代码展示块（行内轻量着色：注释灰、预处理橙、其余浅蓝）
// lang 显示在标题栏右侧（如 C51 / HAL C / SDCC）
export const CodeBlock: React.FC<{
  code: string;
  title?: string;
  lang?: string;
  fontSize?: number;
  lineHeight?: number;
}> = ({ code, title, lang = "C51", fontSize = 23, lineHeight = 1.6 }) => {
  const lines = code.replace(/\n$/, "").split("\n");
  return (
    <div
      style={{
        background: COLORS.codeBg,
        border: "1px solid #1e2d4d",
        borderRadius: 14,
        overflow: "hidden",
        width: "100%",
        boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
      }}
    >
      <div
        style={{
          background: COLORS.panel,
          padding: "12px 18px",
          color: COLORS.muted,
          fontSize: 18,
          borderBottom: "1px solid #1e2d4d",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>{title ?? "main.c"}</span>
        <span style={{ color: COLORS.orange }}>{lang}</span>
      </div>
      <pre
        style={{
          margin: 0,
          padding: "20px 24px",
          fontFamily: mono,
          fontSize,
          lineHeight,
          color: "#cfe3ff",
          whiteSpace: "pre",
        }}
      >
        {lines.map((ln, i) => {
          const trimmed = ln.trim();
          const isComment = trimmed.startsWith("//");
          const isDir = trimmed.startsWith("#");
          return (
            <div
              key={i}
              style={{
                color: isComment
                  ? "#6b819c"
                  : isDir
                  ? COLORS.orange
                  : "#cfe3ff",
              }}
            >
              {ln || " "}
            </div>
          );
        })}
      </pre>
    </div>
  );
};
