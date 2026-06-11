export default function Footer() {
  const year = new Date().getFullYear();

  return (
    // Footer paints ABOVE SlideNav (z-[60]) and backdrop (z-[55])
    <footer className="relative z-[70] w-full border-t border-white bg-white text-xs text-black">
      <div className="w-full px-4 sm:px-20 lg:px-20 flex flex-col md:flex-row md:items-center md:justify-between py-5">
        <div>© {year} Builder's Guide</div>

        <nav>
          <ul className="flex flex-wrap items-center text-[12px]">
            <li>
              <a href="/disclosures" className="hover:underline underline-offset-2">Disclosures</a>
            </li>
            <li aria-hidden className="mx-3 text-lg leading-none select-none">•</li>
            <li>
              <a href="/privacy" className="hover:underline underline-offset-2">Privacy</a>
            </li>
            <li aria-hidden className="mx-3 text-lg leading-none select-none">•</li>
            <li>
              <a href="/terms" className="hover:underline underline-offset-2">Terms</a>
            </li>
            <li aria-hidden className="mx-3 text-lg leading-none select-none">•</li>
            <li>
              <a href="/rss.xml" className="hover:underline underline-offset-2">RSS</a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
