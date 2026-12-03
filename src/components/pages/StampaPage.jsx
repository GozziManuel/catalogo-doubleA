import Carousel from "../Carousel";

export default function StampaPage() {
  //
  const ArticleStampa = [
    {
      obj: "T-shirt",
      img: "/T-shirt.jpeg",
    },
    {
      obj: "Zainetti",
      img: "/Zainetto.png",
    },
  ];

  //
  const Prices = [
    {
      title: "Abbigliamento",
      obj: "T-shirt",
      price: "15",
      addon: "Possibilità di stampa sia fronte che retro",
      addon2: "Disponibili in diverse varianti",
    },
    {
      title: "Sacche o Borse",
      obj: "Sacche di tela o borse",
      price: "10 / 15",
      obj1: "Sacchettini di tela",
      price1: "4",
      addon: "Personalizzabili con nomi e disegni",
    },
    {
      title: "Zaini",
      obj: "Zainetti",
      price: "25",
      addon: "Personalizzabili con nomi e disegni",
    },
  ];
  return (
    <div className="container-fluid ">
      {/* Intestazione Sezione */}
      <div className="row justify-content-center text-center mb-5">
        <div className="col-12 col-md-8 Slide-in-bottom">
          <h1 className="display-4 serif orange mb-3">Stampa su Stoffa</h1>
        </div>
      </div>

      {/* Griglia Foto Stampe (3 Slot Vuoti) */}
      <div className="row g-4 mb-5 justify-content-center">
        <h4
          className="text-center green Petrona pb-2 Slide-in-bottom"
          style={{ animationDelay: "0.4s" }}
        >
          Alcuni Esempi
        </h4>

        {/* Card Array */}
        {ArticleStampa.map((obj, id) => {
          return (
            <div
              className="col-12 col-md-6 col-lg-4 Slide-in-bottom"
              style={{ animationDelay: `${0.6 + id * 0.2}s` }}
              key={id}
            >
              <div className="product-card h-100 d-flex flex-column rounded-4 overflow-hidden">
                <div className="product-card__media position-relative">
                  <span className="product-card__badge position-absolute top-0 start-0 m-3 rounded-pill px-3 py-1 text-uppercase fw-semibold">
                    Personalizzabile
                  </span>

                  <div className="product-card__img-wrap ratio ratio-1x1">
                    <img
                      src={obj.img}
                      alt="Borsa personalizzabile"
                      className="product-card__img w-100 h-100 object-fit-cover"
                    />
                  </div>
                </div>

                <div className="p-4 d-flex flex-column justify-content-between flex-grow-1">
                  <div>
                    <h3 className="h5 serif green mb-2 fw-semibold">
                      {obj.obj}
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

        {/* SLOT 3 */}
        <div
          className="col-12 col-md-6 col-lg-4 Slide-in-bottom"
          style={{ animationDelay: "1s" }}
        >
          <div className="product-card h-100 d-flex flex-column rounded-4 overflow-hidden">
            <div className="product-card__media position-relative">
              <span className="product-card__badge position-absolute top-0 start-0 m-3 rounded-pill px-3 py-1 text-uppercase fw-semibold">
                Personalizzabile
              </span>

              <div className="product-card__img-wrap ratio ratio-1x1">
                <Carousel />
              </div>
            </div>

            <div className="p-4 d-flex flex-column justify-content-between flex-grow-1">
              <div>
                <h3 className="h5 serif green mb-2 fw-semibold">
                  Sacche o Borse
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
        <div className="row g-4 justify-content-center" id="Prezzi">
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

                    {/* addon 2 */}
                    <p className="small text-muted mb-4">{el.addon2}</p>
                    <div className="my-auto">
                      <div
                        className={`d-flex justify-content-between align-items-center py-2 border-top border-secondary border-opacity-10`}
                      >
                        {/* Prices */}
                        <span className="green fw-medium">{el.obj}</span>
                        <span className="h5 serif green mb-0">
                          {el.price} &euro;
                        </span>
                      </div>
                      {el.obj1 && (
                        <div className="d-flex justify-content-between align-items-center py-2">
                          <span className="green fw-medium">{el.obj1}</span>
                          <span className="h5 serif green mb-0">
                            {el.price1}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
