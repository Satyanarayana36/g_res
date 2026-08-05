import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ChatWidget from "@/components/ChatWidget";

import heroDish from "@/assets/hero-dish.jpg";
import interior from "@/assets/interior.jpg";
import biryani from "@/assets/biryani.jpg";
import chef from "@/assets/chef.jpg";

export const Route = createFileRoute("/")({
  component: Home,
});

const nav = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

const highlights = [
  {
    title: "Hyderabadi Dum Biryani",
    body: "Saffron-infused basmati, slow-cooked in copper handi with heritage spice blend.",
  },
  {
    title: "Butter Chicken Royale",
    body: "Silken tomato gravy finished with cultured butter and roasted fenugreek.",
  },
  {
    title: "Tandoori Paneer Tikka",
    body: "Charcoal-grilled paneer marinated in yogurt with the chef's signature masala.",
  },
];

const menu = {
  Starters: [
    ["Chicken Tikka", 399, "Tender grilled chicken with authentic Indian spices"],
    ["Paneer Tikka", 299, "Charcoal grilled paneer with traditional flavors"],
    ["Crispy Corn", 199, "Golden crispy corn tossed with spices"],
  ],
  "Main Course": [
    ["Hyderabadi Chicken Biryani", 399, "Authentic dum cooked aromatic biryani"],
    ["Butter Chicken", 449, "Creamy tomato based chicken curry"],
    ["Paneer Butter Masala", 299, "Rich creamy paneer curry"],
  ],
  Desserts: [
    ["Gulab Jamun", 120, "Soft traditional Indian sweet served warm"],
    ["Ice Cream", 150, "Premium flavored ice cream"],
  ],
  Drinks: [
    ["Fresh Lime Soda", 100, "Refreshing lemon drink"],
    ["Mango Lassi", 180, "Traditional creamy mango yogurt drink"],
  ],
};

const reviews = [
  {
    name: "Rahul Sharma",
    text: "Amazing food quality and excellent service. The biryani taste was unforgettable.",
  },
  {
    name: "Priya Reddy",
    text: "Beautiful ambience with premium dining experience. Perfect place for family dinners.",
  },
  {
    name: "Arjun Kumar",
    text: "The chef specials were outstanding. Every dish had authentic flavors.",
  },
];

