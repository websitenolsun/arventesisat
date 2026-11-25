import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/hizmetler")({
  component: HizmetlerLayout,
});

function HizmetlerLayout() {
  return <Outlet />;
}