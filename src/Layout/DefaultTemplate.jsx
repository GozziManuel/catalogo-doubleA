"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigationLinks = [
  { href: "/ricami", label: "Ricamo a mano" },
  { href: "/stampa", label: "Stampa su stoffa" },
  { href: "/faqs", label: "FAQs" },
  { href: "/nascite", label: "Nuove Nascite" },
  { href: "/matrimoni", label: "Matrimoni" },
];

export default function DefaultTemplate({ children }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (pathname !== "/stampa") {
      return undefined;
    }

    let active = true;
    let carousel;

    import("bootstrap").then(({ Carousel }) => {
      if (!active) {
        return;
      }

      const element = document.getElementById("carouselExample");
      if (element) {
        carousel = Carousel.getOrCreateInstance(element);
      }
    });

    return () => {
      active = false;
      if (carousel) {
        carousel.dispose();
      }
    };
  }, [pathname]);

  return (
    <section className=" min-vh-100 position-relative Petrona d-flex flex-column px-sm-5">
      <nav className="navbar navbar-expand-lg py-0 serif">
        <div className="container-fluid px-4 px-md-5 py-3 py-sm-0 d-flex flex-wrap justify-content-between align-items-center">
          {/* Logo a sinistra */}
          <Link className="navbar-brand fs-3 green m-0 p-0" href="/">
            <img src="/logoImage.png" alt="Logo" className="LogoNav" />
          </Link>

          <button
            className="navbar-toggler border-0 p-0"
            type="button"
            aria-controls="navbarNav"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className={`collapse navbar-collapse justify-content-end${menuOpen ? " show" : ""}`}
            id="navbarNav"
          >
            {/* Link di navigazione affiancati a destra */}
            <ul className="navbar-nav d-flex flex-column gapMedia flex-lg-row align-items-end align-items-lg-center mb-0 ps-0 justify-content-center">
              {navigationLinks.map(({ href, label }) => (
                <li className="nav-item" key={href}>
                  <Link
                    className={`nav-link green text-nowrap p-0${pathname === href ? " active" : ""}`}
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
      <div className="flex-grow-1 ">
        <div
          className="w-100  mb-5 "
          style={{ height: "1px", backgroundColor: "#d28f72" }}
        ></div>

        {children}
      </div>

      <footer className="site-footer mt-auto pt-5 pb-3 orange">
        <div className="container-fluid">
          <div className="row g-4">
            <div className="col-12 col-md-4">
              <h3 className="footer-logo mb-3">Scrivici</h3>
              <p className=" small pe-md-4 green">
                Creazioni uniche realizzate a mano con cura per i dettagli,
                dalla stampa su tessuto alla grafica personalizzata.
              </p>
            </div>

            <div className="col-6 col-md-2">
              <h5 className="footer-heading mb-3">Servizi</h5>
              <ul className="list-unstyled mb-0">
                <li className="mb-2">
                  <Link className="footer-link" href="/stampa">
                    Stampa tessuto
                  </Link>
                </li>
                <li className="mb-2">
                  <Link className="footer-link" href="/ricami">
                    Ricamo a mano
                  </Link>
                </li>
                <li className="mb-2">
                  <Link className="footer-link" href="/faqs">
                    Faqs
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-6 col-md-3 verde">
              <h5 className="footer-heading mb-3">Contatti</h5>
              <ul className="list-unstyled mb-0  small ">
                <li className="mb-2 d-flex flex-column">
                  <a
                    href="mailto:doubleaproject2024@gmail.com "
                    className="footer-link text-break"
                  >
                    doubleaproject2024@gmail.com
                  </a>
                </li>
                <li className="mb-2 d-flex flex-column">
                  <a href="tel:+390123456789" className="footer-link ">
                    331 9442319 Alessandra
                  </a>
                </li>
                <li className="d-flex flex-column">
                  <a href="tel:+390123456789" className="footer-link ">
                    347 5894953 Angela
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-12 col-md-3">
              <h5 className="footer-heading mb-3">Seguici</h5>
              <ul className="list-unstyled mb-0">
                <li className="mb-2">
                  <a className="footer-link text-break">
                    {" "}
                    <i className="bi bi-instagram"></i> @doubleaproject2024
                  </a>
                </li>
                <li className="mb-2">
                  <a className="footer-link">
                    {" "}
                    <i className="bi bi-facebook"></i> Double A Project
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div
            className="w-100  mt-5"
            style={{ height: "1px", backgroundColor: "#d28f72" }}
          ></div>
          <div className="row  pt-3  border-secondary border-opacity-10">
            <div className="col text-center">
              <p className="small green mb-0">
                &copy; 2026 Tutti i diritti riservati.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
