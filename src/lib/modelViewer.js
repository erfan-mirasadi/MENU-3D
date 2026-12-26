let loading;

// iPhones open AR from a USDZ file that model-viewer builds on the fly. Its exporter
// rejects KTX2 textures and silently skips unlit materials, which is what our optimised
// scans are made of, so both are converted just before the export runs.
async function register() {
  const [{ USDZExporter }, textureUtils, { MeshStandardMaterial }] =
    await Promise.all([
      import("three/examples/jsm/exporters/USDZExporter.js"),
      import("three/examples/jsm/utils/WebGLTextureUtils.js"),
      import("three"),
      import("@google/model-viewer"),
    ]);

  const { parseAsync } = USDZExporter.prototype;
  USDZExporter.prototype.parseAsync = async function (scene, options) {
    const unlitMeshes = [];
    scene.traverse((node) => {
      if (!node.isMesh || !node.material.isMeshBasicMaterial) return;
      unlitMeshes.push([node, node.material]);
      const { map, color, opacity, transparent, alphaTest, side } = node.material;
      node.material = new MeshStandardMaterial({
        map,
        color,
        opacity,
        transparent,
        alphaTest,
        side,
      });
    });

    this.setTextureUtils(textureUtils);
    try {
      return await parseAsync.call(this, scene, options);
    } finally {
      unlitMeshes.forEach(([mesh, material]) => (mesh.material = material));
    }
  };
}

export const loadModelViewer = () => (loading ??= register());
