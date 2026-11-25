"use client";

import { useState } from "react";
import TipCalculatorXL from "./TipCalculatorXL";
import TipSheet from "./TipSheet";
import { rolesFor, type TipCrewCounts, type TipTier } from "@/lib/tips";

export default function TippingTools() {
  const [crew, setCrew] = useState<TipCrewCounts>(() => rolesFor("midRange", 2));
  const [tier, setTier] = useState<TipTier>("midRange");

  return (
    <div className="space-y-5">
      <TipCalculatorXL onCrewChange={setCrew} onTierChange={setTier} />
      <TipSheet crew={crew} tier={tier} />
    </div>
  );
}
