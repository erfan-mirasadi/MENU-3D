"use client";
import { createContext, useContext, useState } from "react";
import { DISHES } from "./dishes";

const DishContext = createContext(null);

export const useDish = () => useContext(DishContext);

export default function DishProvider({ children }) {
  const [dish, setDish] = useState(DISHES[0]);
  return <DishContext value={{ dish, setDish }}>{children}</DishContext>;
}
