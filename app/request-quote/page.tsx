import { getMetadata } from "@/components/common/metadata";
import { RequestQuote } from "@/components/sections/Resources";

export const metadata = getMetadata("/request-quote");

export default function Page() {
  return <RequestQuote />;
}
