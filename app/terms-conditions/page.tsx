import { PolicyData } from "@/types/template.type";
import { getMetadata } from "@/components/common/metadata";
import { Legal } from "@/components/sections/Resources";

export const metadata = getMetadata("/terms-conditions");

export default function Page() {
  return <Legal path="/terms-conditions" doc={PolicyData.TermsPolicy} />;
}
