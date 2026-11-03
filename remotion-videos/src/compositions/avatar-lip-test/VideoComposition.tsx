import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { SCENES } from "./design";
import { Narration } from "./Narration";
import { Scene1 } from "./Scene1";

const SCENE_COMPONENTS: Record<string, React.FC> = {
  s1: Scene1,
};

// 数据驱动：场景时序来自 timings.generated.json（旁白实测时长）
export const AvatarLipTestComposition: React.FC = () => {
  return (
    <AbsoluteFill>
      {SCENES.map((s) => {
        const C = SCENE_COMPONENTS[s.id];
        return (
          <Sequence key={s.id} from={s.start} durationInFrames={s.durFrames}>
            {C ? <C /> : null}
            <Narration sceneId={s.id} scenes={SCENES} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
