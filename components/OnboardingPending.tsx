'use client';
import { useRouter } from 'next/navigation';

export function OnboardingPending({ url, label }: { url: string | null; label: string }) {
  const router = useRouter();
  return (
    <div className="card pcard">
      <span className="tag">Next step</span>
      <h1 className="ptitle">Complete your onboarding</h1>
      <p>You chose <b>{label}</b>. Fill in the onboarding form with your business details. We also sent the link to your email. When you submit it, your registration is complete, your dashboard is activated and your month cycle starts.</p>
      <div className="cta-row">
        {url ? <a className="btn btn-primary" href={url}>Open the onboarding form</a> : <span className="form-error">The onboarding link is being prepared. Please refresh in a moment.</span>}
        <button className="btn btn-ghost" type="button" onClick={() => router.refresh()}>I have submitted it</button>
      </div>
    </div>
  );
}
