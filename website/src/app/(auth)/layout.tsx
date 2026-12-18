export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[70vh] items-start justify-center bg-graphite-950 px-4 py-6 sm:min-h-screen sm:items-center sm:py-12">
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}
