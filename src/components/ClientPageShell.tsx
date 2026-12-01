"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import type {
  ClientConfig,
  ServiceCategory,
  VehicleType,
} from "@/types/clientConfig";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { HighlightsSection } from "@/components/HighlightsSection";
import { PricingGrid } from "@/components/PricingGrid";
import { WashBuilder } from "@/components/WashBuilder";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { ReviewsSection } from "@/components/ReviewsSection";
import { LocationSection } from "@/components/LocationSection";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";

interface ClientPageShellProps {
  config: ClientConfig;
}

export function ClientPageShell({ config }: ClientPageShellProps) {
  const defaultPackage =
    config.packages.find((pkg) => pkg.popular) ?? config.packages[0];

  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType>(
    config.vehicles[0]?.id ?? "car"
  );
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    defaultPackage?.id ?? ""
  );
  const [packageFilter, setPackageFilter] = useState<"all" | ServiceCategory>(
    "all"
  );

  const handleSelectPackageFromGrid = (
    packageId: string,
    vehicle: VehicleType
  ) => {
    setSelectedVehicle(vehicle);
    setSelectedPackageId(packageId);
    const chosen = config.packages.find((pkg) => pkg.id === packageId);
    if (chosen) {
      setPackageFilter(chosen.category);
    }

    const builderEl = document.getElementById("wash-builder");
    if (builderEl) {
      builderEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <Navbar config={config} />

      <main className="flex-1">
        <Hero config={config} />

        <HighlightsSection config={config} />

        <PricingGrid
          config={config}
          selectedVehicle={selectedVehicle}
          onSelectVehicle={setSelectedVehicle}
          onSelectPackage={handleSelectPackageFromGrid}
        />

        {config.features.enableBookingBuilder && (
          <WashBuilder
            config={config}
            selectedVehicle={selectedVehicle}
            selectedPackageId={selectedPackageId}
            packageFilter={packageFilter}
            onChangePackageFilter={setPackageFilter}
            onChangeVehicle={setSelectedVehicle}
            onChangePackage={setSelectedPackageId}
          />
        )}

        <BeforeAfterSlider config={config} />

        <ReviewsSection config={config} />

        <LocationSection config={config} />
      </main>

      <Footer config={config} />

      <MobileStickyBar config={config} />
    </MotionConfig>
  );
}
