import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import { assetInventory } from "@/lib/content/platform";

export const metadata = {
  title: "Asset Inventory | Furix AI",
  description:
    "Complete asset discovery and continuous inventory across cloud, on-prem, and hybrid environments — agentless and always up to date.",
};

export default function AssetInventoryPage() {
  return <ProductDetailTemplate content={assetInventory} />;
}
