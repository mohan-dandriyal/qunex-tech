import { getMetadata } from "@/components/common/metadata";
import { WhyChooseUs } from "@/components/sections/Company";

export const metadata = getMetadata("/why-choose-us");

export default function Page() {
  return <WhyChooseUs />;
}
