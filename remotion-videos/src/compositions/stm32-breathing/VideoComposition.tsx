import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { SCENES } from "./design";
import { Narration } from "./Narration";
import { Scene1 } from "./Scene1";
import { Scene2 } from "./Scene2";
import { Scene3 } from "./Scene3";
import { Scene4 } from "./Scene4";
import { Scene5 } from "./Scene5";
import { Scene6 } from "./Scene6";
import { Scene7 } from "./Scene7";
import { Scene8 } from "./Scene8";
import { Scene9 } from "./Scene9";
import { Scene10 } from "./Scene10";
import { Scene11 } from "./Scene11";
import { Scene12 } from "./Scene12";
import { Scene13 } from "./Scene13";
import { Scene14 } from "./Scene14";
import { Scene15 } from "./Scene15";
import { Scene16 } from "./Scene16";

const SCENE_COMPONENTS: Record<string, React.FC> = {
  s1: Scene1,
  s2: Scene2,
  s3: Scene3,
  s4: Scene4,
  s5: Scene5,
  s6: Scene6,
  s7: Scene7,
  s8: Scene8,
  s9: Scene9,
  s10: Scene10,
  s11: Scene11,
  s12: Scene12,
  s13: Scene13,
  s14: Scene14,
  s15: Scene15,
  s16: Scene16,
};

// 数据驱动：场景时序来自 timings.generated.json（旁白实测时长）
export const Stm32BreathingComposition: React.FC = () => {
  return (
    <AbsoluteFill>
      {SCENES.map((s) => {
        const C = SCENE_COMPONENTS[s.id];
        return (
          <Sequence key={s.id} from={s.start} durationInFrames={s.durFrames}>
            {C ? <C /> : null}
            <Narration sceneId={s.id} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
