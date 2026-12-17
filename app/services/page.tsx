import { getMetadata } from "@/components/common/metadata";
import { ServicesList } from "@/components/sections/Services";

export const metadata = getMetadata("/services");

export default function Page() {
  return <ServicesList />;
}
