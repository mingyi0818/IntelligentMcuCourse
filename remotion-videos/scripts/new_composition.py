# -*- coding: utf-8 -*-
"""
new_composition.py — 新建一支视频的组合脚手架

生成：
  src/compositions/<id>/design.ts           （薄包装：常量来自 _shared，SCENES/VIDEO 来自 timings）
  src/compositions/<id>/Frame.tsx           （品牌条包装层，brand 由参数指定）
  src/compositions/<id>/Narration.tsx       （注入本组合 SCENES 的包装层）
  src/compositions/<id>/VideoComposition.tsx（数据驱动，按场景数生成）
  src/compositions/<id>/Scene1..N.tsx       （占位实现，后续逐个替换）
  并在 registry.ts 中登记该组合

用法：
  python new_composition.py --id theory-mcu-intro --scenes 10 --brand "单片机原理及应用"
"""
import argparse
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "src", "compositions")


def write(path: str, content: str):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    if os.path.exists(path):
        print(f"  跳过(已存在): {os.path.relpath(path, ROOT)}")
        return
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"  新建: {os.path.relpath(path, ROOT)}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--id", required=True)
    ap.add_argument("--scenes", type=int, required=True)
    ap.add_argument("--brand", default="单片机原理及应用")
    ap.add_argument("--title", default="")
    a = ap.parse_args()

    cid, n, brand = a.id, a.scenes, a.brand
    d = os.path.join(SRC, cid)

    write(os.path.join(d, "design.ts"), f'''import timings from "./timings.generated.json";
import {{
  COLORS as BASE_COLORS,
  FONT as BASE_FONT,
  MONO as BASE_MONO,
  AVATAR as BASE_AVATAR,
  TimingScene,
}} from "../_shared/design-base";

export const COLORS = BASE_COLORS;
export const FONT = BASE_FONT;
export const MONO = BASE_MONO;
export const AVATAR = BASE_AVATAR;
export type {{ TimingScene }};

export const SCENES = timings.scenes as TimingScene[];

export const VIDEO = {{
  fps: timings.fps,
  width: 1920,
  height: 1080,
  durationInFrames: timings.total,
}};
''')

    write(os.path.join(d, "Frame.tsx"), f'''import React from "react";
import {{ Frame as SharedFrame }} from "../_shared/Frame";

export const Frame: React.FC<{{
  children: React.ReactNode;
  label?: string;
}}> = ({{ children, label }}) => (
  <SharedFrame brand="{brand}" label={{label}}>
    {{children}}
  </SharedFrame>
);
''')

    write(os.path.join(d, "Narration.tsx"), '''import React from "react";
import { Narration as SharedNarration } from "../_shared/Narration";
import { SCENES } from "./design";

export const Narration: React.FC<{ sceneId: string }> = ({ sceneId }) => (
  <SharedNarration sceneId={sceneId} scenes={SCENES} />
);
''')

    imports = "\n".join(
        f'import {{ Scene{i} }} from "./Scene{i}";' for i in range(1, n + 1)
    )
    mapping = "\n".join(f"  s{i}: Scene{i}," for i in range(1, n + 1))
    comp_name = "".join(p.capitalize() for p in cid.split("-")) + "Composition"

    write(os.path.join(d, "VideoComposition.tsx"), f'''import React from "react";
import {{ AbsoluteFill, Sequence }} from "remotion";
import {{ SCENES }} from "./design";
import {{ Narration }} from "./Narration";
{imports}

const SCENE_COMPONENTS: Record<string, React.FC> = {{
{mapping}
}};

// 数据驱动：场景时序来自 timings.generated.json（旁白实测时长）
export const {comp_name}: React.FC = () => {{
  return (
    <AbsoluteFill>
      {{SCENES.map((s) => {{
        const C = SCENE_COMPONENTS[s.id];
        return (
          <Sequence key={{s.id}} from={{s.start}} durationInFrames={{s.durFrames}}>
            {{C ? <C /> : null}}
            <Narration sceneId={{s.id}} />
          </Sequence>
        );
      }})}}
    </AbsoluteFill>
  );
}};
''')

    title = a.title or cid
    for i in range(1, n + 1):
        write(os.path.join(d, f"Scene{i}.tsx"), f'''import React from "react";
import {{ useCurrentFrame }} from "remotion";
import {{ Frame }} from "./Frame";
import {{ COLORS, FONT, AVATAR }} from "./design";
import {{ fadeSlideUp }} from "../_shared/anim";

// TODO: 待制作 —— {title} 场景 {i}
export const Scene{i}: React.FC = () => {{
  const frame = useCurrentFrame();
  return (
    <Frame label="场景 {i}">
      <div
        style={{
          padding: `60px ${{AVATAR.safeRight}}px 40px 60px`,
          fontFamily: FONT,
        }}
      >
        <div
          style={{
            ...fadeSlideUp(frame, 0),
            color: COLORS.text,
            fontSize: 48,
            fontWeight: 700,
          }}
        >
          场景 {i}：待制作
        </div>
        <div style={{ ...fadeSlideUp(frame, 12), color: COLORS.muted, fontSize: 28, marginTop: 24 }}>
          {title}
        </div>
      </div>
    </Frame>
  );
}};
''')

    # 登记到 registry.ts
    reg = os.path.join(SRC, "registry.ts")
    s = open(reg, encoding="utf-8").read()
    if f'"{cid}"' not in s:
        s = s.replace(
            'import { VIDEO as V1 } from "./stc89c52-led/design";',
            f'import {{ VIDEO as V1 }} from "./stc89c52-led/design";\n'
            f'import {{ VIDEO as V_{cid.replace("-", "_")} }} from "./{cid}/design";\n'
            f'import {{ {comp_name} as C_{cid.replace("-", "_")} }} from "./{cid}/VideoComposition";',
        )
        s = s.replace(
            '];\n\nexport const FPS',
            f'  {{ id: "{cid}", component: C_{cid.replace("-", "_")}, durationInFrames: V_{cid.replace("-", "_")}.durationInFrames }},\n];\n\nexport const FPS',
        )
        open(reg, "w", encoding="utf-8").write(s)
        print(f"  已登记 registry: {cid}")
    print(f"\n完成。组合 id={cid}, 场景数={n}")


if __name__ == "__main__":
    main()
