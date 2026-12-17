import { getMetadata } from "@/components/common/metadata";
import { IndustriesList } from "@/components/sections/Industries";

export const metadata = getMetadata("/industries");

export default function Page() {
  return <IndustriesList />;
}
