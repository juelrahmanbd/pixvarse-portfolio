export const metadata = {
  title: "Privacy Policy | Grafit Local Recreation",
  description: "Privacy policy and local data handling disclosure for the Grafit local recreation.",
};

const SECTIONS = [
  {
    id: "s1",
    title: "§1 Definitions",
    body: "This local frontend recreation operates exclusively on localhost for design, engineering, and visual fidelity research. Any references to Administrator or Service apply strictly as placeholder demonstration structures.",
  },
  {
    id: "s2",
    title: "§2 Data Protection Inspector",
    body: "No personal data is collected, stored on remote servers, or transmitted externally by this local application.",
  },
  {
    id: "s3",
    title: "§3 Types of Cookies",
    body: "Only local browser storage (localStorage) is used to persist your demonstrated Cookie Settings preference (Essential, Analytics Simulation, Marketing Simulation).",
  },
  {
    id: "s4",
    title: "§4 Data storage security",
    body: "All forms on Contact, Careers, and Newsletter pages validate locally in browser state and display simulated confirmation feedback without network submission.",
  },
  {
    id: "s5",
    title: "§5 Purposes for which Cookie files are used",
    body: "Local preference flags demonstrate consent banner and Cookie Settings modal behavior.",
  },
  {
    id: "s6",
    title: "§6 Purposes of personal data processing",
    body: "No live CRM, HubSpot, or third-party tracking endpoints are connected in this local development build.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#171719] pt-36 pb-24 text-[#fafafa]">
      <div className="grafit-shell max-w-4xl">
        <p className="font-mono text-xs uppercase tracking-widest text-[#818cf8]">LEGAL</p>
        <h1 className="mt-4 text-4xl font-normal tracking-tight sm:text-6xl">Privacy Policy</h1>
        <p className="mt-4 text-sm text-zinc-400">
          Last updated: 2026 · Local Research Environment Disclosure
        </p>

        <div className="mt-12 space-y-10 border-t border-white/10 pt-10">
          {SECTIONS.map((sec) => (
            <section key={sec.id} className="space-y-2">
              <h2 className="text-xl font-medium text-white">{sec.title}</h2>
              <p className="text-sm leading-relaxed text-zinc-300">{sec.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
