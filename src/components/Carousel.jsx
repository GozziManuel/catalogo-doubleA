export default function Carousel() {
  return (
    <div
      id="carouselExample"
      className="carousel slide h-100"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner h-100">
        <div className="carousel-item active h-100">
          <img
            src="/stampa1.jpeg"
            className="d-block w-100 h-100 rounded"
            alt="Esempio stampa 1"
          />
        </div>
        <div className="carousel-item h-100">
          <img
            src="/stampa2.jpeg"
            className="d-block w-100 h-100 rounded"
            alt="Esempio stampa 2"
          />
        </div>
        <div className="carousel-item h-100">
          <img
            src="/stampa3.jpeg"
            className="d-block w-100 h-100 rounded"
            alt="Esempio stampa 3"
          />
        </div>
        <div className="carousel-item h-100">
          <img
            src="/stampa4.jpeg"
            className="d-block w-100 h-100 rounded"
            alt="Esempio stampa 4"
          />
        </div>
      </div>
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
}
