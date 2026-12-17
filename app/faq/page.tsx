import { getMetadata } from "@/components/common/metadata";
import { FaqPage } from "@/components/sections/Resources";

export const metadata = getMetadata("/faq");

export default function Page() {
  return <FaqPage />;
}
