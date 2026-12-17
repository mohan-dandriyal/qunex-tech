import { PolicyData } from "@/types/template.type";
import { getMetadata } from "@/components/common/metadata";
import { Legal } from "@/components/sections/Resources";

export const metadata = getMetadata("/privacy-policy");

export default function Page() {
  return <Legal path="/privacy-policy" doc={PolicyData.PrivacyPolicy} />;
}
