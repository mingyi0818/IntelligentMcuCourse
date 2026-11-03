import React from "react";
import { Narration as SharedNarration } from "../_shared/Narration";
import { SCENES } from "./design";

// 包装共享 Narration，注入本组合的场景时间轴
export const Narration: React.FC<{ sceneId: string }> = ({ sceneId }) => (
  <SharedNarration sceneId={sceneId} scenes={SCENES} />
);
