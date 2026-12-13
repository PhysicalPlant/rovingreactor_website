"use client";
import Link from "next/link";
import { useState, useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import EmailSignup from "./EmailSignup";
import { usePathname, useRouter } from "next/navigation";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [isExhibitsDropdownOpen, setIsExhibitsDropdownOpen] = useState(false);
  const [isHomeDropdownOpen, setIsHomeDropdownOpen] = useState(false);
  const exhibitsDropdownRef = useRef<HTMLLIElement>(null);
  const homeDropdownRef = useRef<HTMLLIElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const desktopNavRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const isSoupPage = pathname?.startsWith("/soup");

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        exhibitsDropdownRef.current &&
        !exhibitsDropdownRef.current.contains(event.target as Node)
      ) {
        setIsExhibitsDropdownOpen(false);
      }
      if (
        homeDropdownRef.current &&
        !homeDropdownRef.current.contains(event.target as Node)
      ) {
        setIsHomeDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useLayoutEffect(() => {
    const row = rowRef.current;
    const logo = logoRef.current;
    const desktop = desktopNavRef.current;
    if (!row || !logo || !desktop) return;

    const measure = () => {
      const probe = document.createElement("div");
      probe.style.cssText =
        "position:absolute;left:0;top:0;visibility:hidden;pointer-events:none;display:flex;width:0;height:0;overflow:hidden;";
      const clone = desktop.cloneNode(true) as HTMLElement;
      clone.style.display = "flex";
      clone.style.flex = "0 1 auto";
      clone.style.width = "auto";
      probe.appendChild(clone);
      document.body.appendChild(probe);
      const desktopWidth = clone.offsetWidth;
      const marginLeft = parseFloat(getComputedStyle(clone).marginLeft) || 0;
      probe.remove();

      const tooNarrow = logo.offsetWidth + desktopWidth + marginLeft > row.clientWidth;
      setIsCompact(tooNarrow);
      if (!tooNarrow) setIsMenuOpen(false);
    };

    let cancelled = false;
    const update = () => {
      if (!cancelled) measure();
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(row);
    document.fonts?.ready.then(update);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <nav
      className={`${
        isSoupPage ? "bg-orange-800" : "bg-slate-800"
      } shadow-md w-full fixed top-0 left-0 z-50`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14">
        <div ref={rowRef} className="flex items-center justify-between h-full">
          {/* Logo and company name */}
          <Link
            ref={logoRef}
            href="/"
            className="flex shrink-0 items-center space-x-2 group opacity-90 hover:opacity-100 transition-all duration-300"
          >
            <Image
              src="/img/RR-logo-vector.svg"
              alt="Roving Reactor Logo"
              width={250}
              height={60}
              className="h-auto w-[250px] max-w-none shrink-0 transition-all duration-300 group-hover:filter group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] drop-shadow-[-2px_-2px_0px_rgba(0,0,0,0.5)]"
            />
          </Link>

          {/* Desktop navigation */}
          <div
            ref={desktopNavRef}
            className={`${
              isCompact ? "hidden" : "flex"
            } items-center flex-1 justify-end ml-12 space-x-8`}
          >
            <ul className="flex gap-6 whitespace-nowrap font-gabarito uppercase text-sm text-white">
              <li className="relative" ref={exhibitsDropdownRef}>
                <button
                  className="text-white hover:text-gray-300 flex items-center gap-1"
                  onClick={() =>
                    setIsExhibitsDropdownOpen(!isExhibitsDropdownOpen)
                  }
                >
                  EXHIBITS
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {isExhibitsDropdownOpen && (
                  <div
                    className={`absolute top-full left-0 mt-2 w-60 ${
                      isSoupPage ? "bg-orange-800" : "bg-slate-800"
                    } shadow-lg rounded-md py-2`}
                  >
                    <Link
                      href="/exhibits"
                      className="block px-4 py-2 text-white hover:bg-slate-700"
                    >
                      Overview
                    </Link>
                    <Link
                      href="/legacy"
                      className="block px-4 py-2 text-white hover:bg-slate-700"
                    >
                      Legacy
                    </Link>
                  </div>
                )}
              </li>
              <li>
                <Link
                  href="/principles"
                  className="text-white hover:text-gray-300"
                >
                  Principles
                </Link>
              </li>
              <li>
                <Link
                  href="/timeline"
                  className="text-white hover:text-gray-300"
                >
                  Timeline
                </Link>
              </li>
              <li>
                <Link
                  href="/coalition"
                  className="text-white hover:text-gray-300"
                >
                  Coalition
                </Link>
              </li>
              <li>
                <Link
                  href="/news"
                  className="text-white hover:text-gray-300"
                >
                  News
                </Link>
              </li>
            </ul>

            <div className="flex items-center min-w-[300px]">
              <EmailSignup
                buttonText="Subscribe"
                placeholderText="Email address"
                onSubmit={async () => {
                  // Mailchimp submission is handled in EmailSignup component
                }}
              />
            </div>
          </div>

          {/* Hamburger button */}
          <button
            className={`${isCompact ? "flex" : "hidden"} shrink-0 p-2`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isCompact && isMenuOpen && (
          <div
            className={`${
              isSoupPage ? "bg-orange-800" : "bg-slate-800"
            } py-4 shadow-md`}
          >
            <ul className="flex flex-col space-y-4 px-4">
              <li>
                <Link
                  href="/exhibits"
                  className="block text-white hover:text-gray-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Exhibits - Overview
                </Link>
              </li>
              <li>
                <Link
                  href="/legacy"
                  className="block text-white hover:text-gray-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Exhibits - Legacy
                </Link>
              </li>
              <li>
                <Link
                  href="/principles"
                  className="block text-white hover:text-gray-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Principles
                </Link>
              </li>
              <li>
                <Link
                  href="/timeline"
                  className="block text-white hover:text-gray-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Timeline
                </Link>
              </li>
              <li>
                <Link
                  href="/coalition"
                  className="block text-white hover:text-gray-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Coalition
                </Link>
              </li>
              <li>
                <Link
                  href="/news"
                  className="block text-white hover:text-gray-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  News
                </Link>
              </li>
              <li className="pt-2">
                <EmailSignup
                  buttonText="Subscribe"
                  placeholderText="Email address"
                  onSubmit={async () => {
                    // Mailchimp submission is handled in EmailSignup component
                  }}
                />
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}
