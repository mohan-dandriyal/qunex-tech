import { getMetadata } from "@/components/common/metadata";
import { PortfolioList } from "@/components/sections/Portfolio";

export const metadata = getMetadata("/portfolio");

export default function Page() {
  return <PortfolioList />;
}
