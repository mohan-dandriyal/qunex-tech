import { getMetadata } from "@/components/common/metadata";
import { BlogList } from "@/components/sections/Blog";

export const metadata = getMetadata("/blog");

export default function Page() {
  return <BlogList />;
}
