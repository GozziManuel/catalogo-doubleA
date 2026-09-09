import "../assets/css/App.css";

function Homepage() {
  return (
    <section className="container-fluid Petrona mt-4">
      <div className="mb-5 row ">
        <div className="img-container d-flex  justify-content-md-end justify-content-start col-md-6  col-12">
          <img
            className="mb-3"
            src="shirtHomePage.jpeg "
            alt=""
            style={{
              width: "70%",
              borderRadius: "20px",
              flexShrink: "initial",
            }}
          />
        </div>
        <div className=" col-md-6  col-12">
          <h1 className="  fw-bold green">Benvenuti in ..</h1>
          <p>Breve presentazione</p>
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
              Per chi desidera un tocco ancora più artigianale, realizziamo
              ricami a mano di scritte o piccoli disegni.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Homepage;
