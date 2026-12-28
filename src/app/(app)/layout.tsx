import { AppShell } from "@/components/layout/app-shell";

/** Signed-in area: everything with the sidebar and top bar. */
export default function AppLayout({ children }: LayoutProps<"/">) {
  return <AppShell>{children}</AppShell>;
}
