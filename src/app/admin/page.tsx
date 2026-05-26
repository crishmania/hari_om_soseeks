import { AdminPanel } from "./AdminPanel";

export const metadata = {
  title: "Admin Demo",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 min-h-screen bg-sand/30">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 mb-8 text-sm text-amber-900">
          <strong>Demo only.</strong> In production this becomes a secure admin
          with cloud storage (S3/Cloudinary) for 100+ weekly uploads, image
          compression, and category tagging.
        </div>
        <AdminPanel />
      </div>
    </div>
  );
}
