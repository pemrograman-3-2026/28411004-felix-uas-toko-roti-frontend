import { Clapperboard, Croissant, FolderOpen, LayoutDashboard, LayoutList, Package } from "lucide-react";

export const adminMenu = [
  { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/admin/kategori", icon: FolderOpen, label: "Kategori" },
  { to: "/admin/roti", icon: Croissant, label: "Roti" },
];

export type IMenu = typeof adminMenu