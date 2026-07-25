import { SiteNavLink } from "@/components/SiteNavLink";
import GutFuelLogo from "@/components/GutFuelLogo";

export function Logo() {
  return <GutFuelLogo />;
}

export function NavLink({ href, label, onNavigate }: { href: string; label: string; onNavigate?: () => void }) {
  return <SiteNavLink href={href} label={label} onNavigate={onNavigate} />;
}
