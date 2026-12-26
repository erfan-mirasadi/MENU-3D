const MEDIA = "https://media.menu-3d.com";

// `size` is the plate's real width in cm, `turn` the angle (rad) it first faces the visitor with.
// `scale` shrinks tall dishes, which would otherwise look oversized next to flat plates.
export const DISHES = [
  {
    id: "pizza",
    model: `${MEDIA}/liman-coast/1769718504950-pizza-opt.glb`,
    size: 30,
    turn: 0,
  },
  {
    id: "cappuccino",
    model: `${MEDIA}/liman-coast/demo/coffe-opt.glb`,
    size: 16,
    scale: 0.7,
    turn: 4.71,
  },
  {
    id: "steak",
    model: `${MEDIA}/liman-coast/demo/florence-steak.glb`,
    size: 30,
    turn: 0,
  },
  {
    id: "croissant",
    model: `${MEDIA}/liman-coast/demo/croissant.glb`,
    size: 20,
    turn: 0.6,
  },
  {
    id: "mixed",
    model: `${MEDIA}/feredli/1773173769502-ghafghazi2-opt.glb`,
    size: 26,
    turn: 0,
  },
  {
    id: "carrot",
    model: `${MEDIA}/liman-coast/demo/carrot-cake.glb`,
    size: 23,
    turn: 0,
  },
];
