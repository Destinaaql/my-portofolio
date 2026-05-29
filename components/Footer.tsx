export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-8 sm:py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-center gap-2 text-center">
        <span className="text-lg font-bold gradient-text">DA.</span>
        <span className="text-zinc-600 text-xs sm:text-sm">
          © {year} Destina Aqilah. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
