// The original Openink mark (public/logo.png) beside the wordmark.
export function Logo() {
  return (
    <span className="logo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" width={34} height={34} alt="" aria-hidden="true" />
      <span className="logo-text">Openink <b>Hub</b></span>
    </span>
  );
}
