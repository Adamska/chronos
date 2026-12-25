import { Box2, type ColorSpace, DataTexture, type Texture, Texture as ImageTexture, Vector2, type WebGLRenderer } from "three";

const SLICE_ROWS = 128;

const nextFrame = (): Promise<void> => new Promise((resolve) => window.requestAnimationFrame(() => resolve()));

export async function uploadInSlices(bitmap: ImageBitmap, colorSpace: ColorSpace, renderer: WebGLRenderer, dress: (texture: Texture) => void, live: () => boolean): Promise<Texture> {
  const { width, height } = bitmap;
  const target = new DataTexture(null, width, height);
  target.colorSpace = colorSpace;
  target.generateMipmaps = true;
  dress(target);
  target.source.dataReady = false;
  target.needsUpdate = true;
  renderer.initTexture(target);

  const source = new ImageTexture(bitmap);
  const region = new Box2();
  const corner = new Vector2();
  for (let row = 0; row < height && live(); row += SLICE_ROWS) {
    const end = Math.min(height, row + SLICE_ROWS);
    region.min.set(0, row);
    region.max.set(width, end);
    target.generateMipmaps = end === height;
    renderer.copyTextureToTexture(source, target, region, corner.set(0, row));
    await nextFrame();
  }
  bitmap.close();
  return target;
}
