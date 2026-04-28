import { Button } from "@/components/Button";
import { InputField } from "@/components/InputField";
import { Card } from "@/components/Card";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export default function SignUp() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-8 py-24">
        <div className="w-full max-w-lg relative">
          <div className="absolute -top-12 -right-12 opacity-10 text-right">
            <p className="font-mono text-9xl">INTAKE</p>
          </div>

          <Card level={1} className="relative z-10 shadow-ambient">
            <div className="mb-10 border-b border-ghost pb-6">
              <h1 className="font-serif text-4xl mb-2">Agent Registration</h1>
              <p className="font-mono text-xs text-[var(--color-outline)] tracking-widest uppercase">
                Form 104-B: Identity Verification
              </p>
            </div>

            <form className="flex flex-col gap-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <InputField id="first_name" label="First Name" type="text" />
                <InputField id="last_name" label="Last Name" type="text" />
              </div>

              <InputField id="department" label="Assigned Department" type="text" placeholder="e.g. Missing Artifacts" />

              <InputField id="email" label="Official Email" type="email" placeholder="agent@detectivehub.gov" />

              <InputField id="passcode" label="Passcode Generation" type="password" />

              <div className="bg-[var(--color-surface-container-highest)] p-4 border-ghost mt-4">
                <p className="font-mono text-xs text-[var(--color-on-surface-variant)] uppercase tracking-widest leading-relaxed">
                  By submitting this form, you acknowledge that all queries on the Secure Line are monitored.
                  Unauthorized access to the AI Matching Hub is a Class A violation.
                </p>
              </div>

              <div className="flex flex-col gap-4 mt-2">
                <Button variant="primary" type="button" className="w-full">
                  Submit Registration
                </Button>
                <div className="text-center mt-4">
                  <Link href="/login">
                    <Button variant="tertiary" type="button">
                      Return to Secure Entry
                    </Button>
                  </Link>
                </div>
              </div>
            </form>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}
