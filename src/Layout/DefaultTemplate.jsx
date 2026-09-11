import { Link, NavLink, Outlet } from "react-router";

export default function DefaultTemplate() {
  return (
    <section className=" min-vh-100 position-relative Petrona d-flex flex-column px-sm-5">
      <nav className="navbar navbar-expand-lg py-0 serif">
        <div className="container-fluid px-4 px-md-5 py-3 py-sm-0 d-flex justify-content-between align-items-center">
          {/* Logo a sinistra */}
          <NavLink className="navbar-brand fs-3 green m-0 p-0" to={"/"}>
            <img src="logoImage.png" alt="Logo" className="LogoNav" />
          </NavLink>

          <button
            className="navbar-toggler border-0 p-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-end"
            id="navbarNav"
          >
            {/* Link di navigazione affiancati a destra */}
            <ul className="navbar-nav d-flex flex-column gapMedia flex-sm-row align-items-sm-center align-items-end mb-0 ps-0 justify-content-center">
              <li className="nav-item">
                <NavLink
                  className="nav-link green text-nowrap p-0"
                  to={"/Ricami"}
                >
                  Ricamo a mano
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className="nav-link green text-nowrap p-0"
                  to={"/Stampa"}
                >
                  Stampa su stoffa
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className="nav-link green text-nowrap p-0"
                  to={"/Faqs"}
                >
                  FAQs
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="flex-grow-1 ">
        <div
          className="w-100  mb-5 "
          style={{ height: "1px", backgroundColor: "#d28f72" }}
        ></div>

        <Outlet />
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
                  <Link className="footer-link" to={"/Stampa"}>
                    Stampa tessuto
                  </Link>
                </li>
                <li className="mb-2">
                  <Link className="footer-link" to={"/Ricami"}>
                    Ricamo a mano
                  </Link>
                </li>
                <li className="mb-2">
                  <Link className="footer-link" to={"/Faqs"}>
                    Faqs
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-6 col-md-3 verde">
              <h5 className="footer-heading mb-3">Contatti</h5>
              <ul className="list-unstyled mb-0  small ">
                <li className="mb-2 ">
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
                <li>
                  <a href="tel:+390123456789" className="footer-link">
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
