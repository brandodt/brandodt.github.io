"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "manifesto", label: "Manifesto" },
  { id: "duality", label: "Duality" },
  { id: "work", label: "Work" },
  { id: "rightnow", label: "Right Now" },
  { id: "contact", label: "Contact" },
];

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState("hero");
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Hero scroll detection + section tracking
  useEffect(() => {
    if (!navRef.current) return;

    const heroSection = document.getElementById("hero");
    if (!heroSection) return;

    const ctx = gsap.context(() => {
      // Show navbar when hero exits
      ScrollTrigger.create({
        trigger: heroSection,
        start: "bottom top",
        onEnter() {
          setIsVisible(true);
        },
        onLeaveBack() {
          setIsVisible(false);
        },
      });

      // Track current section for aria-current
      SECTIONS.forEach((section) => {
        const el = document.getElementById(section.id);
        if (!el) return;

        ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onEnter() {
            setCurrentSection(section.id);
          },
          onEnterBack() {
            setCurrentSection(section.id);
          },
        });
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  const handleNavClick = useCallback((sectionId: string) => {
    setCurrentSection(sectionId);
    setIsMobileMenuOpen(false); // Close menu on mobile

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <>
      {/* Desktop Navigation */}
      <nav
        ref={navRef}
        className={`navbar ${isVisible ? "navbar--visible" : ""}`}
        aria-label="Main navigation"
      >
        <ul className="navbar-list">
          {SECTIONS.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="navbar-link"
                aria-current={currentSection === section.id ? "page" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(section.id);
                }}
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile Menu Button & Overlay */}
      {isMobile && (
        <>
          <button
            className="navbar-hamburger"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Mobile Menu Overlay */}
          {isMobileMenuOpen && (
            <div className="mobile-menu-overlay">
              <nav id="mobile-menu" aria-label="Mobile navigation">
                <ul className="mobile-menu-list">
                  {SECTIONS.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="mobile-menu-link"
                        aria-current={currentSection === section.id ? "page" : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(section.id);
                        }}
                      >
                        {section.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          )}
        </>
      )}
    </>
  );
}
