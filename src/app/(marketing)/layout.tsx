import MegaMenuNavbar from "@/components/navigation/MegaMenuNavbar";
import FooterExpanded from "@/components/navigation/FooterExpanded";
import StatusBar from "@/components/navigation/StatusBar";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <StatusBar />
      <MegaMenuNavbar />
      <main>{children}</main>
      <FooterExpanded />
    </>
  );
}
