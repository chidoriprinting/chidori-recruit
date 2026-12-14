import {
  Baby,
  BookOpen,
  Briefcase,
  CookingPot,
  CreditCard,
  GraduationCap,
  Mountain,
  Newspaper,
  PackageSearch,
  School,
  Smile,
  Truck,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  book: BookOpen,
  briefcase: Briefcase,
  baby: Baby,
  graduation: GraduationCap,
  smile: Smile,
  newspaper: Newspaper,
  cooking: CookingPot,
  mountain: Mountain,
  search: PackageSearch,
  truck: Truck,
  school: School,
  card: CreditCard,
};

export function Icon({ name, className, color }: { name: string; className?: string; color?: string }) {
  const Cmp = icons[name] ?? BookOpen;
  return <Cmp className={className} color={color} aria-hidden="true" />;
}
