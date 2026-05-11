import MegaMenuNavbar from "@/components/navigation/MegaMenuNavbar";
import FooterExpanded from "@/components/navigation/FooterExpanded";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <MegaMenuNavbar />
      <main>{children}</main>
      <FooterExpanded />
    </>
  );
}
