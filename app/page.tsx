import { BenefitCard } from "@/components/BenefitCard";
import { ButtonLink } from "@/components/ButtonLink";
import { FadeInSection } from "@/components/FadeInSection";

const benefits = [
  {
    title: "Calm Atmosphere",
    description:
      "Set a grounded tone with a warm natural aroma that helps the room feel quieter and more centered.",
    icon: "calm" as const
  },
  {
    title: "Meditation Support",
    description:
      "Create a gentle sensory anchor for breathwork, stillness, and mindful pauses throughout the day.",
    icon: "meditation" as const
  },
  {
    title: "Natural Aroma",
    description:
      "Fine agarwood powder offers a refined aromatic profile for people who prefer natural home rituals.",
    icon: "aroma" as const
  },
  {
    title: "Daily Ritual",
    description:
      "Bring intention to mornings, evenings, prayer moments, or a peaceful transition after work.",
    icon: "ritual" as const
  }
];

const productDetails = [
  ["Product Name", "Agarwood Powder 300g"],
  ["Use Case", "Meditation, Prayer, Relaxation, Home Aroma"],
  ["Texture", "Fine Natural Powder"],
  ["Mood", "Warm, Calm, Spiritual"]
];

const steps = [
  {
    title: "Prepare your space",
    text: "Clear a small area, soften the lighting, and allow the room to settle before beginning."
  },
  {
    title: "Release the natural aroma",
    text: "Use the powder with your preferred safe ritual method to invite agarwood's warm character."
  },
  {
    title: "Enjoy a calmer atmosphere",
    text: "Let the aroma become a quiet backdrop for prayer, meditation, rest, or mindful living."
  }
];

export default function Home() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-agar-cream/10 bg-agar-night/45 backdrop-blur-md">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8"
        >
          <a
            href="#home"
            className="font-display text-xl tracking-wide text-agar-cream"
          >
            Agarwood Wellness
          </a>
          <div className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.18em] text-agar-mist md:flex">
            <a className="transition hover:text-agar-gold" href="#product">
              Product
            </a>
            <a className="transition hover:text-agar-gold" href="#benefits">
              Benefits
            </a>
            <a className="transition hover:text-agar-gold" href="#contact">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section
          id="home"
          className="relative flex min-h-screen items-center overflow-hidden"
          aria-label="Agarwood Wellness hero"
        >
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source
              src="/videos/agarwood-wellness-hero.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-agar-night via-agar-night/78 to-agar-night/22" />
          <div className="absolute inset-0 bg-gradient-to-t from-agar-night via-transparent to-agar-night/45" />

          <div className="relative z-10 mx-auto flex w-full max-w-7xl px-5 pb-20 pt-32 sm:px-8 lg:pb-24">
            <div className="max-w-3xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.32em] text-agar-gold">
                Agarwood Powder 300g
              </p>
              <h1 className="font-display text-5xl leading-[1.02] text-agar-cream sm:text-6xl lg:text-7xl">
                Premium Agarwood Powder for Calm Living
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-agar-cream/82 sm:text-xl">
                Natural aroma for meditation, relaxation, prayer, and peaceful
                daily rituals.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <ButtonLink href="#cta">Shop Now</ButtonLink>
                <ButtonLink href="#product" variant="secondary">
                  Learn More
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>

        <FadeInSection
          id="product"
          className="warm-grain bg-agar-cream py-24 text-agar-night sm:py-32"
        >
          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-agar-ember">
                Product Introduction
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-agar-night sm:text-5xl">
                A Natural Ritual for Peaceful Living
              </h2>
            </div>
            <p className="max-w-3xl text-lg leading-9 text-agar-walnut/82">
              Agarwood Powder 300g is crafted for those who value calmness,
              mindfulness, and natural aroma in their daily space. Suitable for
              meditation, prayer, relaxation, and home wellness rituals.
            </p>
          </div>
        </FadeInSection>

        <FadeInSection
          id="benefits"
          className="bg-agar-night py-24 sm:py-32"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-agar-gold">
                Benefits
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-agar-cream sm:text-5xl">
                Designed for quiet, intentional moments.
              </h2>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <BenefitCard key={benefit.title} {...benefit} />
              ))}
            </div>
          </div>
        </FadeInSection>

        <FadeInSection className="bg-agar-bark py-24 sm:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-agar-gold">
                Product Highlight
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-agar-cream sm:text-5xl">
                Fine natural powder with a warm spiritual mood.
              </h2>
            </div>
            <dl className="divide-y divide-agar-gold/14 border-y border-agar-gold/18">
              {productDetails.map(([label, value]) => (
                <div
                  className="grid gap-3 py-6 sm:grid-cols-[12rem_1fr] sm:gap-8"
                  key={label}
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-agar-mist">
                    {label}
                  </dt>
                  <dd className="font-display text-2xl text-agar-cream">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </FadeInSection>

        <FadeInSection className="bg-agar-cream py-24 text-agar-night sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-agar-ember">
                Experience
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                From simple preparation to a more peaceful room.
              </h2>
            </div>
            <div className="mt-14 grid gap-8 lg:grid-cols-3">
              {steps.map((step, index) => (
                <article
                  className="border-l border-agar-ember/35 pl-6"
                  key={step.title}
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.24em] text-agar-ember">
                    Step {index + 1}
                  </span>
                  <h3 className="mt-4 font-display text-3xl text-agar-night">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-base leading-8 text-agar-walnut/78">
                    {step.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </FadeInSection>

        <FadeInSection className="relative overflow-hidden bg-agar-walnut py-24 sm:py-32">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgba(233,196,111,0.2),transparent_30rem)]" />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-agar-gold">
                Lifestyle
              </p>
              <h2 className="mt-4 font-display text-5xl leading-tight text-agar-cream sm:text-6xl">
                Bring calm into your everyday space.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-agar-cream/78">
                Let natural warmth shape the atmosphere around rest, reflection,
                prayer, and the quiet rituals that make a home feel restored.
              </p>
            </div>
          </div>
        </FadeInSection>

        <FadeInSection
          id="cta"
          className="bg-agar-night px-5 py-24 text-center sm:px-8 sm:py-32"
        >
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-agar-gold">
              Agarwood Wellness
            </p>
            <h2 className="mt-4 font-display text-5xl leading-tight text-agar-cream sm:text-6xl">
              Start Your Calm Ritual Today
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-agar-mist">
              Experience the natural warmth of agarwood in your daily wellness
              routine.
            </p>
            <div className="mt-10">
              <ButtonLink href="#contact">Shop Now</ButtonLink>
            </div>
          </div>
        </FadeInSection>
      </main>

      <footer
        id="contact"
        className="border-t border-agar-gold/14 bg-agar-night px-5 py-10 sm:px-8"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm text-agar-mist md:flex-row md:items-center md:justify-between">
          <p className="font-display text-2xl text-agar-cream">
            Agarwood Wellness
          </p>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-5 text-xs font-semibold uppercase tracking-[0.18em]"
          >
            <a className="transition hover:text-agar-gold" href="#home">
              Home
            </a>
            <a className="transition hover:text-agar-gold" href="#product">
              Product
            </a>
            <a className="transition hover:text-agar-gold" href="#benefits">
              Benefits
            </a>
            <a className="transition hover:text-agar-gold" href="#contact">
              Contact
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
