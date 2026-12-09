"""Build the original, uncompressed wheat emblem with Blender."""
from math import radians
from pathlib import Path

import bpy

bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
material = bpy.data.materials.new("Harvest gold")
material.diffuse_color = (0.72, 0.43, 0.09, 1.0)

bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=0.023, depth=0.51, location=(0, 0, -0.05))
parts = [bpy.context.object]
for x, height, angle in [(0, 0.23, 0), (-0.09, 0.10, 42), (0.09, 0.05, -42), (-0.09, -0.04, 48), (0.09, -0.09, -48)]:
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, location=(x, 0, height))
    grain = bpy.context.object
    grain.rotation_euler.y = radians(angle)
    grain.scale = (0.056, 0.04, 0.115)
    parts.append(grain)
for part in parts:
    part.select_set(True)
bpy.ops.object.join()
emblem = bpy.context.object
emblem.name = "Wheat emblem"
emblem.data.materials.append(material)
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
bpy.ops.object.shade_smooth()

output = Path(__file__).resolve().parents[1] / "public" / "models" / "wheat-uncompressed.glb"
bpy.ops.export_scene.gltf(
    filepath=str(output),
    export_format="GLB",
)
