import { Link } from "react-router-dom";

export function NotFoundPage() {
  return <section className="container not-found"><span className="section-kicker">404 · OFF THE MAP</span><h1>We couldn't find that page.</h1><p>The page may have moved, or the address may be incorrect.</p><Link className="button button-primary" to="/en">Back to QA Atlas</Link></section>;
}