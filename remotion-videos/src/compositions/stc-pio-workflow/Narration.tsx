import React from "react";
import { Narration as SharedNarration } from "../_shared/Narration";
import { SCENES } from "./design";

export const Narration: React.FC<{ sceneId: string }> = ({ sceneId }) => (
  <SharedNarration sceneId={sceneId} scenes={SCENES} />
);
