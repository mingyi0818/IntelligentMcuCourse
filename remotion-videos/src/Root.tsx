import React from "react";
import { Composition } from "remotion";
import { COMPOSITIONS, FPS, VIDEO_W, VIDEO_H } from "./compositions/registry";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {COMPOSITIONS.map((c) => (
        <React.Fragment key={c.id}>
          <Composition
            id={c.id}
            component={c.component}
            durationInFrames={c.durationInFrames}
            fps={FPS}
            width={VIDEO_W}
            height={VIDEO_H}
          />
        </React.Fragment>
      ))}
    </>
  );
};
