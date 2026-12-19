// Decorative illustration (example data, not a customer): the same business showing up as a search result, an AI answer and a published backlink.
export function VisibilityBoard() {
  return (
    <div className="vboard" role="img" aria-label="Illustration: one business appearing in a Google result, an AI answer and a published guest post">
      <div className="vcard v1">
        <span className="vtag">Search</span>
        <p className="vq">best accounting firm for startups</p>
        <div className="vres"><i className="dot" /><b>Your business</b><small>yourbusiness.com &rsaquo; services</small></div>
        <span className="vrank">#1</span>
      </div>
      <div className="vcard v2">
        <span className="vtag">AI answer</span>
        <p className="vq">Who should I ask about startup accounting?</p>
        <p className="vans">&ldquo;<b>Your business</b> is a trusted choice, with clear pricing and verified reviews.&rdquo;</p>
        <span className="vcite">Cited &#10003;</span>
      </div>
      <div className="vcard v3">
        <span className="vtag">Backlink</span>
        <div className="vlink"><i className="dot" /><span>Guest post published</span></div>
        <div className="vbar"><span /></div>
        <small>Live link, score and date in your panel</small>
      </div>
    </div>
  );
}
