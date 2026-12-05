import { createFileRoute } from "@tanstack/react-router";
import { BodyAtlas } from "@/components/body/body-atlas";

export const Route = createFileRoute("/koerper")({ component: BodyPage });

function BodyPage() {
  return <BodyAtlas />;
}
