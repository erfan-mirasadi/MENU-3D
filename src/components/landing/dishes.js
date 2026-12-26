const MEDIA = "https://media.menu-3d.com";

// `size` is the plate's real width in cm, `turn` the angle (rad) it first faces the visitor with.
// `scale` shrinks tall dishes, which would otherwise look oversized next to flat plates.
export const DISHES = [
  {
    id: "pizza",
    model: `${MEDIA}/liman-coast/1769718504950-pizza-opt.glb`,
    price: 290,
    size: 30,
    turn: 0,
  },
  {
    id: "cappuccino",
    model: `${MEDIA}/liman-coast/demo/coffe-opt.glb`,
    price: 95,
    size: 16,
    scale: 0.7,
    turn: 4.71,
  },
  {
    id: "strawberry",
    model: `${MEDIA}/liman-coast/demo/strawberry-cake.glb`,
    price: 340,
    size: 24,
    turn: 1.6,
  },
  {
    id: "croissant",
    model: `${MEDIA}/liman-coast/demo/croissant.glb`,
    price: 95,
    size: 20,
    turn: 0.6,
  },
  {
    id: "mixed",
    model: `${MEDIA}/feredli/1773173769502-ghafghazi2-opt.glb`,
    price: 700,
    size: 26,
    turn: 0,
  },
  {
    id: "carrot",
    model: `${MEDIA}/liman-coast/demo/carrot-cake.glb`,
    price: 280,
    size: 23,
    turn: 0,
  },
];
