import { getMetadata } from "@/components/common/metadata";
import { Sitemap } from "@/components/sections/Resources";

export const metadata = getMetadata("/sitemap");

export default function Page() {
  return <Sitemap />;
}
