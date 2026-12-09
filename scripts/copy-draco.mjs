import { cp, mkdir } from "node:fs/promises";

const runtime = new URL("../node_modules/three/examples/jsm/libs/draco/gltf/", import.meta.url);
const output = new URL("../public/draco/", import.meta.url);
await mkdir(output, { recursive: true });
await cp(runtime, output, { recursive: true });
