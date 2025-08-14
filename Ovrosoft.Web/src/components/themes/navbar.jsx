'use client';
import { baseUrl } from "@/helpers/constant";
import { Menu, X, Search, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar({ menus }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [openMenuId, setOpenMenuId] = useState(null); // control details open

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg shadow-sm transition">
        <nav
          aria-label="Primary"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between"
          role="navigation"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1.5" aria-label="Go to homepage">
            <Image
              src="/logo.png"
              alt="Gotokal"
              width={24}
              height={24}
              quality={100}
              priority
              className="object-cover"
            />
            <span className="text-xl font-bold text-gray-900">GOTOKAL</span>
          </Link>

          {/* Desktop navigation */}
          <ul className="hidden md:flex items-center gap-4 text-sm font-bold text-gray-600" role="menubar">
            {menus.map((menu) => (
              <li key={menu.menuId} className="group relative" role="none">
                <Link
                  href={baseUrl + menu.url}
                  className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                  aria-haspopup={menu.categories.length > 0 ? "true" : undefined}
                  aria-expanded="false"
                  role="menuitem"
                  tabIndex={0}
                  aria-label={`Navigate to ${menu.name}`}
                >
                  {menu.name} {menu.categories.length > 0 && <ChevronDown size={14} />}
                </Link>
                {menu.categories.length > 0 && (
                  <ul
                    className="absolute left-0 top-full hidden w-56 rounded-lg bg-white p-4 shadow-lg group-hover:block z-50"
                    role="menu"
                    aria-label={`${menu.name} categories`}
                  >
                    {menu.categories.map((cat) => (
                      <li key={cat.categoryId} role="none">
                        <Link
                          href={baseUrl + menu.url + "/" + cat.url}
                          className="block hover:text-blue-500 transition-colors rounded px-2 py-1"
                          role="menuitem"
                          tabIndex={-1}
                          aria-label={`Navigate to ${cat.name} category`}
                        >
                          {cat.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          {/* Search and mobile toggle */}
          <div className="flex items-center gap-4">
            {/* Desktop search */}
            <div className="relative hidden md:block">
              <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                type="search"
                name="desktop-search"
                aria-label="Search articles"
                placeholder="Search..."
                className="w-48 rounded-full bg-gray-200 px-4 py-1.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
              <Search size={16} className="absolute right-3 top-2.5 text-gray-500 pointer-events-none" />
            </div>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded p-2"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <nav
        id="mobile-menu"
        className={`md:hidden bg-white px-6 pb-6 text-gray-800 text-sm shadow-lg border-t border-gray-200 ${mobileOpen ? "block" : "hidden"
          }`}
        aria-label="Mobile navigation"
      >
        {/* Mobile search */}
        <div className="relative mb-5 mt-5">
          <input
            type="search"
            name="mobile-search"
            aria-label="Search articles"
            placeholder="Search articles..."
            className="w-full rounded-full bg-gray-100 px-4 py-2 pr-10 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <Search size={16} className="absolute right-3 top-2.5 text-gray-500 pointer-events-none" />
        </div>

        {/* Mobile expandable menus with controlled open state */}
        <div className="space-y-4" role="list">
          {menus.map((menu) => (
            <details
              key={menu.menuId}
              open={openMenuId === menu.menuId}
              className="group"
              role="listitem"
              aria-label={`Expand ${menu.name} menu`}
              onToggle={(e) => {
                if (e.currentTarget.open) {
                  setOpenMenuId(menu.menuId);
                } else if (openMenuId === menu.menuId) {
                  setOpenMenuId(null);
                }
              }}
            >
              <summary className="flex cursor-pointer items-center justify-between py-1 font-semibold list-none hover:text-blue-600 transition">
                {menu.name}
                <ChevronDown
                  size={16}
                  className="group-open:rotate-180 transition-transform"
                  aria-hidden="true"
                />
              </summary>
              <ul className="ml-4 mt-2 space-y-2" role="list">
                {menu.categories.map((cat) => (
                  <li key={cat.categoryId}>
                    <Link
                      href={baseUrl + menu.url + "/" + cat.url}
                      className="block cursor-pointer rounded px-2 py-1 hover:text-blue-500 transition"
                      aria-label={`Navigate to ${cat.name} category`}
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </nav>
    </>
  );
}
