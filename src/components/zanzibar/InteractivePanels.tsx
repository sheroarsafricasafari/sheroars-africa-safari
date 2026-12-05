"use client";

import dynamic from "next/dynamic";

const panelLoading = () => <div aria-hidden="true" className="min-h-40 animate-pulse rounded-3xl bg-[var(--zn-lagoon)]/10 motion-reduce:animate-none" />;

export const LazyPriceMatrix = dynamic(() => import("./PriceMatrix"), { ssr: true, loading: panelLoading });
export const LazySpiceGrid = dynamic(() => import("./SpiceGrid"), { ssr: true, loading: panelLoading });
export const LazyTideFlat = dynamic(() => import("./TideFlat"), { ssr: true, loading: panelLoading });
export const LazyCoastMatcher = dynamic(() => import("./CoastMatcher"), { ssr: true, loading: panelLoading });
export const LazySunPath = dynamic(() => import("./SunPath"), { ssr: true, loading: panelLoading });
export const LazyStayIslandMap = dynamic(() => import("./StayDecisionTools").then((module) => module.StayIslandMap), { ssr: true, loading: panelLoading });
export const LazyStayMatcher = dynamic(() => import("./StayDecisionTools").then((module) => module.StayMatcher), { ssr: true, loading: panelLoading });
export const LazyPackageFinder = dynamic(() => import("./PackageFinder"), { ssr: true, loading: panelLoading });
