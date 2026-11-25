import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-bb flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-7xl font-extrabold text-brand">404</p>
      <h1 className="mt-4 text-2xl">Səhifə tapılmadı · Page not found</h1>
      <Link href="/" className="btn-dark mt-8">Ana səhifə · Home</Link>
    </section>
  );
}
