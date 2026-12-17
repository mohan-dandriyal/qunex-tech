import { getMetadata } from "@/components/common/metadata";
import { Testimonials } from "@/components/sections/Company";

export const metadata = getMetadata("/testimonials");

export default function Page() {
  return <Testimonials />;
}
