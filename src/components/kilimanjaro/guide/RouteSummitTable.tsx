import { ROUTES } from "@/data/kilimanjaro";
import { PACKAGES, resolveDays } from "@/data/kilimanjaro-packages";

const routeRows = ROUTES.map((route) => {
  const routePackages = PACKAGES.filter((pkg) => pkg.route === route.slug).sort((a, b) => b.days - a.days);
  const pkg = routePackages[0];
  if (!pkg) return { route, packageName: "", summitCamp: "", rimPoint: "", startAltitude: "", notes: "" };
  const days = resolveDays(pkg);
  const summitIndex = days.findIndex((day) => day.highM >= 5700);
  const summitDay = summitIndex >= 0 ? days[summitIndex] : undefined;
  const campDay = summitIndex > 0 ? days[summitIndex - 1] : undefined;
  const summitCamp = summitDay?.from ?? "";
  const rimPoint = route.slug === "marangu" || route.slug === "rongai" ? "Gilman's Point" : "Stella Point";
  return {
    route,
    packageName: pkg.name,
    summitCamp,
    rimPoint: summitDay ? rimPoint : "",
    startAltitude: campDay ? `${campDay.sleepM.toLocaleString()} m` : "",
    notes: summitDay ? `${pkg.days}-day package · listed summit day ${summitDay.hours}` : "",
  };
});

export default function RouteSummitTable() {
  return (
    <div className="not-prose overflow-x-auto rounded-2xl border border-sand bg-white">
      <table className="w-full min-w-[760px] text-left text-sm">
        <caption className="p-4 text-left text-sm text-muted">Route summit-camp information derived from the listed package day segments. The longest listed package is used where a route has several options.</caption>
        <thead className="bg-forest text-white"><tr><th scope="col" className="p-4">Route</th><th scope="col" className="p-4">Summit camp</th><th scope="col" className="p-4">Crater rim point</th><th scope="col" className="p-4">Approximate start altitude</th><th scope="col" className="p-4">Listed package</th></tr></thead>
        <tbody>
          {routeRows.map((row) => <tr key={row.route.slug} className="border-t border-sand"><th scope="row" className="p-4 font-semibold text-earth">{row.route.name}</th><td className="p-4 text-muted">{row.summitCamp || null}</td><td className="p-4 text-muted">{row.rimPoint || null}</td><td className="p-4 text-muted">{row.startAltitude || null}</td><td className="p-4 text-muted">{row.packageName || null}{row.notes ? <span className="mt-1 block text-xs">{row.notes}</span> : null}</td></tr>)}
        </tbody>
      </table>
      <p className="px-4 pb-4 text-xs leading-5 text-muted">Times and altitudes are typical. Your guide sets the exact plan on the day.</p>
    </div>
  );
}
