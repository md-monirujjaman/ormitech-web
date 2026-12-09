import ProtectedImage from "@/components/common/ProtectedImage";
import { interTight } from "@/styles/fonts";

// The AI-chat section: one picture shows the channels the agent answers on. The headline and the four channels are also written out below
// as plain text (hidden visually) so search engines and screen readers get them.
export default function Solutions() {
  return (
    <section id="solutions" aria-labelledby="solutions-title" className={`${interTight.className} relative overflow-hidden bg-gradient-to-b from-white to-[#FFF7F9] py-12 sm:py-16 lg:py-20`}>
      <div className="container-x relative">
        <h2 id="solutions-title" className="sr-only">OrmiTech IT replies to all of your customers so you can focus on growth</h2>
        <p className="sr-only">Just like your superhuman sales agent. One agent answers Messenger, Instagram, WhatsApp and your website from the same catalogue and rules, keeps every conversation, and replies in Bangla, English or both.</p>
        <ProtectedImage src="/images/ai-chat-agent-v2.webp" alt="OrmiTech AI agent answering Messenger, Instagram, WhatsApp and your website from one catalogue, in Bangla, English or both" width={1600} height={900} sizes="(min-width: 1180px) 1180px, 100vw" className="mx-auto max-w-[1180px] overflow-hidden rounded-3xl shadow-[0_40px_90px_-50px_rgba(242,13,69,.35)]" />
      </div>
    </section>
  );
}
