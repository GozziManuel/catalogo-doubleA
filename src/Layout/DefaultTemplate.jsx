import { Link, NavLink, Outlet } from "react-router";

export default function DefaultTemplate() {
  return (
    <section className=" min-vh-100 position-relative Petrona d-flex flex-column">
      <nav className="navbar navbar-expand-lg d-flex justify-content-center  serif">
        <div className="container-fluid fs-3 align-items-start  nav-container row">
          <div className=" d-flex justify-content-between" id="navbarNav  ">
            <NavLink className="navbar-brand  fs-3  green " to={"/"}>
              <img src="logoImage.png " alt="" className="LogoNav" />
            </NavLink>
            <ul
              className="navbar-nav d-flex  row  "
              style={{ flexDirection: "row" }}
            >
              <li className="nav-item col-lg-4 col-sm-6 col-12 text-end">
                <NavLink
                  className="nav-link  green"
                  aria-current="page"
                  to={"/Ricami"}
                >
                  Ricamo a mano
                </NavLink>
              </li>
              <li className="nav-item col-lg-4 col-sm-6 col-12 text-end">
                <NavLink className="nav-link green" to={"/Stampa"}>
                  Stampa su stoffa
                </NavLink>
              </li>
              <li className="nav-item col-lg-4 col-sm-12 col-12 text-end">
                <NavLink className="nav-link green" to={"/Faqs"}>
                  FAQs
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="flex-grow-1 ">
        <Outlet />
      </div>
      <footer className="site-footer mt-auto pt-5 pb-3 orange">
        <div className="container">
          <div className="row g-4">
            <div className="col-12 col-md-5">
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
                    className="footer-link"
                  >
                    doubleaproject2024@gmail.com
                  </a>
                </li>
                <li className="mb-2 d-flex flex-column">
                  <a href="tel:+390123456789" className="footer-link">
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

            <div className="col-12 col-md-2">
              <h5 className="footer-heading mb-3">Seguici</h5>
              <ul className="list-unstyled mb-0">
                <li className="mb-2">
                  <a className="footer-link">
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

          <div className="row mt-5 pt-3 border-top border-secondary border-opacity-10">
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
