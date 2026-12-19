import type { Metadata } from "next";
import Link from "next/link";
import ImageZoomViewer from "../components/ui/ImageZoomViewer";

export const metadata: Metadata = {
  title: "Image Viewer",
  robots: {
    index: false,
    follow: false,
  },
};

interface ImageViewerPageProps {
  searchParams: Promise<{
    src?: string;
    title?: string;
    back?: string;
  }>;
}

function getSafeLocalPath(path?: string): string | null {
  if (!path) return null;
  if (!path.startsWith("/") || path.startsWith("//")) return null;
  if (path.includes("..") || path.includes("\\")) return null;
  return path;
}

export default async function ImageViewerPage({
  searchParams,
}: ImageViewerPageProps) {
  const params = await searchParams;
  const safeSrc = getSafeLocalPath(params.src);
  const safeBack = getSafeLocalPath(params.back) ?? "/#projects";
  const title = params.title?.trim() || "Project Preview";

  if (!safeSrc) {
    return (
      <section className="relative z-10 flex min-h-screen items-center justify-center px-4 pt-24 pb-12">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-950/60 p-8 text-center shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md">
          <h1 className="text-xl font-bold text-white">Image Not Found</h1>
          <p className="mt-2 text-sm text-slate-400">
            The requested image link is missing or invalid.
          </p>
          <Link
            href={safeBack}
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-primary to-blue-500 px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            Back to Portfolio
          </Link>
        </div>
      </section>
    );
  }

  return <ImageZoomViewer src={safeSrc} title={title} backHref={safeBack} />;
}