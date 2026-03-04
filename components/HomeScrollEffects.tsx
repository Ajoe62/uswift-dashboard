"use client";

import dynamic from "next/dynamic";

const ScrollEffects = dynamic(() => import("@/components/ScrollEffects"), {
  ssr: false,
});

export default function HomeScrollEffects() {
  return <ScrollEffects />;
}
