"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Link as LinkScroll } from "react-scroll";
import Image from "next/image";

const Header = () => {
  const [activeLink, setActiveLink] = useState(null);
  const [scrollActive, setScrollActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollActive(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* ===== DESKTOP HEADER ===== */}
      <header
        className={`fixed top-0 w-full z-30 backdrop-blur-md bg-white/90 transition-all duration-300 ${
          scrollActive ? "shadow-md pt-0" : "pt-4"
        }`}
      >
        <nav className="max-w-screen-xl mx-auto grid grid-flow-col px-6 sm:px-8 lg:px-16 py-3 sm:py-4 items-center">
          {/* === LOGO === */}
          <div className="col-start-1 col-end-2 flex items-center">
            <Image
              src="/assets/Logo.png"
              alt="GeoForest Logo"
              width={100}
              height={40}
              priority
            />
          </div>

          {/* === NAV MENU (Desktop) === */}
          <ul className="hidden lg:flex col-start-4 col-end-8 text-black items-center">
            {["about", "feature", "services", "galery"].map((section) => (
              <LinkScroll
                key={section}
                activeClass="active"
                to={section}
                spy={true}
                smooth={true}
                duration={1000}
                onSetActive={() => setActiveLink(section)}
                className={`px-4 py-2 mx-2 cursor-pointer inline-block relative transition-colors duration-200 ${
                  activeLink === section
                    ? "text-orange-500"
                    : "text-black hover:text-orange-500"
                }`}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </LinkScroll>
            ))}
          </ul>

          {/* === LOGIN LINK === */}
          <div className="col-start-10 col-end-12 flex justify-end items-center font-medium">
            <Link
              href="/admin/login"
              className="text-black mx-2 sm:mx-4 capitalize tracking-wide hover:text-orange-500 transition-all"
            >
              Sign In
            </Link>
          </div>
        </nav>
      </header>

      {/* ===== MOBILE NAVIGATION ===== */}
      <nav className="fixed lg:hidden bottom-0 left-0 right-0 z-20 px-4 sm:px-8 shadow-t">
        <div className="bg-white sm:px-3">
          <ul className="flex w-full justify-between items-center text-black">
            {[
              { id: "about", icon: "info" },
              { id: "feature", icon: "globe" },
              { id: "services", icon: "wallet" },
              { id: "galery", icon: "chat" },
            ].map((item) => (
              <LinkScroll
                key={item.id}
                activeClass="active"
                to={item.id}
                spy={true}
                smooth={true}
                duration={1000}
                onSetActive={() => setActiveLink(item.id)}
                className={`mx-1 sm:mx-2 px-3 sm:px-4 py-2 flex flex-col items-center text-xs border-t-2 transition-all ${
                  activeLink === item.id
                    ? "border-orange-500 text-orange-500"
                    : "border-transparent text-black"
                }`}
              >
                {item.id === "about" && (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                )}
                {item.id === "feature" && (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                    />
                  </svg>
                )}
                {item.id === "services" && (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                )}
                {item.id === "galery" && (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                )}
                {item.id.charAt(0).toUpperCase() + item.id.slice(1)}
              </LinkScroll>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Header;
