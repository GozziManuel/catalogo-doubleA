import CarouselNatale from "../CarouselNatale";

export default function RicamiPage() {
  const ArticleRicami = [
    {
      obj: "T-shirt",
      img: "/",
    },
    {
      obj: "Ricamo su Tela/Quadro",
      img: "/Ricami4.jpeg",
    },
  ];
  //
  const Prices = [
    {
      title: "Abbigliamento",
      obj: "T-shirt",
      price: "25",
      addon: "Disponibili in diverse varianti",
    },

    {
      title: "Collezione Natale",
      obj: "Palline con iniziale nome ",
      obj2: "Ricamo o osso con nome cane/gatto",
      priceBig: "25",
      addon: "Personalizzabili con nomi e disegni",
    },
  ];
  return (
    <div className="container-fluid Petrona mb-4">
      {/* Intestazione Sezione */}
      <div className="row justify-content-center text-center mb-5">
        <div className="col-12 col-md-8">
          <h1 className="display-4 Petrona orange mb-3 Slide-in-bottom">
            Ricamo a Mano
          </h1>
          <p
            className="lead  Slide-in-bottom"
            style={{ animationDelay: "0.4s" }}
          >
            Collezione T-Shirt ricamate Capsule Occasioni per le feste di: San
            Valentino (Mon amour since) , Festa del Papà (Dad N since), Festa
            della Mamma (Mom N since), Anniversari (Together since) ( scritta
            davanti Petto sx fissa in cui si può cambiare solo il nome e la
            data)
          </p>
        </div>
      </div>

      {/* Griglia Foto Ricami */}
      <div className="row g-4">
        {/* SLOT 1 */}
        {ArticleRicami.map((el, id) => {
          return (
            <div
              className="col-12 col-md-6 col-lg-4 Slide-in-bottom"
              style={{ animationDelay: `${0.6 + id * 0.2}s` }}
              key={id}
            >
              <div className="product-card h-100 d-flex flex-column rounded-4 overflow-hidden">
                <div className="product-card__media position-relative">
                  <span className="product-card__badge position-absolute top-0 start-0 m-3 rounded-pill px-3 py-1 text-uppercase fw-semibold">
                    {el.time ? el.time : "Personalizzabile"}
                  </span>

                  <div className="product-card__img-wrap ratio ratio-1x1">
                    <img
                      src={el.img}
                      alt="Borsa personalizzabile"
                      className="product-card__img w-100 h-100 object-fit-cover"
                    />
                  </div>
                </div>

                <div className="p-4 d-flex flex-column justify-content-between flex-grow-1">
                  <div>
                    <h3 className="h5 serif green mb-2 fw-semibold">
                      {el.obj}
                    </h3>
                  </div>

                  <a
                    className="product-card__footer d-flex align-items-center justify-content-between pt-2 text-decoration-none"
                    href="#Prezzi"
                  >
                    <span className="small fw-medium text-dark">
                      Scopri i prezzi
                    </span>
                    <span
                      className="product-card__arrow green"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}

        {/* Card For carousel Detail */}
        <div
          className="col-12 col-md-6 col-lg-4 Slide-in-bottom"
          style={{ animationDelay: "1s" }}
        >
          <div className="product-card h-100 d-flex flex-column rounded-4 overflow-hidden">
            <div className="product-card__media position-relative">
              <span className="product-card__badge position-absolute top-0 start-0 m-3 rounded-pill px-3 py-1 text-uppercase fw-semibold">
                Prenotabili e reallizzabili da Ottobre entro 5 Dicembre
              </span>

              <div className="product-card__img-wrap ratio ratio-1x1">
                <CarouselNatale />
              </div>
            </div>

            <div className="p-4 d-flex flex-column justify-content-between flex-grow-1">
              <div>
                <h3 className="h5 serif green mb-2 fw-semibold">
                  Collezione Natale
                </h3>
              </div>

              <a
                className="product-card__footer d-flex align-items-center justify-content-between pt-2 text-decoration-none"
                href="#Prezzi"
              >
                <span className="small fw-medium text-dark">
                  Scopri i prezzi
                </span>
                <span className="product-card__arrow green" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid py-5 mt-4" id="Prezzi">
        {/* Titolo Sezione */}
        <div className="row justify-content-center text-center mb-5">
          <div className="col-12 col-md-8">
            <h2
              className="display-5 serif green mb-2 Slide-in-bottom"
              style={{ animationDelay: "1.2s" }}
            >
              Listino Prezzi Ricami
            </h2>
            <p
              className="green  Slide-in-bottom"
              style={{ animationDelay: "1.4s" }}
            >
              Tutti i dettagli e le opzioni di personalizzazione per le nostre
              lavorazioni a mano.
            </p>
          </div>
        </div>

        {/* Griglia Card Prezzi */}
        <div className="row g-4 justify-content-center">
          {Prices.map((el, id) => {
            return (
              <div className="col-12 col-md-6 col-lg-4" key={id}>
                <div
                  className="card h-100 border-0 p-4 rounded-4 shadow-sm"
                  style={{ backgroundColor: "rgba(247, 243, 232, 0.7)" }}
                >
                  <div className="card-body d-flex flex-column text-center">
                    {/* Title */}
                    <h3 className="h4 serif green mb-3">{el.title}</h3>

                    {/* addon 1 */}
                    <p className="small text-muted ">{el.addon}</p>

                    {el.priceBig && (
                      <div className="mb-3">
                        <span className="display-6 serif green fw-bold">
                          {el.priceBig}&euro;
                        </span>
                        <span className="d-block small text-muted">
                          prezzo base
                        </span>
                      </div>
                    )}

                    {/*  */}
                    <div className="my-auto">
                      <div
                        className={`d-flex justify-content-between align-items-center py-2 border-top border-secondary border-opacity-10`}
                      >
                        {/* Prices 1 */}
                        <span className="green fw-medium">{el.obj}</span>
                        {el.price && (
                          <span className="h5 serif green mb-0">
                            {el.price} &euro;
                          </span>
                        )}
                      </div>

                      {el.obj2 && (
                        <div className="d-flex justify-content-between align-items-center py-2">
                          <span className="green fw-medium">{el.obj2}</span>
                          <span className="h5 serif green mb-0">
                            {el.price2}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/*  */}
          {/*  **** CardPRICE for carousel */}
          <div className="col-12 col-md-6 col-lg-4">
            <div
              className="card h-100 border-0 p-4 rounded-4 shadow-sm"
              style={{ backgroundColor: "rgba(247, 243, 232, 0.7)" }}
            >
              <div className="card-body d-flex flex-column text-center">
                {/* Title */}
                <h3 className="h4 serif green mb-3">Tela o Quadro</h3>

                {/* addon 1 */}
                <p className="small text-muted ">
                  Possibilità di inserire cuore o fiorellino all'uncinetto
                </p>

                <div className="mb-3">
                  <span className="display-6 serif green fw-bold">
                    10&euro;
                  </span>
                  <span className="d-block small text-muted">prezzo base</span>
                </div>

                {/*  */}
                <div className="my-auto">
                  <div
                    className={`d-flex justify-content-between align-items-center py-2 border-top border-secondary border-opacity-10`}
                  >
                    {/* Prices 1 */}
                    <span className="green fw-medium">Letterine</span>
                    <span className="h5 serif green mb-0">+3&euro;</span>
                  </div>
                  {/* Prices 2 */}

                  <div className="d-flex justify-content-between align-items-center py-2">
                    <span className="green fw-medium">Cuore uncinetto</span>
                    <span className="h5 serif green mb-0">+1&euro;</span>
                  </div>
                  {/* Prices 3 */}
                  <div className="d-flex justify-content-between align-items-center py-2">
                    <span className="green fw-medium">Fiore uncinetto</span>
                    <span className="h5 serif green mb-0">+2.50&euro;</span>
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
