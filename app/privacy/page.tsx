import type { Metadata } from "next";
import { LegalFrame, LegalSection } from "../legal/frame";

export const metadata: Metadata = {
  title: "Privacy Policy · Live MD",
  description: "What Live MD keeps about accounts, shows, and payments.",
};

export default function PrivacyPage() {
  return (
    <LegalFrame title="Privacy Policy">
      <LegalSection title="Who this covers">
        <p>This policy covers livemdstage.com and the Live MD player on iPhone, iPad, and Mac. iPad is the focus.</p>
      </LegalSection>
      <LegalSection title="Account">
        <p>An account holds an email, a name, a phone number when you add one, and a password stored as a hash. A session stays on the browser or the app until it expires or you sign out.</p>
        <p>You can sign in with email and password, Google, or a passkey. Google receives the sign-in request and returns the account identity. A passkey stays on the device. We store the credential id and public key needed to recognize it.</p>
      </LegalSection>
      <LegalSection title="Organization and seats">
        <p>An organization holds its name, plan, and the dates that plan runs. A seat holds an email, a role, and whether the seat is active. A disabled seat stays on the list and does not open the player.</p>
        <p>People on the seats of a place can open the shows that place publishes. Owners and leaders can see the seats.</p>
      </LegalSection>
      <LegalSection title="Shows">
        <p>A show holds titles, tempo, key, lyrics, cues, the arrangement, and the audio you upload. Audio files are stored with Cloudflare R2 so the player can download them. A cue line you choose to speak is sent to Google Text-to-Speech to make that voice file.</p>
        <p>A downloaded show stays on the device so it can play. The app uses the audio outputs you choose for click, stems, and guide.</p>
      </LegalSection>
      <LegalSection title="Payments">
        <p>The owner pays for a plan through Stripe. We keep the plan, term, seat count, amount, currency, discount, and the email Stripe returns. Card numbers stay with Stripe. We do not store them.</p>
      </LegalSection>
      <LegalSection title="What we do with it">
        <p>We use this information to sign you in, keep the organization, play the shows, and record a payment. We record when an account session starts. We do not sell personal information, and we do not run an advertising tracker.</p>
      </LegalSection>
      <LegalSection title="How long it stays">
        <p>Account and show data stay while the organization keeps them. Payment records stay so a charge can be shown. A sign-in link expires. A session expires.</p>
        <p>The organization owner can remove a show. A seat can be disabled. To close an account, or to ask for a copy of what we hold, write to Live MD from the email on that account through livemdstage.com.</p>
      </LegalSection>
      <LegalSection title="Children">
        <p>Live MD is for the people an organization seats. It is not directed at children.</p>
      </LegalSection>
      <LegalSection title="Changes">
        <p>When this policy changes, the date at the top of this page changes with it.</p>
      </LegalSection>
    </LegalFrame>
  );
}
