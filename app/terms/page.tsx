import type { Metadata } from "next";
import { LegalFrame, LegalSection } from "../legal/frame";

export const metadata: Metadata = {
  title: "Terms & Conditions · Live MD",
  description: "The agreement for using Live MD on the site and in the player.",
};

export default function TermsPage() {
  return (
    <LegalFrame title="Terms & Conditions">
      <LegalSection title="The service">
        <p>Live MD lets an organization prepare shows on livemdstage.com and lets seated people play them in the Live MD app on iPhone, iPad, and Mac. iPad is the focus. These terms cover the site and the app.</p>
      </LegalSection>
      <LegalSection title="Accounts and seats">
        <p>You need an account and a seat. The owner invites the seats. You use the seat you were given. One account can belong to more than one organization.</p>
        <p>A disabled seat stays listed and does not open the player. The same email cannot take a second seat while that row remains.</p>
      </LegalSection>
      <LegalSection title="Plans and payment">
        <p>The owner chooses the plan and pays for it. The price is the price shown at checkout. Stripe processes the charge. A paid term runs for the period purchased. Leaving checkout before payment finishes leaves the plan as it was.</p>
        <p>Active seats count against the plan. A disabled seat does not. Restoring a seat needs an open place on the current plan.</p>
      </LegalSection>
      <LegalSection title="Your shows">
        <p>You keep the rights to the audio, lyrics, and cues you upload. You confirm you have the right to store that material and to play it for the people on the seats. Live MD hosts it to provide the service and does not claim ownership of your shows.</p>
      </LegalSection>
      <LegalSection title="Our product">
        <p>The site and the app belong to Live MD. You may use them for your organization. You may not copy the product, resell seats, or open another organization's shows.</p>
      </LegalSection>
      <LegalSection title="Use of the service">
        <p>Use the service for the shows your organization prepares. Do not upload unlawful material, try to get past sign-in, or interfere with playback for other seats.</p>
      </LegalSection>
      <LegalSection title="Availability">
        <p>The service can be updated, paused, or stopped. A show that is already downloaded plays from the device. Playback depends on that device, the audio files, and the outputs you choose.</p>
      </LegalSection>
      <LegalSection title="Ending access">
        <p>The owner can disable a seat. Closing an organization ends that place's access. Live MD can suspend an account that breaks these terms.</p>
        <p>The service runs as it is offered. Live MD is not liable for a missed cue or a failed show beyond the amount paid for the current term.</p>
      </LegalSection>
      <LegalSection title="Changes">
        <p>When these terms change, the date at the top of this page changes with it. Continuing to use Live MD after that date means the updated terms apply.</p>
      </LegalSection>
    </LegalFrame>
  );
}
