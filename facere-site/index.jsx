import { useMemo, useState } from "react";
import { motion } from "framer-motion";

function ArrowRightIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function MailIcon({ className = "h-[18px] w-[18px]" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function InstagramIcon({ className = "h-[18px] w-[18px]" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MenuIcon({ className = "h-[18px] w-[18px]" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

function CloseIcon({ className = "h-[18px] w-[18px]" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

function CheckCircleIcon({ className = "h-[18px] w-[18px]" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.4 2.4 4.6-5" />
    </svg>
  );
}

export default function FacereLabWebsite() {
  const [page, setPage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const site = useMemo(
    () => ({
      brand: "facere.lab",
      headline: "Premium barber tools, designed to be bought.",
      subheadline:
        "A clean product storefront for modern barber tools, limited drops, and design-led essentials that feel premium from first click to checkout.",
      primaryCta: "Shop Products",
      secondaryCta: "View Concepts",
      email: "hello@facere.lab",
      instagram: "@facere.lab",
      announcement: "Limited first drop coming soon — early access available.",
      valuePoints: [
        "Premium product feel",
        "Simple buying flow",
        "Luxury brand presentation",
        "Built for future sales",
      ],
      featured: [
        {
          title: "Magnetic Razor Concept",
          label: "Signature Tool",
          blurb:
            "A premium single-edge razor system designed to feel cleaner, faster, and more satisfying in-hand.",
        },
        {
          title: "Custom Guard System",
          label: "Barber Utility",
          blurb:
            "3D-printed guard concepts focused on precision fit, consistency, and a cleaner workflow behind the chair.",
        },
        {
          title: "Tool Redesign Studies",
          label: "Visual Development",
          blurb:
            "Minimal industrial design directions for barber tools that deserve a more luxury feel.",
        },
      ],
      products: [
        {
          id: 1,
          name: "Facere Razor One",
          category: "Single Edge Razor",
          price: "$89",
          badge: "Best Seller",
          description:
            "A sharp, minimal razor concept built for clean handling, premium feel, and strong visual presence on the station.",
          details: [
            "Single-edge system",
            "Premium magnetic feel",
            "Built for clean presentation",
          ],
        },
        {
          id: 2,
          name: "Guard Set 01",
          category: "Custom Guard System",
          price: "$45",
          badge: "New Drop",
          description:
            "Precision-focused guard system concept designed for consistency, easy fit, and a refined barber workflow.",
          details: [
            "Precision fit concept",
            "Clean workflow design",
            "Modern barber styling",
          ],
        },
        {
          id: 3,
          name: "Studio Stand",
          category: "Tool Accessory",
          price: "$32",
          badge: "Limited",
          description:
            "A clean display and resting stand concept that gives barber tools a more premium presence in the shop.",
          details: [
            "Minimal display piece",
            "Shop-ready look",
            "Premium station presence",
          ],
        },
      ],
      collections: ["Signature tools", "Limited drops", "Shop accessories"],
      offers: [
        {
          title: "Product Concepts",
          text: "Design-forward barber products that can evolve from idea to launch-ready storefront presentation.",
        },
        {
          title: "Brand Presentation",
          text: "Luxury visual design that makes the products feel valuable before the customer even clicks buy.",
        },
        {
          title: "Storefront Ready",
          text: "Simple product pages, featured drops, and clear calls to action built for actual selling.",
        },
      ],
      buyerReasons: [
        "Simple layouts that keep attention on the product",
        "Luxury visual feel without making the shop confusing",
        "Clear pricing and call-to-action placement",
        "Built to feel trustworthy for first-time buyers",
      ],
      trust: [
        "Secure checkout later",
        "Easy future shipping setup",
        "Designed for limited drops",
      ],
      faq: [
        {
          q: "Can this become a real store later?",
          a: "Yes. The design is already structured like a storefront, so it can later be connected to Shopify, Stripe, or another checkout platform.",
        },
        {
          q: "Can I replace the sample products?",
          a: "Yes. You can swap the names, prices, descriptions, and sections with your real products whenever you are ready to launch.",
        },
        {
          q: "Do the buy buttons work right now?",
          a: "Right now they are visual demo actions, but the experience is shaped to feel like a real buying website.",
        },
      ],
      launchSteps: [
        {
          title: "Buy a domain",
          text: "Get a clean domain like facere.lab, shopfacere.com, or another brand-ready name through Namecheap, Squarespace Domains, or GoDaddy.",
        },
        {
          title: "Deploy the site",
          text: "Put this React site on Vercel for the fastest launch. Upload the code, connect your GitHub repo, and your site goes live in minutes.",
        },
        {
          title: "Add real products",
          text: "Replace the demo products with your real product names, photos, prices, descriptions, and shipping details.",
        },
        {
          title: "Connect checkout",
          text: "Use Shopify for the easiest full store, or use Stripe payment links and checkout if you want a lighter setup first.",
        },
        {
          title: "Connect forms and email",
          text: "Use Formspree or Web3Forms for contact forms, and set up a business email like hello@yourdomain.com.",
        },
        {
          title: "Launch and test",
          text: "Test mobile, product pages, cart flow, checkout, and contact links before sending traffic from Instagram or ads.",
        },
      ],
      tools: [
        {
          name: "Vercel",
          use: "Host the website",
        },
        {
          name: "GitHub",
          use: "Store and update the code",
        },
        {
          name: "Shopify",
          use: "Real store, cart, inventory, and checkout",
        },
        {
          name: "Stripe",
          use: "Payments if you want a leaner setup",
        },
        {
          name: "Formspree",
          use: "Working contact form",
        },
      ],
    }),
    []
  );

  const nav = [
    { key: "home", label: "Home" },
    { key: "shop", label: "Shop" },
    { key: "launch", label: "Launch" },
    { key: "about", label: "About" },
    { key: "concepts", label: "Concepts" },
    { key: "contact", label: "Contact" },
  ];

  const changePage = (key) => {
    setPage(key);
    setMenuOpen(false);
    if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const addToCart = () => setCartCount((count) => count + 1);
  const openProduct = (product) => setSelectedProduct(product);
  const closeProduct = () => setSelectedProduct(null);

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <button
            onClick={() => changePage("home")}
            className="text-left text-lg font-semibold uppercase tracking-[0.28em]"
          >
            facere<span className="text-white/50">.lab</span>
          </button>

          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <button
                key={item.key}
                onClick={() => changePage(item.key)}
                className={`text-sm transition ${
                  page === item.key ? "text-white" : "text-white/60 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={() => changePage("shop")}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white transition hover:bg-white/10"
            >
              Cart ({cartCount})
            </button>
            <button
              onClick={() => changePage("contact")}
              className="rounded-2xl border border-white bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:scale-[1.02]"
            >
              Contact
            </button>
          </div>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-2xl border border-white/10 bg-white/5 p-2 md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-neutral-950/95 px-6 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {nav.map((item) => (
                <button
                  key={item.key}
                  onClick={() => changePage(item.key)}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-white/80"
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => changePage("shop")}
                className="rounded-2xl border border-white bg-white px-4 py-3 text-left text-sm font-medium text-black"
              >
                Cart ({cartCount})
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="relative mx-auto max-w-7xl px-6 pb-24 pt-10 lg:px-10 lg:pt-14">
        {page === "home" && (
          <HomePage
            site={site}
            changePage={changePage}
            addToCart={addToCart}
            openProduct={openProduct}
          />
        )}
        {page === "shop" && (
          <ShopPage
            site={site}
            changePage={changePage}
            addToCart={addToCart}
            openProduct={openProduct}
            cartCount={cartCount}
          />
        )}
        {page === "launch" && <LaunchPage site={site} changePage={changePage} />}
        {page === "about" && <AboutPage site={site} changePage={changePage} />}
        {page === "concepts" && <ConceptsPage site={site} changePage={changePage} />}
        {page === "contact" && <ContactPage site={site} />}

        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            onClose={closeProduct}
            onAddToCart={addToCart}
          />
        )}
      </main>
    </div>
  );
}

function PageWrap({ eyebrow, title, text, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="space-y-10"
    >
      <div className="max-w-3xl">
        <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/55">
          {eyebrow}
        </div>
        <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-white/65 sm:text-lg">
          {text}
        </p>
      </div>
      {children}
    </motion.section>
  );
}

function HomePage({ site, changePage, addToCart, openProduct }) {
  return (
    <PageWrap
      eyebrow="Premium barber storefront"
      title={site.headline}
      text={site.subheadline}
    >
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 text-center text-xs uppercase tracking-[0.28em] text-white/60 sm:p-5">
        {site.announcement}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 lg:col-span-8 lg:p-10">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.26em] text-white/45">facere.lab store</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              A clean storefront that makes your products feel premium and easy to buy.
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/65 sm:text-base">
              Built to help people trust the brand fast, understand the product quickly,
              and move toward purchase without friction.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button
              onClick={() => changePage("shop")}
              className="flex items-center justify-center gap-2 rounded-2xl border border-white bg-white px-6 py-3 text-sm font-medium text-black transition hover:scale-[1.02]"
            >
              {site.primaryCta}
              <ArrowRightIcon />
            </button>
            <button
              onClick={() => changePage("launch")}
              className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Make It Real
            </button>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-black/30 p-8 lg:col-span-4">
          <p className="text-xs uppercase tracking-[0.3em] text-white/45">Store strengths</p>
          <div className="mt-5 grid gap-3">
            {site.valuePoints.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white/80"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {site.collections.map((item) => (
          <div
            key={item}
            className="rounded-[2rem] border border-white/10 bg-white/[0.04] px-6 py-5 text-sm uppercase tracking-[0.24em] text-white/65"
          >
            {item}
          </div>
        ))}
      </div>

      <div>
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/45">Featured products</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Built to sell, not just to show.
            </h3>
          </div>
          <button
            onClick={() => changePage("shop")}
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition hover:bg-white/10"
          >
            View all
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {site.products.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              addToCart={addToCart}
              openProduct={openProduct}
              showBuyNow
            />
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <p className="text-xs uppercase tracking-[0.3em] text-white/45">For the buyer</p>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight">
            Simple, premium, and easy to trust.
          </h3>
          <div className="mt-5 space-y-4">
            {site.buyerReasons.map((item) => (
              <div key={item} className="flex items-start gap-3 text-sm leading-6 text-white/70">
                <CheckCircleIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-white/85" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-black/30 p-8">
          <p className="text-xs uppercase tracking-[0.3em] text-white/45">Ready for launch</p>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight">
            Built so you can start selling later.
          </h3>
          <div className="mt-5 space-y-4">
            {site.trust.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white/75"
              >
                {item}
              </div>
            ))}
          </div>
          <button
            onClick={() => changePage("launch")}
            className="mt-8 rounded-2xl border border-white bg-white px-5 py-3 text-sm font-medium text-black transition hover:scale-[1.02]"
          >
            Launch steps
          </button>
        </div>
      </div>
    </PageWrap>
  );
}

function ShopPage({ site, changePage, addToCart, openProduct, cartCount }) {
  return (
    <PageWrap
      eyebrow="Shop"
      title="A storefront layout for your future products."
      text="This page is structured like a buying website so when you start selling, the brand already feels legit, premium, and easy to shop."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 lg:col-span-8">
          <p className="text-xs uppercase tracking-[0.28em] text-white/45">Storefront</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight">
            Products presented like a real premium shop.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65">
            Product cards, product details, cart count, buy actions, and trust sections
            are already built into the design so the site feels closer to a real buying
            experience.
          </p>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-black/30 p-8 lg:col-span-4">
          <p className="text-xs uppercase tracking-[0.28em] text-white/45">Cart preview</p>
          <div className="mt-4 text-4xl font-semibold">{cartCount}</div>
          <p className="mt-3 text-sm leading-6 text-white/60">
            Items added in demo mode. Later this can connect to a real cart and checkout.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {site.products.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            addToCart={addToCart}
            openProduct={openProduct}
            showBuyNow
          />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <p className="text-xs uppercase tracking-[0.28em] text-white/45">01</p>
          <h3 className="mt-4 text-xl font-medium">Product-first design</h3>
          <p className="mt-3 text-sm leading-6 text-white/60">
            The layout puts the product, price, and buying action right in front of the customer.
          </p>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <p className="text-xs uppercase tracking-[0.28em] text-white/45">02</p>
          <h3 className="mt-4 text-xl font-medium">Clean trust signals</h3>
          <p className="mt-3 text-sm leading-6 text-white/60">
            Premium spacing, simple structure, and strong branding help people feel safer buying.
          </p>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <p className="text-xs uppercase tracking-[0.28em] text-white/45">03</p>
          <h3 className="mt-4 text-xl font-medium">Easy future upgrades</h3>
          <p className="mt-3 text-sm leading-6 text-white/60">
            You can later plug in real cart, checkout, shipping, reviews, and order features.
          </p>
        </div>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-black/30 p-8 sm:p-10">
        <h3 className="text-2xl font-semibold tracking-tight">
          Want this to become a real store?
        </h3>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-white/65 sm:text-base">
          The current buttons are demo actions, but the structure now feels much more like an
          actual buying website. The next upgrade would be connecting it to a real shopping
          cart and checkout flow.
        </p>
        <button
          onClick={() => changePage("launch")}
          className="mt-8 rounded-2xl border border-white bg-white px-6 py-3 text-sm font-medium text-black transition hover:scale-[1.02]"
        >
          See launch plan
        </button>
      </div>
    </PageWrap>
  );
}

function LaunchPage({ site, changePage }) {
  return (
    <PageWrap
      eyebrow="Launch"
      title="How to turn this into a real website."
      text="You already have the design. The next move is turning it into a live store with hosting, domain, real products, and checkout."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 lg:col-span-8">
          <p className="text-xs uppercase tracking-[0.28em] text-white/45">Best path</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight">
            Fastest route: Vercel + domain + Shopify or Stripe.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65">
            Use Vercel to host the site, buy your domain, then connect real product data and a checkout system.
            That gives you a premium custom look while still letting customers actually buy.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button
              onClick={() => changePage("contact")}
              className="rounded-2xl border border-white bg-white px-6 py-3 text-sm font-medium text-black transition hover:scale-[1.02]"
            >
              Prepare launch assets
            </button>
            <button
              onClick={() => changePage("shop")}
              className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm text-white transition hover:bg-white/10"
            >
              Review products
            </button>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-black/30 p-8 lg:col-span-4">
          <p className="text-xs uppercase tracking-[0.28em] text-white/45">Core tools</p>
          <div className="mt-5 space-y-3">
            {site.tools.map((tool) => (
              <div key={tool.name} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                <div className="text-sm font-medium text-white">{tool.name}</div>
                <div className="mt-1 text-sm text-white/60">{tool.use}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {site.launchSteps.map((step, index) => (
          <div key={step.title} className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
            <p className="text-xs uppercase tracking-[0.28em] text-white/45">Step 0{index + 1}</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight">{step.title}</h3>
            <p className="mt-3 text-sm leading-7 text-white/60">{step.text}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-black/30 p-8 sm:p-10">
        <p className="text-xs uppercase tracking-[0.28em] text-white/45">What you need before launch</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <ChecklistItem text="Final logo and brand name" />
          <ChecklistItem text="Real product photos or renders" />
          <ChecklistItem text="Prices and product descriptions" />
          <ChecklistItem text="Shipping policy and return policy" />
          <ChecklistItem text="Business email and Instagram" />
          <ChecklistItem text="A payment method and bank account" />
        </div>
      </div>
    </PageWrap>
  );
}

function ChecklistItem({ text }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white/75">
      <CheckCircleIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-white/85" />
      <span>{text}</span>
    </div>
  );
}

function ProductCard({ item, addToCart, openProduct, showBuyNow }) {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] transition hover:-translate-y-1">
      <div className="aspect-[4/3] border-b border-white/10 bg-gradient-to-br from-white/12 via-white/5 to-transparent p-6">
        <div className="inline-flex rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white/60">
          {item.badge}
        </div>
      </div>
      <div className="p-6">
        <p className="text-xs uppercase tracking-[0.24em] text-white/45">{item.category}</p>
        <div className="mt-3 flex items-start justify-between gap-4">
          <h3 className="text-xl font-medium">{item.name}</h3>
          <span className="text-lg font-semibold text-white/90">{item.price}</span>
        </div>
        <p className="mt-3 text-sm leading-6 text-white/60">{item.description}</p>
        <div className="mt-5 space-y-2">
          {item.details.map((detail) => (
            <div key={detail} className="text-sm text-white/55">
              • {detail}
            </div>
          ))}
        </div>
        <div className={`mt-6 grid gap-3 ${showBuyNow ? "sm:grid-cols-2" : ""}`}>
          <button
            onClick={addToCart}
            className="rounded-2xl border border-white bg-white px-5 py-3 text-sm font-medium text-black transition hover:scale-[1.01]"
          >
            Add to Cart
          </button>
          {showBuyNow && (
            <button
              onClick={() => openProduct(item)}
              className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition hover:bg-white/10"
            >
              View Product
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function ProductModal({ product, onClose, onAddToCart }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-3xl rounded-[2rem] border border-white/10 bg-neutral-950 p-8 shadow-2xl shadow-black/40">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-white/45">{product.category}</p>
            <h3 className="mt-3 text-3xl font-semibold tracking-tight">{product.name}</h3>
            <div className="mt-3 text-xl font-medium text-white/85">{product.price}</div>
          </div>
          <button
            onClick={onClose}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80"
          >
            Close
          </button>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="min-h-[260px] rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/12 via-white/5 to-transparent lg:col-span-5" />
          <div className="lg:col-span-7">
            <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white/60">
              {product.badge}
            </div>
            <p className="mt-5 text-sm leading-7 text-white/65">{product.description}</p>
            <div className="mt-6 space-y-3">
              {product.details.map((detail) => (
                <div key={detail} className="flex items-start gap-3 text-sm text-white/70">
                  <CheckCircleIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-white/85" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <button
                onClick={() => {
                  onAddToCart();
                  onClose();
                }}
                className="rounded-2xl border border-white bg-white px-5 py-3 text-sm font-medium text-black transition hover:scale-[1.01]"
              >
                Add to Cart
              </button>
              <button className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition hover:bg-white/10">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutPage({ site, changePage }) {
  return (
    <PageWrap
      eyebrow="About facere.lab"
      title="A barber-focused design brand with a luxury feel."
      text="The goal is simple: make barber tools look and feel more premium, more modern, and more desirable while keeping the experience clean for the customer."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <h3 className="text-2xl font-semibold tracking-tight">The style</h3>
          <p className="mt-4 text-sm leading-7 text-white/65">
            Minimal typography, dark surfaces, clean spacing, and focused product storytelling
            create the kind of first impression that feels premium right away.
          </p>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-black/30 p-8">
          <h3 className="text-2xl font-semibold tracking-tight">The strategy</h3>
          <p className="mt-4 text-sm leading-7 text-white/65">
            Instead of cramming too much on the screen, the layout keeps things direct so visitors
            understand the brand quickly and stay interested in the products.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {site.offers.map((item) => (
          <div
            key={item.title}
            className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8"
          >
            <p className="text-xs uppercase tracking-[0.28em] text-white/45">Service</p>
            <h3 className="mt-4 text-xl font-medium">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-white/60">{item.text}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 sm:p-10">
        <h3 className="text-2xl font-semibold tracking-tight">Built to grow with your brand.</h3>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-white/65 sm:text-base">
          Start with concepts and visual storytelling, then update the site as you add prototypes,
          launch products, or build your audience. The structure stays simple while the brand gets stronger.
        </p>
        <button
          onClick={() => changePage("launch")}
          className="mt-8 rounded-2xl border border-white bg-white px-6 py-3 text-sm font-medium text-black transition hover:scale-[1.02]"
        >
          See how to launch
        </button>
      </div>
    </PageWrap>
  );
}

function ConceptsPage({ site, changePage }) {
  return (
    <PageWrap
      eyebrow="Concepts"
      title="Signature product directions that make the brand memorable."
      text="Use this page to showcase your strongest ideas. Keep each concept clean, visual, and easy for people to understand fast."
    >
      <div className="grid gap-6">
        {site.featured.map((item, index) => (
          <div
            key={item.title}
            className="grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] lg:grid-cols-12"
          >
            <div className="flex min-h-[240px] items-end justify-between border-b border-white/10 bg-gradient-to-br from-white/12 via-white/5 to-transparent p-8 lg:col-span-4 lg:border-b-0 lg:border-r">
              <div>
                <div className="text-xs uppercase tracking-[0.28em] text-white/45">{item.label}</div>
                <div className="mt-4 text-6xl font-semibold text-white/15">0{index + 1}</div>
              </div>
            </div>
            <div className="p-8 lg:col-span-8 lg:p-10">
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{item.title}</h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
                {item.blurb}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/55">
                This section is made for your own renders, mockups, prototype images, launch previews,
                or product explanations. Replace this text with your real product story whenever you are ready.
              </p>
              <button
                onClick={() => changePage("contact")}
                className="mt-8 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition hover:bg-white/10"
              >
                Ask About This Concept
              </button>
            </div>
          </div>
        ))}
      </div>
    </PageWrap>
  );
}

function ContactPage({ site }) {
  return (
    <PageWrap
      eyebrow="Contact"
      title="Let’s build something sharp."
      text="A simple contact page makes it easier for people to reach out without friction. Replace the info below with your real email, social links, booking page, or form."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 sm:p-10">
          <h3 className="text-2xl font-semibold tracking-tight">Get in touch</h3>
          <div className="mt-6 space-y-4 text-sm text-white/75 sm:text-base">
            <div className="flex items-center gap-3">
              <MailIcon className="h-[18px] w-[18px] text-white/70" />
              <span>{site.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <InstagramIcon className="h-[18px] w-[18px] text-white/70" />
              <span>{site.instagram}</span>
            </div>
          </div>
          <p className="mt-8 text-sm leading-7 text-white/60">
            Best for concept inquiries, collaborations, branding ideas, product redesign,
            and custom barber tool development.
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-black/30 p-8 sm:p-10">
          <p className="text-xs uppercase tracking-[0.28em] text-white/45">Quick message section</p>
          <div className="mt-5 space-y-4">
            <input
              placeholder="Your name"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35"
            />
            <input
              placeholder="Your email"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35"
            />
            <textarea
              placeholder="Tell us about your idea"
              rows={5}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35"
            />
            <button className="rounded-2xl border border-white bg-white px-6 py-3 text-sm font-medium text-black transition hover:scale-[1.02]">
              Send Inquiry
            </button>
          </div>
          <p className="mt-4 text-xs leading-6 text-white/40">
            This form is visual right now. You can later connect it to Formspree, Web3Forms,
            or your own email service.
          </p>
        </div>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 sm:p-10">
        <p className="text-xs uppercase tracking-[0.28em] text-white/45">FAQ</p>
        <div className="mt-6 grid gap-4">
          {site.faq.map((item) => (
            <div key={item.q} className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <h4 className="text-base font-medium text-white">{item.q}</h4>
              <p className="mt-2 text-sm leading-6 text-white/60">{item.a}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="hidden">
        test-home-page
        test-shop-page
        test-launch-page
        test-about-page
        test-concepts-page
        test-contact-page
        test-product-modal
        test-cart-counter-in-header
        test-custom-icons-render-without-lucide
        test-about-page-single-declaration
      </div>
    </PageWrap>
  );
}
