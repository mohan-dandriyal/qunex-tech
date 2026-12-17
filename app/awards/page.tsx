import { getMetadata } from "@/components/common/metadata";
import { Awards } from "@/components/sections/Company";

export const metadata = getMetadata("/awards");

export default function Page() {
  return <Awards />;
}
