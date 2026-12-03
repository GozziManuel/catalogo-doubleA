function MatrimoniPage() {
  const ArticleMatrimoni = [
    { obj: "Maglia per Sposo", img: "/Sposo.png" },
    { obj: "Maglia per Sposa", img: "/Sposa.jpeg" },
    { obj: "Borsa personalizzabile", img: "/Borsetta.png" },
    { obj: "Pochette Personalizzabile", img: "/Pochette.png" },
  ];

  //

  const Prices = [
    {
      title: "Kit Team Bride",
      objs: ["Maglia", "Pochette"],
      price: "29,90",
      addon: "Il più conveniente",
    },
    {
      title: "Kit Party",
      objs: ["Maglia", "Borsa in tela"],
      price: "32,90",
    },
    {
      title: "Kit Completo",
      objs: ["Maglia", "Pochette", "Borsa in tela"],
      price: "39,90",
    },
  ];
  return (
    <div className="container-fluid Petrona mb-4">
      {" "}
      <div className="row justify-content-center text-center mb-5">
        <div className="col-12 col-md-8">
          <h1 className="display-4 Petrona orange mb-3 Slide-in-bottom">
            Matrimoni
          </h1>
          <p
            className="lead  Slide-in-bottom"
            style={{ animationDelay: "0.4s" }}
          >
            Grafica pensata per adii al Nubilato e al Celibato. Include Maglia
            grafica fissa con davanti personalizzabile con nome o ruolo,
            pochette e/o borsa in tela personalizzabile.
          </p>
        </div>
      </div>
      {/* Griglia Foto Nuove Nascite */}
      <div className="row g-4">
        {ArticleMatrimoni.map((obj, id) => {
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
        {/* Griglia Card Prezzi */}

        <div
          className="row g-4 justify-content-center mt-5"
          id="Prezzi"
          style={{ marginTop: "100px" }}
        >
          {/* Titolo Sezione */}
          <div className="row justify-content-center text-center mb-3">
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
          {Prices.map((el, id) => {
            return (
              <div className="col-12 col-md-6 col-lg-4" key={id}>
                <div
                  className="card h-100 border-0 p-4 rounded-4 shadow-sm"
                  style={{ backgroundColor: "rgba(247, 243, 232, 0.7)" }}
                >
                  <div className="card-body d-flex flex-column text-center">
                    <h3 className="h4 serif green mb-2">{el.title}</h3>

                    <div className="mb-3">
                      <span className="display-6 serif green fw-bold">
                        {el.price} &euro;
                      </span>
                    </div>

                    <div className="mt-auto pt-3 border-top border-secondary border-opacity-10 text-start">
                      <span className="d-block small fw-bold text-uppercase green mb-2 ">
                        Include:
                      </span>
                      {el.objs.map((el, id) => {
                        return (
                          <div
                            className="d-flex justify-content-between small py-1"
                            key={id}
                          >
                            <span>{el}</span>
                          </div>
                        );
                      })}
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

export default MatrimoniPage;
