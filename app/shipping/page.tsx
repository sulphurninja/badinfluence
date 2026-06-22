import { PageShell, PageHero } from "@/components/page-shell";

const faqs = [
  ["WHEN WILL IT SHIP?", "orders placed before 2PM IST dispatch same day. everything else, next business day. you'll get a tracking link the second it leaves us."],
  ["HOW LONG DOES DELIVERY TAKE?", "metro cities: 2–4 days. rest of india: 4–7 days. we use premium couriers because cheap shipping is a bad influence."],
  ["IS SHIPPING FREE?", "free on all orders over ₹2,999. below that, a flat ₹99. cult members (insider tier+) ship free, always."],
  ["DO YOU SHIP INTERNATIONALLY?", "select drops, yes. duties calculated at checkout. the cult is global."],
  ["CAN I TRACK MY ORDER?", "every order comes with live tracking. check your member dashboard or the email."],
];

export default function ShippingPage() {
  return (
    <PageShell>
      <PageHero eyebrow="LOGISTICS" title="SHIPPING" sub="fast, tracked, and premium-packaged. how it gets to you." />
      <section className="mx-auto max-w-[820px] px-[clamp(16px,5vw,32px)] py-[clamp(40px,6vw,72px)]">
        <div className="divide-y divide-smoke border-y border-smoke">
          {faqs.map(([q, a]) => (
            <div key={q} className="py-6">
              <h3 className="font-display text-xl text-bone">{q}</h3>
              <p className="mt-2 text-ash">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
