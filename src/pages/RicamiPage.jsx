import { Link } from "react-router";

export default function RicamiPage() {
  return (
    <div className="container-fluid Petrona mb-4">
      {/* Intestazione Sezione */}
      <div className="row justify-content-center text-center mb-5">
        <div className="col-12 col-md-8">
          <h1 className="display-4 Petrona orange mb-3 animationLate">
            Ricamo a Mano
          </h1>
          <p className="lead green animation">Presentazione...</p>
        </div>
      </div>

      {/* Griglia Foto Ricami */}
      <div className="row g-4">
        {/* SLOT 1 */}
        <div className="col-12 col-md-6 col-lg-4 animationCard">
          <div className="card h-100 border-0 bg-transparent shadow-sm hover-card">
            <div className="ratio ratio-1x1 overflow-hidden rounded-4">
              <img
                src="PERCORSO_IMMAGINE_1.jpg"
                alt="Ricamo a mano 1"
                className="card-img-top object-fit-cover transition-zoom"
              />
            </div>
            <div className="card-body px-1 pt-3 pb-0">
              <h3 className="h5 serif green mb-1">Titolo Ricamo 1</h3>
              <p className="small green opacity-75">
                Breve descrizione del lavoro svolto.
              </p>
            </div>
          </div>
        </div>

        {/* SLOT 2 */}
        <div className="col-12 col-md-6 col-lg-4 animationCard">
          <div className="card h-100 border-0 bg-transparent shadow-sm hover-card">
            <div className="ratio ratio-1x1 overflow-hidden rounded-4">
              <img
                src="PERCORSO_IMMAGINE_2.jpg"
                alt="Ricamo a mano 2"
                className="card-img-top object-fit-cover transition-zoom"
              />
            </div>
            <div className="card-body px-1 pt-3 pb-0">
              <h3 className="h5 serif green mb-1">Titolo Ricamo 2</h3>
              <p className="small green opacity-75">
                Breve descrizione del lavoro svolto.
              </p>
            </div>
          </div>
        </div>

        {/* SLOT 3 */}
        <div className="col-12 col-md-6 col-lg-4 animationCard">
          <div className="card h-100 border-0 bg-transparent shadow-sm hover-card">
            <div className="ratio ratio-1x1 overflow-hidden rounded-4">
              <img
                src="PERCORSO_IMMAGINE_3.jpg"
                alt="Ricamo a mano 3"
                className="card-img-top object-fit-cover transition-zoom"
              />
            </div>
            <div className="card-body px-1 pt-3 pb-0">
              <h3 className="h5 serif green mb-1">Titolo Ricamo 3</h3>
              <p className="small green opacity-75">
                Breve descrizione del lavoro svolto.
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
              Listino Prezzi Ricami
            </h2>
            <p className="green opacity-75">
              Tutti i dettagli e le opzioni di personalizzazione per le nostre
              lavorazioni a mano.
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
                <p className="small text-muted mb-4">
                  Disponibili in diverse varianti
                </p>

                <div className="my-auto">
                  <div className="d-flex justify-content-between align-items-center py-2 border-bottom border-secondary border-opacity-10">
                    <span className="green fw-medium">T-Shirt</span>
                    <span className="h5 serif green mb-0">20 / 25€</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center py-2">
                    <span className="green fw-medium">Felpe</span>
                    <span className="h5 serif green mb-0">35€</span>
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
                <h3 className="h4 serif green mb-2">Tela</h3>
                <p className="small text-muted mb-4">
                  Possibilità di inserire cuore o fiorellino all'uncinetto
                </p>

                <div className="mb-3">
                  <span className="display-6 serif green fw-bold">10€</span>
                  <span className="d-block small text-muted">prezzo base</span>
                </div>

                <div className="mt-auto pt-3 border-top border-secondary border-opacity-10 text-start">
                  <span className="d-block small fw-bold text-uppercase green mb-2 opacity-75">
                    Extra & Personalizzazioni:
                  </span>
                  <div className="d-flex justify-content-between small py-1 green">
                    <span>Letterine</span>
                    <span>+3€</span>
                  </div>
                  <div className="d-flex justify-content-between small py-1 green">
                    <span>Cuore uncinetto</span>
                    <span>+1€</span>
                  </div>
                  <div className="d-flex justify-content-between small py-1 green">
                    <span>Fiore uncinetto</span>
                    <span>+2,50€</span>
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
                <h3 className="h4 serif green mb-2">Set Asilo</h3>
                <p className="small text-muted mb-4">
                  Con ricamo punto croce, disponibile in diverse varianti
                </p>

                <div className="my-auto">
                  <div className="d-flex justify-content-between align-items-center py-2 border-bottom border-secondary border-opacity-10">
                    <span className="green fw-medium">Kit Completo</span>
                    <span className="h5 serif green mb-0">30€</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center py-2">
                    <span className="green fw-medium">Solo Sacca</span>
                    <span className="h5 serif green mb-0">15€</span>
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
