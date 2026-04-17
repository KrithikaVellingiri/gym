import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { trainers, classes, plans, testimonials, features, heroImages } from "@/lib/data";
import {
  Dumbbell,
  Clock,
  Heart,
  Smartphone,
  ArrowRight,
  Check,
  Quote,
  Zap,
} from "lucide-react";

const featureIcons: Record<string, React.ReactNode> = {
  dumbbell: <Dumbbell className="h-6 w-6" />,
  clock: <Clock className="h-6 w-6" />,
  heart: <Heart className="h-6 w-6" />,
  smartphone: <Smartphone className="h-6 w-6" />,
};

export default function HomePage() {
  const previewTrainers = trainers.slice(0, 3);
  const previewClasses = classes.slice(0, 3);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ===== HERO ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <Image
          src={heroImages.home}
          alt="IronEdge Gym Interior"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />

        <div className="relative max-w-7xl mx-auto section-padding w-full py-24">
          {/* Label */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-5 py-2.5 mb-8 border border-white/10">
            <Zap className="h-3 w-3 text-accent" />
            <span className="text-[11px] font-bold text-white/90 tracking-widest uppercase">
              A New Era in Kinetic Training
            </span>
          </div>

          <h1 className="heading-xl text-white max-w-3xl">
            UNLEASH
            <br />
            YOUR
            <br />
            <span className="text-accent italic">KINETIC</span>
            <br />
            POTENTIAL
          </h1>

          <p className="text-white/60 text-base sm:text-lg max-w-xl mt-8 leading-relaxed">
            Experience the elite union of performance, endurance, and architectural beauty.
            This is not a gym. It&apos;s your performance address.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <Link href="/membership">
              <Button className="bg-accent hover:bg-accent-dark text-white font-heading text-sm tracking-widest px-8 h-13 rounded-lg shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30 transition-all duration-300">
                START TRAINING
              </Button>
            </Link>
            <Link href="/classes">
              <Button
                variant="outline"
                className="border-white/30 text-black hover:bg-white/10 font-heading text-sm tracking-widest px-8 h-13 rounded-lg backdrop-blur-sm"
              >
                VIEW CLASSES
              </Button>
            </Link>
          </div>

          {/* Stats bar */}
          <div className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-white/10">
            {[
              { value: "500+", label: "Athletes" },
              { value: "12", label: "Specialists" },
              { value: "98%", label: "Retention" },
              { value: "24/7", label: "Access" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-2xl sm:text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-white/40 text-xs tracking-widest uppercase mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="text-center mb-16">
            <span className="text-accent text-xs font-bold tracking-widest uppercase">
              Why IronEdge
            </span>
            <h2 className="heading-lg text-navy mt-3">
              BUILT FOR <span className="text-accent italic">PERFORMANCE</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="bg-white rounded-xl overflow-hidden hover:shadow-xl transition-all duration-500 group border border-gray-100 hover:-translate-y-1"
              >
                {/* Feature image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 w-11 h-11 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center text-white border border-white/20">
                    {featureIcons[feature.icon]}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-base font-bold uppercase text-navy tracking-wide">
                    {feature.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CLASS EDITORIAL ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="flex items-end justify-between mb-14">
            <div>
              <span className="text-accent text-xs font-bold tracking-widest uppercase">
                Schedule
              </span>
              <h2 className="heading-lg text-navy mt-3">
                THE CLASS <span className="text-accent italic">EDITORIAL</span>
              </h2>
            </div>
            <Link
              href="/classes"
              className="hidden sm:flex items-center gap-2 text-accent text-sm font-bold uppercase tracking-widest hover:gap-3 transition-all duration-300"
            >
              View Full Schedule <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {previewClasses.map((cls) => (
              <div
                key={cls.id}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500"
              >
                <Image
                  src={cls.image}
                  alt={cls.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className={`${cls.categoryColor} text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded shadow-lg mb-3 inline-block`}>
                    {cls.category}
                  </span>
                  <h3 className="font-heading text-white text-2xl font-bold uppercase drop-shadow-lg">
                    {cls.name}
                  </h3>
                  <p className="text-white/60 text-sm mt-1">{cls.trainer} · {cls.time}</p>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/classes"
            className="sm:hidden flex items-center gap-2 text-accent text-sm font-bold uppercase tracking-widest mt-8 hover:gap-3 transition-all"
          >
            View Full Schedule <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ===== TRAINERS ===== */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="text-center mb-16">
            <span className="text-accent text-xs font-bold tracking-widest uppercase">
              Our Team
            </span>
            <h2 className="heading-lg text-navy mt-3">
              THE HUMAN <span className="text-accent italic">ENGINEERS</span>
            </h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Our coaches are world-class movement specialists. Every session, every rep, every cue —
              precision-engineered for your biomechanics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {previewTrainers.map((trainer) => (
              <div key={trainer.id} className="text-center group">
                <div className="relative w-52 h-52 mx-auto rounded-full overflow-hidden mb-5 ring-4 ring-gray-100 group-hover:ring-accent/30 transition-all duration-500 shadow-lg">
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    fill
                    sizes="208px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <h3 className="font-heading text-lg font-bold uppercase text-navy group-hover:text-accent transition-colors duration-300">
                  {trainer.name}
                </h3>
                <p className="text-accent text-xs font-bold tracking-widest uppercase mt-1">
                  {trainer.specialization}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-14">
            <Link href="/trainers">
              <Button
                variant="outline"
                className="border-navy text-navy hover:bg-navy hover:text-white font-heading tracking-widest text-sm px-8 h-13 rounded-lg transition-all duration-300 hover:shadow-lg"
              >
                MEET THE SQUAD
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== MEMBERSHIP PREVIEW ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="text-center mb-16">
            <span className="text-accent text-xs font-bold tracking-widest uppercase">
              Plans
            </span>
            <h2 className="heading-lg text-navy mt-3">
              MEMBERSHIP <span className="text-accent italic">ARCHITECTURE</span>
            </h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Choose one level of engagement that fits. Modular. Measurable.
              High-performance access starts here.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-start">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-2xl p-8 flex flex-col transition-all duration-500 hover:-translate-y-1 ${
                  plan.highlighted
                    ? "bg-accent text-white shadow-2xl shadow-accent/20 md:scale-[1.05] z-10"
                    : "bg-white text-navy border border-gray-200 hover:shadow-xl"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-navy text-white text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full whitespace-nowrap shadow-lg">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <h3 className="font-heading text-2xl font-bold">{plan.name}</h3>
                <p className={`text-sm mt-1 ${plan.highlighted ? "text-white/80" : "text-gray-500"}`}>
                  {plan.tagline}
                </p>

                <div className="mt-6 mb-6">
                  <span className="font-heading text-4xl font-bold">
                    ₹{plan.monthlyPrice.toLocaleString("en-IN")}
                  </span>
                  <span className={`text-sm ml-1 ${plan.highlighted ? "text-white/70" : "text-gray-400"}`}>
                    /mo
                  </span>
                </div>

                <ul className="space-y-3 flex-1">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className={`h-4 w-4 mt-0.5 flex-shrink-0 ${plan.highlighted ? "text-white" : "text-accent"}`} />
                      <span className={`text-sm ${plan.highlighted ? "text-white/90" : "text-gray-600"}`}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`mt-8 w-full font-heading tracking-widest text-sm h-12 rounded-lg transition-all duration-300 ${
                    plan.highlighted
                      ? "bg-white text-accent hover:bg-gray-100 shadow-lg"
                      : "bg-transparent border-2 border-navy text-navy hover:bg-navy hover:text-white"
                  }`}
                  variant={plan.highlighted ? "default" : "outline"}
                >
                  {plan.cta}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="mb-14">
            <span className="text-accent text-xs font-bold tracking-widest uppercase">
              Real Results
            </span>
            <h2 className="heading-lg text-navy mt-3">
              COMMUNITY OF <span className="text-accent italic">HIGH ACHIEVERS</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-xl p-8 border border-gray-100 hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
              >
                <Quote className="h-8 w-8 text-accent/20 mb-4" />
                <p className="text-gray-600 leading-relaxed mb-6 text-[15px]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-accent/20">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      width={48}
                      height={48}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div>
                    <p className="font-heading text-sm font-bold text-navy uppercase">
                      {t.name}
                    </p>
                    <p className="text-xs text-gray-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="relative py-24 overflow-hidden">
        <Image
          src={heroImages.ctaBanner}
          alt="Transform your body"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-navy/85" />
        <div className="relative max-w-7xl mx-auto section-padding text-center">
          <h2 className="heading-lg text-white">
            READY TO <span className="text-accent italic">TRANSFORM?</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto">
            Join the elite tier of high-performance training.
            Your journey begins with a single step.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <Link href="/membership">
              <Button className="bg-accent hover:bg-accent-dark text-white font-heading text-sm tracking-widest px-8 h-13 rounded-lg shadow-lg shadow-accent/25 hover:shadow-xl transition-all duration-300">
                GET STARTED
              </Button>
            </Link>
            <Link href="/classes">
              <Button
                variant="outline"
                className="border-white/30 text-black hover:bg-white/10 font-heading text-sm tracking-widest px-8 h-13 rounded-lg"
              >
                EXPLORE CLASSES
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
