export const metadata = {
  title: "GDPR | Grafit Local Recreation",
  description: "GDPR compliance overview for local demonstration environment.",
};

export default function GdprPage() {
  return (
    <div className="bg-[#171719] pt-36 pb-24 text-[#fafafa]">
      <div className="grafit-shell max-w-4xl">
        <p className="font-mono text-xs uppercase tracking-widest text-[#818cf8]">LEGAL</p>
        <h1 className="mt-4 text-4xl font-normal tracking-tight sm:text-6xl">GDPR</h1>
        <div className="mt-10 space-y-6 border-t border-white/10 pt-10 text-sm leading-relaxed text-zinc-300">
          <p>
            In accordance with Regulation (EU) 2016/679 (GDPR), this page documents data subject rights (access, rectification, erasure, restriction, portability, and objection).
          </p>
          <p>
            In this local frontend recreation, all interactive forms and cookie settings run purely in local client memory/storage and never transmit personal information over the internet.
          </p>
          <div className="border border-white/10 bg-[#1d1d21] p-6">
            <h2 className="text-base font-medium text-white">Local Environment Guarantee</h2>
            <p className="mt-2 text-xs text-zinc-400">
              Bound strictly to localhost with zero external analytics, ad pixels, or third-party form webhooks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
