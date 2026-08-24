import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proposition 65 Warning",
  description: "California Proposition 65 warning for FrostingLab products.",
};

export default function Prop65Page() {
  return (
    <div className="bg-frost min-h-screen">
      <div className="bg-vanilla py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-display text-4xl font-bold text-cocoa">Proposition 65 Warning</h1>
          <p className="text-stone mt-2">Last updated: January 1, 2025</p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-butter/10 border border-butter/30 rounded-xl p-6 mb-8">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-butter rounded-full flex items-center justify-center">
              <span className="text-cocoa font-bold text-xl">!</span>
            </div>
            <div>
              <h2 className="text-display text-xl font-bold text-cocoa mb-2">WARNING</h2>
              <p className="text-stone text-sm">
                This product can expose you to chemicals including Bisphenol A (BPA), which is known to the State of California to cause birth defects or other reproductive harm. For more information, go to <a href="https://www.P65Warnings.ca.gov" className="text-berry underline" target="_blank" rel="noopener noreferrer">www.P65Warnings.ca.gov</a>.
              </p>
            </div>
          </div>
        </div>

        <h2 className="text-display text-2xl font-bold text-cocoa">What is Proposition 65?</h2>
        <p className="text-stone mt-2">
          Proposition 65 is a California law that requires businesses to provide warnings to California residents about significant exposures to chemicals that cause cancer, birth defects, or other reproductive harm. The list of chemicals is maintained by the State of California and is updated annually.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Chemicals of Concern</h2>
        <p className="text-stone mt-2">
          Some of our baking and cake decorating products may contain or be packaged in materials that include trace amounts of the following Proposition 65-listed chemicals:
        </p>
        <ul className="list-disc pl-6 text-stone mt-2 space-y-1">
          <li>Bisphenol A (BPA) — found in some plastic food containers and packaging</li>
          <li>Phthalates — found in some plastic materials</li>
          <li>Lead — may be present in trace amounts in certain ceramic or metal components</li>
          <li>Cadmium — may be present in trace amounts in certain pigments or coatings</li>
        </ul>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Our Commitment</h2>
        <p className="text-stone mt-2">
          {siteConfig.company.name} is committed to providing safe, high-quality products. We work with our suppliers to minimize the presence of listed chemicals and comply with all applicable safety standards. The Proposition 65 warning is provided out of an abundance of caution.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Additional Information</h2>
        <p className="text-stone mt-2">
          For more information about Proposition 65, please visit the California Office of Environmental Health Hazard Assessment (OEHHA) website at <a href="https://www.P65Warnings.ca.gov" className="text-berry underline" target="_blank" rel="noopener noreferrer">www.P65Warnings.ca.gov</a>.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Contact Us</h2>
        <p className="text-stone mt-2">
          {siteConfig.company.name}<br />
          {siteConfig.company.address}<br />
          Email: {siteConfig.company.email}
        </p>
      </div>
    </div>
  );
}
