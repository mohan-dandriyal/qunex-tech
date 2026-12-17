import { getMetadata } from "@/components/common/metadata";
import { Careers } from "@/components/sections/Company";

export const metadata = getMetadata("/careers");

export default function Page() {
  return <Careers />;
}
