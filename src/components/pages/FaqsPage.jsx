"use client";

import { useState } from "react";

const faqs = [
  {
    id: "collapseOne",
    headingId: "headingOne",
    question: "Che tipo di ricamo posso richiedere?",
    answer:
      "Per il ricamo su maglia sono state create collezioni apposite per gli eventi speciali, è possibile personalizzare la scritta di default aggiungendoci le date o eventualmente i nomi. Per il ricamo su tela è possibile richiedere la personalizzazione con qualsiasi immagine personale.",
  },
  {
    id: "collapseTwo",
    headingId: "headingTwo",
    question: "I ricami sono molto dettagliati o riempiti?",
    answer:
      "No. Essendo un lavoro eseguito interamente a mano, per una questione di facilità e resa finale i disegni non vengono riempiti né realizzati con un alto livello di dettaglio. Questo permette di mantenere uno stile pulito, delicato e autenticamente artigianale.",
  },
  {
    id: "collapseThree",
    headingId: "headingThree",
    question: "Posso inviare una mia immagine o un mio disegno?",
    answer:
      "Sì, puoi inviarci una fotografia, un disegno o un’idea: valuteremo insieme la fattibilità del ricamo e lo adatteremo allo stile più adatto.",
  },
  {
    id: "collapseFour",
    headingId: "headingFour",
    question: "Si può stampare su prodotti forniti dal cliente?",
    answer:
      "E’ possibile effettuare la stampa su prodotti forniti dal cliente, previa verifica del prodotto per idoneità. In tal caso il prezzo è minore rispetto a quanto riportato nelle pagine precedenti.",
  },
];

export default function FaqsPage() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="container py-5">
      {/* Titolo Sezione */}
      <div className="row justify-content-center text-center mb-5">
        <div className="col-12 col-md-8">
          <h1 className="display-4 Petrona orange mb-3">Domande Frequenti</h1>
        </div>
      </div>

      {/* Accordion FAQ */}
      <div className="row justify-content-center">
        <div className="col-12 col-lg-9">
          <div className="accordion accordion-custom" id="faqAccordion">
            {faqs.map(({ id, headingId, question, answer }) => {
              const isOpen = openFaq === id;

              return (
                <div
                  className="accordion-item border-0 mb-3 rounded-4 overflow-hidden shadow-sm"
                  key={id}
                >
                  <h2 className="accordion-header" id={headingId}>
                    <button
                      className={`accordion-button ${isOpen ? "" : "collapsed"} serif h5 green mb-0 py-3 px-4`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={id}
                      onClick={() => setOpenFaq(isOpen ? null : id)}
                    >
                      {question}
                    </button>
                  </h2>
                  <div
                    id={id}
                    className={`accordion-collapse collapse${isOpen ? " show" : ""}`}
                    aria-labelledby={headingId}
                  >
                    <div className="accordion-body green opacity-85 px-4 pb-4 pt-0">
                      {answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
