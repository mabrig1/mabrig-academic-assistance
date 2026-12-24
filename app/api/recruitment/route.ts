import { NextResponse } from "next/server";
import { AFFILIATE_SIGNUP_URL } from "@/lib/affiliate-signup";

// Sign-up moved to DDEI. This stays so that a form left open in an old tab
// tells the applicant where to go. Existing applications are still reviewed
// through /api/admin/recruitment.
export async function POST() {
  return NextResponse.json(
    { error: `Sign-up has moved. Please apply at ${AFFILIATE_SIGNUP_URL}`, signupUrl: AFFILIATE_SIGNUP_URL },
    { status: 410 },
  );
}
