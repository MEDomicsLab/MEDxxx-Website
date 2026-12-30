const scenes = import.meta.glob("/src/scenes/**/*.jsx", { eager: true, import: "default" });

export const sceneFor = (animation) => scenes[animation?.src] ?? null;
