import { CaseStudies } from "@/components/case-studies";
import { getVisitorCountry } from "@/lib/visitor-country";

export async function CaseStudiesGate() {
  const country = await getVisitorCountry();
  if (country !== "NL") return null;
  return <CaseStudies />;
}
