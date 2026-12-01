function Homepage() {
  return (
    <section className="container-fluid Petrona mt-4">
      <div className="mb-5 row ">
        <div className="img-container d-flex justify-content-center justify-content-lg-end col-md-12 col-12 col-lg-5">
          <img
            className="homepage-logo mb-3"
            src="/logoImage.png"
            alt="Logo Double A"
          />
        </div>
        <div className="col-md-12 col-lg-7 col-12">
          <h1 className="fw-bold green">Benvenuti in DoubleA</h1>
          <div className="home-intro-copy">
            <p>
              Offriamo un servizio di personalizzazione artigianale pensato per
              chi desidera prodotti unici, realizzati con cura e attenzione in
              ogni fase del processo. Potrai scegliere tra diversi articoli –
              t-shirt, sacche di stoffa, zaini, borse in tela e quadretti –
              tutti personalizzabili secondo i tuoi gusti e le tue idee.
            </p>
            <p>
              Ogni progetto nasce da un confronto: partiamo da un’immagine, una
              scritta, una foto o anche solo da un’idea raccontata a parole.
              Tutti i prodotti sono realizzati su ordinazione, uno alla volta:
              non produciamo in serie, ma dedichiamo il tempo necessario a ogni
              creazione per assicurare un risultato curato e fedele alla tua
              idea.
            </p>
            <p>
              Il nostro obiettivo è trasformare un oggetto di uso quotidiano in
              qualcosa che racconti una storia, un ricordo o un’emozione.{" "}
              <strong>Hai un’idea? Raccontacela.</strong> Saremo felici di
              aiutarti a trasformarla in un prodotto personalizzato, fatto a
              mano con cura e passione.
            </p>
          </div>
        </div>
      </div>

      <div
        className=" colorBlock d-flex flex-column w-100 justify-content-center align-items-center mb-3"
        style={{ marginTop: "60px", borderRadius: "10px" }}
      >
        <div>
          <h4 className="green mt-4">Come Lavoriamo</h4>
        </div>
        <div className="row g-3 p-3">
          <div className="col-lg-4 col-md-6 col-12 col-sm-6">
            <h5 className="fw-bold orange">🎨 Grafica originale</h5>
            <p>
              Progettiamo internamente ogni grafica, ascoltando le tue idee e
              trasformandole in qualcosa di concreto.
            </p>
          </div>
          <div className="col-lg-4 col-md-6 col-12 col-sm-6">
            <h5 className="fw-bold orange">🔥 Stampa a caldo</h5>
            <p>
              Utilizziamo la pressa a caldo per dare vita alle tue idee su
              stoffa.
            </p>
          </div>
          <div className="col-lg-4 col-md-12 col-12 col-sm-12">
            <h5 className="fw-bold orange">🧵 Ricamo a mano su richiesta</h5>
            <p>
              Ricamo a mano su richiesta Per chi desidera un tocco ancora più
              artigianale, realizziamo ricami a mano per le collezioni dei tuoi
              eventi speciali.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Homepage;
