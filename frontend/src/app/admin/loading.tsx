import { SarjomLoader } from "@/components/ui/SarjomLoader";

export default function AdminLoading() {
  return (
    <SarjomLoader
      subtitle="Sarjom Admin Studio"
      headline="Loading your workspace"
      delayMs={150}
    />
  );
}