function Home() {
  return (
    <div className="bg-background text-foreground">
      <Nav />
      <Hero />
      <Highlights />
      <About />
      <Special />
      <Menu />
      <Chef />
      <Reviews />
      <Reserve />
      <Contact />
      <Footer />
      <ChatWidget />

    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#home" className="flex items-baseline gap-2">
          <span className="font-display text-2xl tracking-tight text-accent">GKVSS</span>
          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.28em] text-muted-foreground sm:inline">
            Restaurant
          </span>
        </a>
        <nav className="hidden items-center gap-9 md:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-medium text-foreground/75 transition-colors hover:text-saffron"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="#reserve"
          className="hidden rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground shadow-sm transition hover:bg-accent/90 md:inline-block"
        >
          Reserve
        </a>
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
          aria-label="Menu"
        >
          <span className="block h-[2px] w-6 bg-foreground" />
          <span className="mt-1.5 block h-[2px] w-6 bg-foreground" />
          <span className="mt-1.5 block h-[2px] w-4 bg-foreground" />
        </button>
      </div>
      {open && (
        <div className="border-t border-border md:hidden">
          <div className="flex flex-col gap-1 px-6 py-4">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm text-foreground/80"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#reserve"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-accent px-4 py-2 text-center text-sm text-accent-foreground"
            >
              Reserve
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 pb-24 pt-16 md:grid-cols-12 md:pt-24">
        <div className="md:col-span-7 md:pt-10">
          <p className="eyebrow">Est. Hyderabad · Fine Indian Dining</p>
          <h1 className="mt-6 font-display text-[3.4rem] leading-[0.95] tracking-tight text-foreground sm:text-7xl md:text-[6rem]">
            A royal table,
            <br />
            <em className="text-accent">reimagined</em> daily.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Experience authentic Indian cuisine crafted with royal flavors, premium
            ingredients and the warm elegance of a modern fine-dining atmosphere.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#reserve"
              className="rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-accent-foreground shadow-sm transition hover:bg-accent/90"
            >
              Reserve a Table
            </a>
            <a
              href="#menu"
              className="rounded-full border border-foreground/25 px-7 py-3.5 text-sm font-medium text-foreground transition hover:border-saffron hover:text-saffron"
            >
              Explore the Menu →
            </a>
          </div>

          <div className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-8 text-sm">
            <div>
              <div className="font-display text-3xl text-accent">18+</div>
              <div className="text-muted-foreground">Years</div>
            </div>
            <div>
              <div className="font-display text-3xl text-accent">32</div>
              <div className="text-muted-foreground">Awards</div>
            </div>
            <div>
              <div className="font-display text-3xl text-accent">4.9★</div>
              <div className="text-muted-foreground">Diner rating</div>
            </div>
          </div>
        </div>

        <div className="relative md:col-span-5">
          <div className="absolute -left-4 top-6 -z-10 h-full w-full rounded-3xl bg-sand" />
          <img
            src={heroDish}
            alt="Signature plated dish at GKVSS Restaurant"
            width={1600}
            height={1400}
            className="h-[520px] w-full rounded-3xl object-cover shadow-xl"
          />
          <div className="absolute -bottom-6 -left-6 rounded-2xl bg-card px-5 py-4 shadow-lg ring-1 ring-border">
            <p className="eyebrow">Today's Chef Table</p>
            <p className="mt-1 font-display text-lg">Hyderabadi Tasting Menu</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Highlights() {
  return (
    <section className="border-y border-border bg-cream/60">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Signature Dishes</p>
            <h2 className="mt-3 max-w-xl font-display text-4xl leading-tight md:text-5xl">
              Recipes carried through generations, plated for today.
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Every plate combines heirloom techniques with the precision of a modern
            kitchen — served in an atmosphere that lets the food speak.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {highlights.map((h, i) => (
            <article
              key={h.title}
              className="group rounded-2xl border border-border bg-card p-8 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="font-display text-2xl text-saffron">
                0{i + 1}
              </div>
              <div className="my-5 h-px w-10 bg-saffron/60" />
              <h3 className="font-display text-2xl">{h.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {h.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid gap-14 md:grid-cols-12 md:gap-20">
        <div className="md:col-span-6">
          <img
            src={interior}
            alt="Bright interior of GKVSS Restaurant"
            loading="lazy"
            width={1400}
            height={1600}
            className="h-full max-h-[640px] w-full rounded-3xl object-cover shadow-md"
          />
        </div>
        <div className="md:col-span-6 md:pt-8">
          <p className="eyebrow">Our Story</p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] md:text-6xl">
            A royal dining experience,
            <em className="text-accent"> reinterpreted</em>.
          </h2>
          <div className="mt-8 space-y-5 text-[1.02rem] leading-relaxed text-muted-foreground">
            <p>
              At GKVSS Restaurant, every dish celebrates India's rich culinary
              heritage — refined for the modern table with luxurious presentation
              and unforgettable flavors.
            </p>
            <p>
              Our chefs blend traditional recipes with contemporary techniques to
              craft a dining experience that feels both familiar and elevated.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-8">
            <div>
              <dt className="eyebrow">Est.</dt>
              <dd className="mt-1 font-display text-2xl">2008</dd>
            </div>
            <div>
              <dt className="eyebrow">Cuisine</dt>
              <dd className="mt-1 font-display text-2xl">Royal Indian</dd>
            </div>
            <div>
              <dt className="eyebrow">Seating</dt>
              <dd className="mt-1 font-display text-2xl">120 guests</dd>
            </div>
            <div>
              <dt className="eyebrow">Location</dt>
              <dd className="mt-1 font-display text-2xl">Hyderabad</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

function Special() {
  return (
    <section className="bg-sand/50">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 py-24 md:grid-cols-12">
        <div className="md:col-span-6">
          <img
            src={biryani}
            alt="Royal Hyderabadi Dum Biryani"
            loading="lazy"
            width={1400}
            height={1200}
            className="w-full rounded-3xl object-cover shadow-lg"
          />
        </div>
        <div className="md:col-span-6">
          <p className="eyebrow">Today's Special</p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] md:text-6xl">
            Royal Hyderabadi
            <br />
            <em className="text-accent">Dum Biryani</em>
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">
            Saffron basmati layered with heritage spices and slow-cooked over a sealed
            copper handi — a recipe our chefs have perfected for over a decade.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              "Authentic dum cooking",
              "Chef's signature recipe",
              "Serves 2 guests",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3 text-foreground">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-saffron/15 text-saffron">
                  ✓
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex items-center gap-6">
            <span className="font-display text-4xl text-accent">₹699</span>
            <a
              href="#reserve"
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition hover:bg-accent/90"
            >
              Order Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Menu() {
  return (
    <section id="menu" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">The Menu</p>
        <h2 className="mt-4 font-display text-5xl leading-tight md:text-6xl">
          Crafted with <em className="text-accent">care</em>, served with warmth.
        </h2>
      </div>

      <div className="mt-16 grid gap-10 md:grid-cols-2">
        {Object.entries(menu).map(([section, items]) => (
          <div
            key={section}
            className="rounded-3xl border border-border bg-card p-8 md:p-10"
          >
            <div className="flex items-baseline justify-between border-b border-border pb-4">
              <h3 className="font-display text-3xl">{section}</h3>
              <span className="eyebrow">
                {items.length} dishes
              </span>
            </div>
            <ul className="mt-6 divide-y divide-border">
              {items.map(([name, price, desc]) => (
                <li key={name as string} className="flex items-start justify-between gap-6 py-5">
                  <div>
                    <div className="font-display text-lg">{name}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{desc}</div>
                  </div>
                  <div className="whitespace-nowrap font-display text-lg text-saffron">
                    ₹{price as number}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Chef() {
  return (
    <section id="gallery" className="border-y border-border bg-cream/60">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 py-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <img
            src={chef}
            alt="Chef Arjun Rao, Executive Master Chef"
            loading="lazy"
            width={1200}
            height={1500}
            className="w-full rounded-3xl object-cover shadow-md"
          />
        </div>
        <div className="md:col-span-7 md:pt-10">
          <p className="eyebrow">Executive Chef</p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] md:text-6xl">
            Chef Arjun Rao
          </h2>
          <p className="mt-3 font-display text-2xl text-saffron italic">
            Executive Master Chef
          </p>
          <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
            Chef Arjun Rao combines authentic Indian culinary traditions with modern
            fine-dining techniques. Every dish is handcrafted using premium
            ingredients, delivering a luxurious experience inspired by India's rich
            heritage.
          </p>

          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4">
            {[
              ["18+", "Years"],
              ["32", "Awards"],
              ["12", "Kitchens led"],
            ].map(([n, l]) => (
              <div
                key={l}
                className="rounded-2xl border border-border bg-card px-4 py-5 text-center"
              >
                <div className="font-display text-3xl text-accent">{n}</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">Kind Words</p>
        <h2 className="mt-4 font-display text-5xl md:text-6xl">
          What our guests <em className="text-accent">say</em>
        </h2>
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {reviews.map((r) => (
          <figure
            key={r.name}
            className="flex flex-col rounded-3xl border border-border bg-card p-8"
          >
            <div className="text-saffron">★★★★★</div>
            <blockquote className="mt-5 flex-1 text-[1.02rem] leading-relaxed text-foreground/85">
              "{r.text}"
            </blockquote>
            <figcaption className="mt-6 border-t border-border pt-4 font-display text-lg">
              {r.name}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Reserve() {
  const [sent, setSent] = useState(false);
  return (
    <section id="reserve" className="bg-accent text-accent-foreground">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 py-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-saffron">
            Reservations
          </p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] md:text-6xl">
            Reserve your table
          </h2>
          <p className="mt-6 max-w-md text-accent-foreground/75">
            Weekend seatings fill quickly. Share a few details and our host will
            confirm your reservation within the hour.
          </p>
          <ul className="mt-10 space-y-3 text-sm text-accent-foreground/80">
            <li>• Open daily, 11:00 AM – 11:30 PM</li>
            <li>• Private dining available for parties of 8+</li>
            <li>• Complimentary valet for reservations</li>
          </ul>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="rounded-3xl bg-card p-8 text-foreground shadow-xl md:col-span-7 md:p-10"
        >
          {sent ? (
            <div className="grid place-items-center py-16 text-center">
              <div className="font-display text-3xl text-accent">Thank you!</div>
              <p className="mt-3 max-w-sm text-muted-foreground">
                Your table request has been received. We'll confirm shortly.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Full Name" name="name" />
              <Field label="Phone Number" name="phone" type="tel" />
              <Field label="Email Address" name="email" type="email" />
              <Field label="Date" name="date" type="date" />
              <SelectField label="Time" name="time" options={["6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM"]} />
              <SelectField label="Guests" name="guests" options={["1", "2", "3", "4", "5", "6+"]} />
              <div className="md:col-span-2">
                <Field label="Special Request" name="request" textarea />
              </div>
              <div className="md:col-span-2">
                <button className="w-full rounded-full bg-accent py-4 font-medium text-accent-foreground transition hover:bg-accent/90">
                  Request Reservation
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  textarea,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
}) {
  const cls =
    "w-full rounded-xl border border-border bg-background px-4 py-3.5 text-foreground placeholder:text-muted-foreground focus:border-saffron focus:outline-none focus:ring-2 focus:ring-saffron/30";
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      {textarea ? (
        <textarea name={name} rows={3} className={cls} placeholder={label} />
      ) : (
        <input name={name} type={type} className={cls} placeholder={label} />
      )}
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      <select
        name={name}
        className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-foreground focus:border-saffron focus:outline-none focus:ring-2 focus:ring-saffron/30"
        defaultValue=""
      >
        <option value="" disabled>
          Select {label}
        </option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-24">
      <div className="text-center">
        <p className="eyebrow">Contact</p>
        <h2 className="mt-4 font-display text-5xl md:text-6xl">
          Come <em className="text-accent">dine</em> with us
        </h2>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {[
          { title: "Visit Us", lines: ["GKVSS Restaurant", "Banjara Hills, Hyderabad", "Telangana, India"] },
          { title: "Get in Touch", lines: ["+91 98765 43210", "info@gkvssrestaurant.com"] },
          { title: "Opening Hours", lines: ["Monday – Sunday", "11:00 AM – 11:30 PM"] },
        ].map((c) => (
          <div
            key={c.title}
            className="rounded-3xl border border-border bg-card p-8 text-center"
          >
            <h3 className="font-display text-2xl">{c.title}</h3>
            <div className="my-4 mx-auto h-px w-10 bg-saffron/60" />
            <div className="space-y-1 text-muted-foreground">
              {c.lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 overflow-hidden rounded-3xl border border-border">
        <iframe
          title="GKVSS Restaurant location"
          src="https://www.google.com/maps?q=Hyderabad,Telangana,India&output=embed"
          className="h-[420px] w-full"
          loading="lazy"
        />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-cream/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-muted-foreground md:flex-row">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-xl text-accent">GKVSS</span>
          <span className="eyebrow">Restaurant</span>
        </div>
        <p>© {new Date().getFullYear()} GKVSS Restaurant. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="#" className="hover:text-saffron">Instagram</a>
          <a href="#" className="hover:text-saffron">Facebook</a>
        </div>
      </div>
    </footer>
  );
}
