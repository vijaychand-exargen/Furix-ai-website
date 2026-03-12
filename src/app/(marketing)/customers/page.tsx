import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import { customersOverview } from "@/lib/content/customers";

export const metadata = {
  title: "Customers | Furix AI",
  description:
    "From startups to enterprises and government agencies, Furix AI delivers autonomous security that scales with your organization.",
};

export default function CustomersPage() {
  return <ProductDetailTemplate content={customersOverview} />;
}
