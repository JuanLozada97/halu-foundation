import { createFileRoute, redirect } from "@tanstack/react-router";

// The editor can retain /index as the start page after the stack migration.
export const Route = createFileRoute("/index/")({
  beforeLoad: () => {
    throw redirect({ to: "/", replace: true });
  },
});