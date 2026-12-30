import { SarjomLoader } from "@/components/ui/SarjomLoader";

export default function Loading() {
  return (
    <SarjomLoader
      subtitle="Thanks for using Sarjom Exam"
      headline="Let us find it for you"
      delayMs={150}
    />
  );
}
