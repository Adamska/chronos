"use client";

import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { splitHook } from "@/components/story/narrative";
import { composePoster, downloadBlob } from "@/components/atlas/poster";
import { storyOf } from "@/data/story";
import { translate } from "@/i18n/dictionaries";
import { useAtlasStore } from "@/store/useAtlasStore";
import { useChronosStore } from "@/store/useChronosStore";

export function PosterCapture() {
  const nonce = useAtlasStore((state) => state.posterNonce);
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  const camera = useThree((state) => state.camera);

  useEffect(() => {
    if (nonce === 0) return;
    gl.render(scene, camera);
    const snapshot = gl.domElement.toDataURL("image/png");
    const { campaign, year, mode, stepIndex } = useChronosStore.getState();
    const step = campaign && mode === "story" ? storyOf(campaign).steps[stepIndex] : undefined;
    const title = step?.title ?? translate("mode.atlas");
    const caption = step ? splitHook(step.narration)[0] : null;
    void composePoster(snapshot, title, year, caption).then((blob) => {
      if (blob) downloadBlob(blob, `chronos-${campaign?.id ?? "atlas"}-${Math.round(year)}.png`);
    });
  }, [nonce, gl, scene, camera]);

  return null;
}
