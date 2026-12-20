"use client";

import { useState } from "react";
import type { Faq } from "@/lib/faq";

export function FAQ({ items, id }: { items: Faq[]; id?: string }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="faq" id={id}>
      {items.map((item, i) => {
        const open = openIdx === i;
        return (
          <div className="faq__row" key={item.q} data-open={open}>
            <h3>
              <button
                type="button"
                className="faq__toggle"
                aria-expanded={open}
                aria-controls={`faq-panel-${i}`}
                id={`faq-button-${i}`}
                onClick={() => setOpenIdx(open ? null : i)}
              >
                <span>{item.q}</span>
                <span className="faq__mark" aria-hidden="true">
                  {open ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div className="faq__panel-wrap">
              <div
                id={`faq-panel-${i}`}
                role="region"
                aria-labelledby={`faq-button-${i}`}
                className="faq__panel"
              >
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
