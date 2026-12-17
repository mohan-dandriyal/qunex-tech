import { getMetadata } from "@/components/common/metadata";
import { Contact } from "@/components/sections/Resources";

export const metadata = getMetadata("/contact");

export default function Page() {
  return <Contact />;
}
