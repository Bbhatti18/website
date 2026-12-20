/**
 * FAQ content. Used for the visible accordion AND the FAQPage JSON-LD,
 * so the two can never drift apart.
 */
export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "What documents are needed for admission?",
    a: "Bring your CNIC or B-Form, a recent passport-size photograph, and proof of enrolment or employment: for students, a current university/college enrolment or admission letter; for working women, a job letter or employee card. The management will guide you through the rest of the paperwork.",
  },
  {
    q: "What is the security deposit and how do I get it back?",
    a: "The security deposit equals one month's rent. It is fully refundable when you vacate with a standard 30-day prior notice and after the room clearance is completed. Deposit terms are written plainly in your digital residency contract.",
  },
  {
    q: "How are monthly rent and electricity, AC and geyser charges billed?",
    a: "Rent is a fixed monthly amount per your room tier. Electricity and AC usage is metered per room and billed item by item each month, and optional winter geyser charges are billed when used. Every charge appears in an itemized invoice in your portal, so you always know exactly what you are paying for.",
  },
  {
    q: "What are the hostel entry and exit timings?",
    a: "Controlled hostel access runs from 8:00 AM to 10:00 PM daily. Every entry and exit is logged for safety. Quiet hours start at 10:00 PM, and exceptions are arranged with management for genuine academic or work requirements.",
  },
  {
    q: "Are visitors allowed inside the hostel?",
    a: "For residents' safety, outside visitors are generally not allowed inside the premises. Meetings are arranged in the common/hostel area with management's permission, and all visit activity follows the hostel's visitor policy.",
  },
  {
    q: "How do monthly fee payments and receipts work?",
    a: "Through the resident portal: you can verify your payment online and instantly download a PDF receipt for every payment, including rent and utility invoices. Payments are confirmed and recorded the same way each month, so there are no lost paper slips and no ambiguity.",
  },
  {
    q: "Is accommodation available for working women, or only for students?",
    a: "Both. Al Riwaaq Girls Hostel welcomes female university and college students as well as working women, all in a disciplined, female-only environment with the same safety and billing standards for everyone.",
  },
  {
    q: "What room options and prices are available?",
    a: "Shared rooms (3–5 sharing) start from PKR 13,000–14,000/month, 2-sharing rooms are PKR 15,000–17,000/month (our most popular tier), and single private rooms are PKR 28,000/month. AC and attached bathroom options are available; the security deposit is one month's rent.",
  },
  {
    q: "What are the quiet hours and conduct rules?",
    a: "Quiet hours begin at 10:00 PM every day so residents can study and rest without disturbance. The hostel enforces strict, zero-tolerance conduct standards, and management supervises the premises to keep them disciplined and safe.",
  },
  {
    q: "How do I book a visit before admission?",
    a: "Use the Book a Tour or Check Availability buttons anywhere on this site, or message us on WhatsApp. We will confirm a visiting slot, show you the room options and facilities, and explain the admission and billing process in person.",
  },
];
