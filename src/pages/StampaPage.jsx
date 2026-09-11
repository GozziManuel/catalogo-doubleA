export default function StampaPage() {
  return (
    <div className="container-fluid ">
      {/* Intestazione Sezione */}
      <div className="row justify-content-center text-center mb-5">
        <div className="col-12 col-md-8">
          <h1 className="display-4 serif orange mb-3">Stampa su Stoffa</h1>
          <p className="lead green ">Presentazione...</p>
        </div>
      </div>

      {/* Griglia Foto Stampe (3 Slot Vuoti) */}
      <div className="row g-4 mb-5 justify-content-center">
        <h4 className="text-center green Petrona pb-2">Alcuni Esempi</h4>
        {/* SLOT 1 */}
        <div className="col-12 col-md-6 col-lg-4">
          <div
            className="card border-0 bg-transparent shadow-sm hover-card"
            style={{ height: "80%" }}
          >
            <div className="ratio ratio-1x1 overflow-hidden rounded-4">
              <img
                src="PERCORSO_STAMPA_1.jpg"
                alt="Stampa su stoffa 1"
                className="card-img-top object-fit-cover transition-zoom"
              />
            </div>
            <div className="card-body px-1 pt-3 pb-0">
              <h3 className="h5 serif green mb-1">Titolo Stampa 1</h3>
              <p className="small green opacity-75">
                Descrizione del prodotto o del tipo di stampa.
              </p>
            </div>
          </div>
        </div>

        {/* SLOT 2 */}
        <div className="col-12 col-md-6 col-lg-4">
          <div
            className="card border-0 bg-transparent shadow-sm hover-card"
            style={{ height: "80%" }}
          >
            <div className="ratio ratio-1x1 overflow-hidden rounded-4">
              <div
                id="carouselExample"
                className="carousel slide h-100"
                data-bs-ride="carousel"
              >
                <div className="carousel-inner h-100">
                  {/* Foto1 */}
                  <div className="carousel-item active h-100">
                    <img
                      src="stampa1.jpeg"
                      className="d-block w-100 h-100 rounded"
                      alt="Esempio stampa 1"
                    />
                  </div>

                  {/* Foto2 */}
                  <div className="carousel-item h-100">
                    <img
                      src="stampa2.jpeg"
                      className="d-block w-100 h-100 rounded"
                      alt="Esempio stampa 2"
                    />
                  </div>

                  {/* Foto 3 */}
                  <div className="carousel-item h-100">
                    <img
                      src="stampa3.jpeg"
                      className="d-block w-100 h-100 rounded"
                      alt="Esempio stampa 3"
                    />
                  </div>
                </div>

                {/* logic Carousel bootstrap */}
                <button
                  className="carousel-control-prev"
                  type="button"
                  data-bs-target="#carouselExample"
                  data-bs-slide="prev"
                >
                  <span
                    className="carousel-control-prev-icon"
                    aria-hidden="true"
                  ></span>
                  <span className="visually-hidden">Previous</span>
                </button>
                <button
                  className="carousel-control-next"
                  type="button"
                  data-bs-target="#carouselExample"
                  data-bs-slide="next"
                >
                  <span
                    className="carousel-control-next-icon"
                    aria-hidden="true"
                  ></span>
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
            <div className="card-body px-1 pt-3 pb-0">
              <h3 className="h5 serif green mb-1">Titolo Stampa 2</h3>
              <p className="small green opacity-75">
                Descrizione del prodotto o del tipo di stampa.
              </p>
            </div>
          </div>
        </div>

        {/* SLOT 3 */}
        <div className="col-12 col-md-6 col-lg-4">
          <div
            className="card border-0 bg-transparent shadow-sm hover-card"
            style={{ height: "80%" }}
          >
            <div className="ratio ratio-1x1 overflow-hidden rounded-4">
              <img
                src="stampamaglia1.jpeg"
                alt="Stampa su stoffa 3"
                className="card-img-top transition-zoom rounded w-100 h-100"
                style={{ objectFit: "contain", objectPosition: "center" }}
              />
            </div>
            <div className="card-body px-1 pt-3 pb-0">
              <h3 className="h5 serif green mb-1">Titolo Stampa 3</h3>
              <p className="small green opacity-75">
                Descrizione del prodotto o del tipo di stampa.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid py-5 mt-4">
        {/* Titolo Sezione */}
        <div className="row justify-content-center text-center mb-5">
          <div className="col-12 col-md-8">
            <h2 className="display-5 serif green mb-2">
              Listino Prezzi Stampe
            </h2>
            <p className="green opacity-75">
              Tutti i dettagli e le opzioni di personalizzazione per le nostre
              stampe.
            </p>
          </div>
        </div>

        {/* Griglia Card Prezzi */}
        <div className="row g-4 justify-content-center">
          {/* CARD 1: Abbigliamento */}
          <div className="col-12 col-md-6 col-lg-4">
            <div
              className="card h-100 border-0 p-4 rounded-4 shadow-sm"
              style={{ backgroundColor: "rgba(247, 243, 232, 0.7)" }}
            >
              <div className="card-body d-flex flex-column text-center">
                <h3 className="h4 serif green mb-3">Abbigliamento</h3>
                <p className="small text-muted ">
                  Possibilità di stampa sia fronte che retro
                </p>
                <p className="small text-muted mb-4">
                  Disponibili in diverse varianti
                </p>

                <div className="my-auto">
                  <div className="d-flex justify-content-between align-items-center py-2 border-bottom border-secondary border-opacity-10">
                    <span className="green fw-medium">T-Shirt</span>
                    <span className="h5 serif green mb-0">15 &euro;</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center py-2">
                    <span className="green fw-medium">Felpe</span>
                    <span className="h5 serif green mb-0">30 &euro;</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 2: Tela */}
          <div className="col-12 col-md-6 col-lg-4">
            <div
              className="card h-100 border-0 p-4 rounded-4 shadow-sm"
              style={{ backgroundColor: "rgba(247, 243, 232, 0.7)" }}
            >
              <div className="card-body d-flex flex-column text-center">
                <h3 className="h4 serif green mb-2">Sacche o Borse</h3>
                <p className="small text-muted mb-4">
                  Personalizzabili con nomi e disegni
                </p>

                <div className="my-auto">
                  <div className="d-flex justify-content-between align-items-center py-2 border-bottom border-secondary border-opacity-10">
                    <span className="green fw-medium">
                      Sacche di tela o borse
                    </span>
                    <span className="h5 serif green mb-0">10 / 15 &euro;</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center py-2">
                    <span className="green fw-medium">Sacchettini di tela</span>
                    <span className="h5 serif green mb-0">4 &euro;</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 3: Set Asilo */}
          <div className="col-12 col-md-6 col-lg-4">
            <div
              className="card h-100 border-0 p-4 rounded-4 shadow-sm"
              style={{ backgroundColor: "rgba(247, 243, 232, 0.7)" }}
            >
              <div className="card-body d-flex flex-column text-center">
                <h3 className="h4 serif green mb-2">Zaini</h3>
                <p className="small text-muted mb-4">
                  personalizzabili con nomi e disegni
                </p>

                <div className="my-auto">
                  <div className="d-flex justify-content-between align-items-center py-2 border-bottom border-secondary border-opacity-10">
                    <span className="green fw-medium">Zainetti</span>
                    <span className="h5 serif green mb-0">20 / 25 &euro;</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
