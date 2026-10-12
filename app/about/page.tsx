import { siteConfig } from "@/config/site";
import FadeIn from "@/components/animations/FadeIn";
import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Heart, Award, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about FrostingLab's mission to provide premium baking and cake decorating tools.",
};

export default function AboutPage() {
  return (
    <div className="bg-frost min-h-screen">
      <div className="bg-vanilla py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <span className="inline-flex items-center gap-2 bg-berry/10 text-berry px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" /> Our Story
            </span>
            <h1 className="text-display text-5xl lg:text-6xl font-bold text-cocoa mb-6">
              Baking is our <span className="text-berry">passion</span>
            </h1>
            <p className="text-lg text-stone max-w-2xl mx-auto">
              FrostingLab was born from a simple belief: every baker deserves professional-quality tools
              that make creating beautiful cakes and pastries a joy, not a struggle.
            </p>
          </FadeIn>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20">
        <FadeIn>
          <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/home/frostinglab-about-studio.png" alt="FrostingLab workshop" className="w-full h-full object-cover" />
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <FadeIn>
            <h2 className="text-display text-3xl font-bold text-cocoa mb-4">Our Mission</h2>
            <p className="text-stone leading-relaxed">
              We carefully curate every product in our catalog to ensure it meets our standards
              for quality, durability, and performance. From your first piping bag to professional-grade
              turntables, we are here to support your baking journey every step of the way.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <h2 className="text-display text-3xl font-bold text-cocoa mb-4">Our Promise</h2>
            <p className="text-stone leading-relaxed">
              Every product we sell is backed by our commitment to customer satisfaction.
              With a 7-day return policy, comprehensive warranty coverage, and dedicated support,
              you can shop with confidence.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {[
            { icon: Heart, title: "Passion-Driven", desc: "Founded by bakers, for bakers" },
            { icon: Award, title: "Quality First", desc: "Every product is carefully selected" },
            { icon: Users, title: "Community Focused", desc: "Supporting bakers at every level" },
            { icon: Sparkles, title: "Always Innovating", desc: "Constantly expanding our catalog" },
          ].map((item, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-berry/10 rounded-full mb-3">
                  <item.icon className="h-6 w-6 text-berry" />
                </div>
                <h3 className="font-bold text-cocoa mb-1">{item.title}</h3>
                <p className="text-sm text-stone">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <section className="bg-vanilla rounded-2xl p-6 sm:p-8 mb-16">
            <h2 className="text-display text-3xl font-bold text-cocoa mb-3">Company Information</h2>
            <p className="text-stone mb-6">{siteConfig.name} is operated by {siteConfig.company.name}.</p>
            <dl className="grid sm:grid-cols-2 gap-6 text-sm">
              {[
                ["Legal company name", siteConfig.company.name],
                ["Company contact", siteConfig.company.contactPerson],
                ["Designation", siteConfig.company.designation],
                ["Entity type", siteConfig.company.entityType],
                ["Utah registration number", siteConfig.company.registrationNumber],
                ["Federal EIN", siteConfig.company.ein],
                ["Registered date", siteConfig.company.registeredDate],
                ["Principal office address", siteConfig.company.address],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="font-semibold text-cocoa mb-1">{label}</dt>
                  <dd className="text-stone break-words">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </FadeIn>

        <FadeIn>
          <div className="bg-cocoa rounded-2xl p-8 text-center text-frost">
            <h2 className="text-display text-3xl font-bold mb-4">Ready to Start Baking?</h2>
            <p className="text-frost/70 mb-6">Explore our full collection of premium baking tools.</p>
            <Link href="/shop" className="btn-primary">Shop Now</Link>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
