import dynamic from "next/dynamic";
import { TEMPLATE_COLORS } from "../restaurantMenu";

const layouts = {
  modern: dynamic(() => import("@/components/templates/modern/ModernLayout")),
  classic: dynamic(
    () => import("@/components/templates/classic/ClassicLayout"),
  ),
  minimal: dynamic(
    () => import("@/components/templates/minimal/MinimalLayout"),
  ),
  immersive: dynamic(
    () => import("@/components/templates/immersive/ImmersiveLayout"),
  ),
  "three-d": dynamic(
    () => import("@/components/templates/three-d/ThreeDLayout"),
  ),
};

export default function ClientWrapper({
  restaurant,
  categories,
  tableId,
  featuredProducts,
  isGuestMode,
}) {
  const style = restaurant.template_style;
  const sharedProps = {
    restaurant,
    categories,
    tableId,
    featuredProducts,
    isGuestMode,
  };

  const renderLayout = () => {
    const LayoutComponent = layouts[style];
    if (LayoutComponent) {
      return <LayoutComponent {...sharedProps} />;
    }
    return (
      <div className="flex h-screen items-center justify-center bg-black text-white">
        <p>⚠️ Template not found!</p>
      </div>
    );
  };

  return (
    <>
      <style>{`
        body { background-color: ${TEMPLATE_COLORS[style]} !important; }
      `}</style>
      {renderLayout()}
    </>
  );
}
