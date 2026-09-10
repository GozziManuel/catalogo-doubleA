export default function FaqsPage() {
  return (
    <div className="container py-5">
      {/* Titolo Sezione */}
      <div className="row justify-content-center text-center mb-5">
        <div className="col-12 col-md-8">
          <h1 className="display-4 Petrona orange mb-3">Domande Frequenti</h1>
          <p className="lead green opacity-75">Presentazione...</p>
        </div>
      </div>

      {/* Accordion FAQ */}
      <div className="row justify-content-center">
        <div className="col-12 col-lg-9">
          <div className="accordion accordion-custom" id="faqAccordion">
            {/* FAQ 1 */}
            <div className="accordion-item border-0 mb-3 rounded-4 overflow-hidden shadow-sm">
              <h2 className="accordion-header" id="headingOne">
                <button
                  className="accordion-button collapsed serif h5 green mb-0 py-3 px-4"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseOne"
                  aria-expanded="false"
                  aria-controls="collapseOne"
                >
                  Che tipo di ricamo posso richiedere?
                </button>
              </h2>
              <div
                id="collapseOne"
                className="accordion-collapse collapse"
                aria-labelledby="headingOne"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body green opacity-85 px-4 pb-4 pt-0">
                  È possibile ricamare scritte a scelta oppure outline
                  (contorni) di fotografie e disegni, selezionando il colore del
                  filo.
                </div>
              </div>
            </div>

            {/* FAQ 2 */}
            <div className="accordion-item border-0 mb-3 rounded-4 overflow-hidden shadow-sm">
              <h2 className="accordion-header" id="headingTwo">
                <button
                  className="accordion-button collapsed serif h5 green mb-0 py-3 px-4"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseTwo"
                  aria-expanded="false"
                  aria-controls="collapseTwo"
                >
                  I ricami sono molto dettagliati o riempiti?
                </button>
              </h2>
              <div
                id="collapseTwo"
                className="accordion-collapse collapse"
                aria-labelledby="headingTwo"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body green opacity-85 px-4 pb-4 pt-0">
                  No. Essendo un lavoro eseguito interamente a mano, per una
                  questione di facilità e resa finale i disegni non vengono
                  riempiti né realizzati con un alto livello di dettaglio.
                  Questo permette di mantenere uno stile pulito, delicato e
                  autenticamente artigianale.
                </div>
              </div>
            </div>

            {/* FAQ 3 */}
            <div className="accordion-item border-0 mb-3 rounded-4 overflow-hidden shadow-sm">
              <h2 className="accordion-header" id="headingThree">
                <button
                  className="accordion-button collapsed serif h5 green mb-0 py-3 px-4"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseThree"
                  aria-expanded="false"
                  aria-controls="collapseThree"
                >
                  Posso inviare una mia immagine o un mio disegno?
                </button>
              </h2>
              <div
                id="collapseThree"
                className="accordion-collapse collapse"
                aria-labelledby="headingThree"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body green opacity-85 px-4 pb-4 pt-0">
                  Sì, puoi inviarci una fotografia, un disegno o un’idea:
                  valuteremo insieme la fattibilità del ricamo e lo adatteremo
                  allo stile più adatto.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
