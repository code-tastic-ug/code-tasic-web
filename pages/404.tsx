import Link from "next/link";

const Custom404 = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-bg px-5">
      <div className="text-center">
        <h1 className="mb-3 text-[40px] font-bold">404</h1>
        <p className="mb-6 text-lg text-brand-text">Diese Seite gibt es nicht.</p>
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center rounded-[10px] bg-brand-green px-5 font-semibold text-brand-ink hover:bg-primary-dark"
        >
          Zur Startseite
        </Link>
      </div>
    </div>
  );
};

export default Custom404;
