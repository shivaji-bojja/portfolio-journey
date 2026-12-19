import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect } from "react";
import { resolveDestination } from "@/data/bookLinks";

export const Route = createFileRoute("/go/$slug")({
  beforeLoad: ({ params }) => {
    if (!resolveDestination(params.slug)) {
      throw redirect({ to: "/product-lab" });
    }
  },
  head: () => ({
    meta: [
      { title: "Taking you to Manning… — Shivaji Bojja" },
      { name: "description", content: "Redirecting to Manning Publications." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: GoRedirect,
});

function GoRedirect() {
  const { slug } = Route.useParams();

  useEffect(() => {
    const destination = resolveDestination(slug);
    if (destination) window.location.replace(destination);
  }, [slug]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#0b111e] px-6">
      <p role="status" className="font-body text-base text-slate-300">
        Taking you to Manning...
      </p>
    </div>
  );
}
