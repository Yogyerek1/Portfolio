import { useState, useEffect } from "react";
import { type NavBarProps } from "./types";

export default function NavBar({
  items,
  profileImg,
  className,
  backgroundColor,
}: NavBarProps) {
  const [activeItem, setActiveItem] = useState<string>(
    items.filter((item) => item.enable).at(0)?.label || "",
  );
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [lastScrollY, setLastScrollY] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
        setIsMenuOpen(false);
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <div
      className={`flex flex-row w-screen h-14 fixed left-0 right-0 z-50 transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      } ${backgroundColor || "bg-[#030917]/75 backdrop-blur-xl"} ${className || ""}`}
    >
      {/* NavBar */}
      {/* ProfileImg */}
      <div className="flex items-center pl-3">
        <img
          src={profileImg}
          alt="ProfileImg"
          className="h-10 w-10 rounded-full border border-[#60a5fa]/40"
        />
      </div>

      {/* NavItems in center */}
      <nav className="hidden md:flex items-center mx-auto gap-6">
        {items
          .filter((item) => item.enable)
          .map((item, index) => (
            <a
              key={index}
              href={item.href}
              onClick={() => setActiveItem(item.label)}
              className={`px-3 py-2 rounded-md transition-all duration-200 ${
                activeItem === item.label
                  ? "text-[#60a5fa] bg-[#3b82f6]/18"
                  : "text-slate-200 hover:text-[#60a5fa] hover:bg-[#3b82f6]/10"
              }`}
            >
              {item.label}
            </a>
          ))}
      </nav>

      {/* Hamburger Menu Button (Mobile) */}
      <div className="md:hidden ml-auto pr-3 flex items-center">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-slate-200 hover:text-[#60a5fa] bg-transparent backdrop-blur-md rounded p-1 transition"
        >
          <svg
            className="h-6 w-6 text-[#60a5fa]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute border-b border-[#93c5fd]/15 top-14 left-0 right-0 bg-[#030917]/85 backdrop-blur-2xl shadow-lg overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col">
          {items
            .filter((item) => item.enable)
            .map((item, index) => (
              <a
                key={index}
                href={item.href}
                onClick={() => {
                  setActiveItem(item.label);
                  setIsMenuOpen(false);
                }}
                className={`px-16 py-3 border-b border-[#93c5fd]/12 transition-all duration-200 ${
                  activeItem === item.label
                    ? "bg-[#081630] text-[#60a5fa]"
                    : "bg-[#030917]/90 text-slate-200 hover:text-[#60a5fa] hover:bg-[#081630]"
                }`}
              >
                {item.label}
              </a>
            ))}
        </nav>
      </div>
      <div className="fixed left-0 right-0 top-14 h-[1px] bg-gradient-to-r from-transparent via-[#60a5fa]/50 to-transparent z-50 pointer-events-none" />
    </div>
  );
}
