import type { Metadata } from "next";
import { AFFILIATE_SIGNUP_URL } from "@/lib/affiliate-signup";

export const metadata: Metadata = {
  title: "Affiliate sign-up has moved to DDEI",
  description: "Graduates, NYSC members and students can apply to become affiliates on DDEI. Existing Mabrig promoters keep their codes and dashboard here.",
};

export default function RecruitmentPage() {
  return <>
    <header className="container nav">
      <div className="brand">MABRIG ICT</div>
      <div className="actions">
        <a className="btn secondary" href="/promoter">Promoter Dashboard</a>
        <a className="btn secondary" href="/promoter/promotions">Promotion Pay</a>
        <a className="btn secondary" href="/partners">Referral Links</a>
      </div>
    </header>

    <main>
      <section className="hero">
        <div className="container" style={{maxWidth: 980}}>
          <h1>Affiliate Sign-Up Has Moved to DDEI</h1>
          <p className="lead">Graduates of any institution, NYSC members, students and others aged 18 or over can apply. You earn 15% commission on confirmed DDEI sales made through your link. Joining is free.</p>
          <div className="actions">
            <a className="btn primary" href={AFFILIATE_SIGNUP_URL}>Apply on DDEI</a>
            <a className="btn secondary" href="#existing">I Am Already a Promoter</a>
          </div>
          <p style={{marginTop: 14}}>This is commission-only work, not a salaried job, and earnings are not guaranteed.</p>
        </div>
      </section>

      <section id="existing" className="section">
        <div className="container" style={{maxWidth: 760}}>
          <div className="card">
            <h2>Existing Promoters</h2>
            <p>Nothing changes for you. Your referral code, links, dashboard and promotion pay all stay on this site.</p>
            <p>If you registered here and are still waiting for a decision, we have your application. You do not need to register again.</p>
            <div className="actions">
              <a className="btn primary" href="/promoter">Open My Dashboard</a>
              <a className="btn secondary" href="/promoter/promotions">Promotion Pay Center</a>
              <a className="btn secondary" href="/partners">Referral Links</a>
            </div>
          </div>

          <div className="card" id="terms" style={{marginTop: 18}}>
            <h2>Terms for Existing Promoters</h2>
            <p>This is a promoter opportunity, not salaried employment, and earnings are not guaranteed.</p>
            <p><strong>Promotion pay:</strong> promotional activity must have valid proof and be approved by admin. The payment amount is assigned to the approved activity or campaign; simply posting content does not automatically create a payable claim.</p>
            <p><strong>Referral conversion commission:</strong> the standard rate is 15% on eligible commissionable sales. If you reach 10 eligible completed commissionable referrals in a calendar month, you qualify for the 20% performance rate for the following month. The sale must be correctly attributed to your official code and verified by the connected payment/fulfilment flow.</p>
            <p>A promoter may receive both promotion pay and referral-conversion commission from the same promotional effort when each payment condition is independently satisfied.</p>
            <p>Promoters must not spam, misrepresent prices or services, promise grades or guaranteed jobs/income, impersonate staff, or encourage academic misconduct.</p>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer"><div className="container">© {new Date().getFullYear()} Mabrig ICT</div></footer>
  </>;
}
