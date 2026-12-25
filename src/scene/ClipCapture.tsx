"use client";

import { addAfterEffect, useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { recordClip } from "@/components/atlas/clip";
import { useAtlasStore } from "@/store/useAtlasStore";

const SETTLE_MS = 900;

export function ClipCapture() {
  const recording = useAtlasStore((state) => state.recording);
  const canvas = useThree((state) => state.gl.domElement);

  useEffect(() => {
    if (!recording) return;
    let stop = () => undefined as void;
    const timer = window.setTimeout(() => {
      const finish = () => useAtlasStore.getState().setRecording(false);
      const clip = recordClip(canvas, finish);
      if (!clip) {
        finish();
        return;
      }
      const release = addAfterEffect(clip.draw);
      stop = () => {
        release();
        clip.cancel();
      };
    }, SETTLE_MS);
    return () => {
      window.clearTimeout(timer);
      stop();
    };
  }, [recording, canvas]);

  return null;
}
