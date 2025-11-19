"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";

interface HeaderProps {
  onCategoryChange: (category: string) => void;
}

export default function Header({ onCategoryChange }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeEnfantSubcategory, setActiveEnfantSubcategory] = useState<
    string | null
  >(null);
  const { toggleCart, getItemCount } = useCartStore();
  const itemCount = getItemCount();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-smooth">
      <nav className="max-w-full mx-auto px-4 sm:px-6 md:px-8 py-4 md:py-6">
        {/* Mobile Layout */}
        <div className="md:hidden">
          {/* Top row - Icons only */}
          <div className="flex items-center justify-between">
            {/* Left - Hamburger */}
            <button
              className="relative w-8 h-8 flex flex-col justify-center items-center gap-1.5 group z-50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
            >
              <span
                className={`block w-full h-[1px] bg-black transition-all duration-500 ease-in-out ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              ></span>
              <span
                className={`block w-full h-[1px] bg-black transition-all duration-500 ease-in-out ${
                  mobileMenuOpen ? "rotate-45" : "opacity-100"
                }`}
              ></span>
              <span
                className={`block w-full h-[1px] bg-black transition-all duration-500 ease-in-out ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-[7px]" : ""
                }`}
              ></span>
            </button>

            {/* Right - Icons */}
            <div className="flex items-center gap-4">
              {/* Account Icon */}
              <button className="w-5 h-5 flex items-center justify-center">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </button>

              {/* Search Icon */}
              <button className="w-5 h-5 flex items-center justify-center">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>

              {/* Cart Icon */}
              <button
                onClick={toggleCart}
                className="relative w-5 h-5 flex items-center justify-center"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Bottom row - Logo centered */}
          <div className="flex justify-center mt-4">
            <Link
              href="/"
              className="font-heading text-6xl font-semibold tracking-[0.2em]"
            >
              AURÈLE
            </Link>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:flex justify-between items-center">
          {/* Left side - Hamburger Menu & Logo */}
          <div className="flex items-center gap-6 lg:gap-8">
            <button
              className="relative w-10 h-10 lg:w-12 lg:h-12 flex flex-col justify-center items-center gap-2 group z-50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
            >
              <span
                className={`block w-full h-[1px] bg-black transition-all duration-500 ease-in-out ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              ></span>
              <span
                className={`block w-full h-[1px] bg-black transition-all duration-500 ease-in-out ${
                  mobileMenuOpen ? "rotate-45" : "opacity-100"
                }`}
              ></span>
              <span
                className={`block w-full h-[1px] bg-black transition-all duration-500 ease-in-out ${
                  mobileMenuOpen
                    ? "-rotate-45 -translate-y-[8px] lg:-translate-y-[9px]"
                    : ""
                }`}
              ></span>
            </button>

            {/* Logo */}
            <Link
              href="/"
              className="font-heading text-4xl lg:text-5xl xl:text-6xl font-semibold tracking-[0.2em] transition-smooth"
            >
              AURÈLE
            </Link>
          </div>

          {/* Right side - Search & Cart */}
          <div className="flex items-center gap-5 lg:gap-8">
            {/* Search */}
            <div className="hidden lg:flex flex-col items-start group mr-4">
              <button className="text-xs font-light tracking-wider uppercase hover:opacity-70 transition-smooth pb-2">
                RECHERCHER
              </button>
              <span className="h-[0.5px] bg-black w-[200px]"></span>
            </div>

            {/* Compte */}
            <button className="text-xs font-light tracking-wider uppercase hover:opacity-70 transition-smooth">
              COMPTE
            </button>

            {/* Aide */}
            <Link
              href="/contact"
              className="text-xs font-light tracking-wider uppercase hover:opacity-70 transition-smooth"
            >
              AIDE
            </Link>

            {/* Cart Button */}
            <button
              onClick={toggleCart}
              className="relative text-xs font-light tracking-wider uppercase hover:opacity-70 transition-smooth"
            >
              PANIER ({itemCount})
            </button>
          </div>
        </div>
      </nav>

      {/* Sidebar Menu Overlay */}
      <div
        className={`fixed top-0 left-0 md:left-[50%] lg:left-[60%] right-0 bottom-0 bg-white/70 z-40 transition-opacity duration-500 ${
          mobileMenuOpen
            ? "opacity-100 delay-[600ms]"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Sidebar Menu */}
      <div
        className={`fixed top-0 md:top-[88px] left-0 h-full md:h-[calc(100vh-88px)] w-full md:w-1/2 lg:w-[60%] bg-white z-50 transform transition-all duration-700 ease-in-out ${
          mobileMenuOpen ? "translate-x-0 delay-200" : "-translate-x-full"
        }`}
      >
        {/* Mobile Header Bar - Only visible on mobile */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-gray-200">
          {/* X Button */}
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="w-8 h-8 flex items-center justify-center"
            aria-label="Close menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Right side icons */}
          <div className="flex items-center gap-4">
            {/* Account Icon */}
            <button className="w-6 h-6 flex items-center justify-center">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </button>

            {/* Search Icon */}
            <button className="w-6 h-6 flex items-center justify-center">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>

            {/* Cart Icon */}
            <button
              onClick={toggleCart}
              className="relative w-6 h-6 flex items-center justify-center"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Horizontal scrollable categories - Mobile only */}
        <div className="md:hidden border-b border-gray-200">
          <div className="flex gap-6 px-4 py-4 overflow-x-auto scrollbar-hide">
            <button
              onClick={() =>
                setActiveCategory(activeCategory === "femme" ? null : "femme")
              }
              className={`text-sm tracking-wider whitespace-nowrap ${
                activeCategory === "femme" ? "font-semibold" : "font-light"
              }`}
            >
              FEMME
            </button>
            <button
              onClick={() =>
                setActiveCategory(activeCategory === "homme" ? null : "homme")
              }
              className={`text-sm tracking-wider whitespace-nowrap ${
                activeCategory === "homme" ? "font-semibold" : "font-light"
              }`}
            >
              HOMME
            </button>
            <button
              onClick={() =>
                setActiveCategory(activeCategory === "enfant" ? null : "enfant")
              }
              className={`text-sm tracking-wider whitespace-nowrap ${
                activeCategory === "enfant" ? "font-semibold" : "font-light"
              }`}
            >
              ENFANTS
            </button>
            <Link
              href="/about"
              className="text-sm font-light tracking-wider whitespace-nowrap"
              onClick={() => setMobileMenuOpen(false)}
            >
              50E ANNIVERSAIRE
            </Link>
            <Link
              href="/about"
              className="text-sm font-light tracking-wider whitespace-nowrap"
              onClick={() => setMobileMenuOpen(false)}
            >
              DERNIÈRE CHANCE
            </Link>
          </div>
        </div>

        {/* Content area */}
        <div className="flex flex-col md:flex-row h-[calc(100%-120px)] md:h-full">
          {/* Desktop Left Column - Categories */}
          <div className="hidden md:block md:w-64 lg:w-80 p-4 sm:p-6 md:p-8 pt-6 sm:pt-8 md:pt-12">
            <ul className="flex flex-col gap-4 sm:gap-5 md:gap-6">
              <li>
                <button
                  onClick={() =>
                    setActiveCategory(
                      activeCategory === "homme" ? null : "homme"
                    )
                  }
                  className={`block text-xl sm:text-2xl tracking-wider transition-smooth w-full text-left ${
                    activeCategory === "homme" ? "font-semibold" : "font-light"
                  }`}
                >
                  HOMME
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    setActiveCategory(
                      activeCategory === "femme" ? null : "femme"
                    )
                  }
                  className={`block text-xl sm:text-2xl tracking-wider transition-smooth w-full text-left ${
                    activeCategory === "femme" ? "font-semibold" : "font-light"
                  }`}
                >
                  FEMME
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    setActiveCategory(
                      activeCategory === "enfant" ? null : "enfant"
                    )
                  }
                  className={`block text-xl sm:text-2xl tracking-wider transition-smooth w-full text-left ${
                    activeCategory === "enfant" ? "font-semibold" : "font-light"
                  }`}
                >
                  ENFANT
                </button>
              </li>
              <li>
                <Link
                  href="/about"
                  className="block text-sm sm:text-base font-light tracking-wider transition-smooth"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  À Propos
                </Link>
              </li>
            </ul>
          </div>

          {/* Subcategories - Both mobile and desktop */}
          <div className="flex-1 p-4 md:p-8 md:pl-12 md:pt-24 overflow-y-auto">
            {activeCategory === "homme" && (
              <ul className="flex flex-col gap-2 sm:gap-3 animate-fadeIn">
                <li>
                  <Link
                    href="/"
                    className="block text-xs sm:text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    NOUVEAUTÉ
                  </Link>
                </li>
                <li className="mt-2">
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    TOUT VOIR
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    ATHLETICZ SPEED RUN
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    BEST SELLERS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    ENVIE D´ÉTÉ
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    DOUDOUNES | GILETS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    MANTEAUX | TRENCH
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    CUIR
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    BLOUSONS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    PANTALONS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    JEANS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    T-SHIRTS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    CHEMISES
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    SWEATS | HOODIES
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    PULLS | CARDIGANS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    SURVÊTEMENTS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70 text-pink-400"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    BAISSE DE PRIX
                  </Link>
                </li>
              </ul>
            )}
            {activeCategory === "femme" && (
              <ul className="flex flex-col gap-3 animate-fadeIn">
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    NOUVEAUTÉ
                  </Link>
                </li>
                <li className="mt-2">
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    SOIRÉE
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    ROBES
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    VESTES
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    MANTEAUX
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    DOUDOUNES
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    BLAZERS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    CUIR
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    MAILLE
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    CHEMISES
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    T-SHIRTS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    TOPS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    BODY
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    JEANS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    PANTALONS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    CARDIGANS | PULLS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    ENSEMBLES
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    JUPES | BERMUDAS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    SWEATS | JOGGING
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    CHAUSSURES
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    SACS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    ACCESSOIRES
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    PARFUMS
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    MAQUILLAGE
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block text-sm font-light tracking-wider hover:opacity-70 text-pink-400"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    BAISSE DE PRIX
                  </Link>
                </li>
              </ul>
            )}
            {activeCategory === "enfant" && (
              <div className="animate-fadeIn">
                <ul className="flex flex-col gap-4">
                  <li>
                    <button
                      onClick={() =>
                        setActiveEnfantSubcategory(
                          activeEnfantSubcategory === "fille-6-14"
                            ? null
                            : "fille-6-14"
                        )
                      }
                      className={`block text-sm tracking-wider w-full text-left ${
                        activeEnfantSubcategory === "fille-6-14"
                          ? "font-semibold"
                          : "font-light"
                      }`}
                    >
                      FILLE 6 - 14 ANS
                    </button>
                    {activeEnfantSubcategory === "fille-6-14" && (
                      <ul className="mt-3 ml-4 flex flex-col gap-2 animate-fadeIn">
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            PETITE FILLE
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            DOUDOUNES
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            MANTEAUX
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            SWEATS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            BLOUSES | CHEMISES
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            T-SHIRTS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            ROBES | COMBINAISONS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            PULLS | GILETS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            JEANS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            PANTALONS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            LEGGINGS | PANTALON DE SURVÊTEMENT
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            SHORTS | JUPES
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            ENSEMBLES
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            SPORT | JOGGING
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            COLLABORATIONS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            PYJAMAS | SOUS-VÊTEMENTS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            CHAUSSURES | SACS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            PARFUMS | COSMÉTIQUES
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            TOUT VOIR
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            KPOP DEMON HUNTERS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70 text-pink-400"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            SPECIAL PRICES
                          </Link>
                        </li>
                      </ul>
                    )}
                  </li>
                  <li>
                    <button
                      onClick={() =>
                        setActiveEnfantSubcategory(
                          activeEnfantSubcategory === "garcon-6-14"
                            ? null
                            : "garcon-6-14"
                        )
                      }
                      className={`block text-sm tracking-wider w-full text-left ${
                        activeEnfantSubcategory === "garcon-6-14"
                          ? "font-semibold"
                          : "font-light"
                      }`}
                    >
                      GARÇON 6 - 14 ANS
                    </button>
                    {activeEnfantSubcategory === "garcon-6-14" && (
                      <ul className="mt-3 ml-4 flex flex-col gap-2 animate-fadeIn">
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            MANTEAUX
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            SWEATS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            T-SHIRTS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            CHEMISES | SURCHEMISES
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            PULLS | GILETS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            JEANS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            PANTALONS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            JOGGING
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            COSTUMES
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            ENSEMBLES | SURVÊTEMENT
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            ACTIVE EDITION NEW
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            COLLABORATIONS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            PYJAMAS | SOUS-VÊTEMENTS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            CHAUSSURES | SACS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            PARFUMS | COSMÉTIQUES
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70 text-pink-400"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            SPECIAL PRICES
                          </Link>
                        </li>
                      </ul>
                    )}
                  </li>
                  <li>
                    <button
                      onClick={() =>
                        setActiveEnfantSubcategory(
                          activeEnfantSubcategory === "fille-1-6"
                            ? null
                            : "fille-1-6"
                        )
                      }
                      className={`block text-sm tracking-wider w-full text-left ${
                        activeEnfantSubcategory === "fille-1-6"
                          ? "font-semibold"
                          : "font-light"
                      }`}
                    >
                      FILLE 1½ - 6 ANS
                    </button>
                    {activeEnfantSubcategory === "fille-1-6" && (
                      <ul className="mt-3 ml-4 flex flex-col gap-2 animate-fadeIn">
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            PETITE FILLE
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            DOUDOUNES
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            MANTEAUX
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            SWEATS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            BLOUSES | CHEMISES
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            T-SHIRTS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            ROBES | COMBINAISONS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            PULLS | GILETS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            JEANS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            PANTALONS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            LEGGINGS | PANTALON DE SURVÊTEMENT
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            SHORTS | JUPES
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            ENSEMBLES
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            SPORT | JOGGING
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            COLLABORATIONS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            PYJAMAS | SOUS-VÊTEMENTS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            CHAUSSURES | SACS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            PARFUMS | COSMÉTIQUES
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            TOUT VOIR
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            KPOP DEMON HUNTERS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70 text-pink-400"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            SPECIAL PRICES
                          </Link>
                        </li>
                      </ul>
                    )}
                  </li>
                  <li>
                    <button
                      onClick={() =>
                        setActiveEnfantSubcategory(
                          activeEnfantSubcategory === "garcon-1-6"
                            ? null
                            : "garcon-1-6"
                        )
                      }
                      className={`block text-sm tracking-wider w-full text-left ${
                        activeEnfantSubcategory === "garcon-1-6"
                          ? "font-semibold"
                          : "font-light"
                      }`}
                    >
                      GARÇON 1½ - 6 ANS
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() =>
                        setActiveEnfantSubcategory(
                          activeEnfantSubcategory === "bebe" ? null : "bebe"
                        )
                      }
                      className={`block text-sm tracking-wider w-full text-left ${
                        activeEnfantSubcategory === "bebe"
                          ? "font-semibold"
                          : "font-light"
                      }`}
                    >
                      BÉBÉ 0 - 18 MOIS
                    </button>
                    {activeEnfantSubcategory === "bebe" && (
                      <ul className="mt-3 ml-4 flex flex-col gap-2 animate-fadeIn">
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            TOUT VOIR
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            NAISSANCE | 0 - 9 MOIS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            MANTEAUX | COMBINAISONS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            MAILLE
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            ROBES | COMBINAISONS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            ENSEMBLES
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            SWEATS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            T-SHIRTS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            CHEMISES
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            PANTALONS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            LEGGINGS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            CULOTTES | BARBOTEUSES
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            BODYS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            PYJAMAS | SOUS-VÊTEMENTS
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            ACCESSOIRES
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            CHAUSSURES
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            SAC À LANGER
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            PARFUM
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/"
                            className="block text-xs font-light tracking-wider hover:opacity-70 text-pink-400"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            SPECIAL PRICES
                          </Link>
                        </li>
                      </ul>
                    )}
                  </li>
                  <li>
                    <Link
                      href="/"
                      className="block text-sm font-light tracking-wider hover:opacity-70"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      ACCESSOIRES | CHAUSSURES | 0 - 14 ANS
                    </Link>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
