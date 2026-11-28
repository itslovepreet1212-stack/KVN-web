import { SectionHeading } from "@/components/shared/section-heading";
import { LaneDivider } from "@/components/shared/lane-divider";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-20 md:px-6 md:py-28">
      <SectionHeading
        label="Under construction"
        title="KVN Transport Inc — site in build."
        lede="The full home page lands in milestone (b). Layout, tokens, fonts and the logo are in place."
      />
      <LaneDivider className="mt-16" />
    </div>
  );
}
