import DepthText from "@/components/depth-text";
import Topography from "@/components/topography";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Topography />
      </div>
      <div className="relative z-10">
        <DepthText text="Raniery" />
      </div>
    </div>
  );
}
