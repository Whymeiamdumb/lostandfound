import { Button } from "@/components/Button";
import { InputField } from "@/components/InputField";
import { Card } from "@/components/Card";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export default function SecureEntry() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-8 min-h-[calc(100vh-8rem)]">
      <div className="w-full max-w-md relative">
        <div className="absolute -top-12 -left-12 opacity-10">
          <p className="font-mono text-9xl">LOGIN</p>
        </div>
        
        <Card level={1} className="relative z-10 shadow-ambient">
          <div className="mb-10 text-center">
            <h1 className="font-serif text-4xl mb-2">Secure Entry</h1>
            <p className="font-mono text-xs text-[var(--color-outline)] tracking-widest uppercase">
              Authorized Personnel Only
            </p>
          </div>

          <form className="flex flex-col gap-8">
            <InputField 
              id="agent_id" 
              label="Agent ID / Email" 
              type="text" 
              placeholder="e.g. AGENT-47" 
            />
            <InputField 
              id="passcode" 
              label="Passcode" 
              type="password" 
              placeholder="••••••••" 
            />

            <div className="flex flex-col gap-4 mt-4">
              <Button variant="primary" type="button" className="w-full">
                Authenticate
              </Button>
              <div className="text-center mt-4">
                <Link href="/signup">
                  <Button variant="tertiary" type="button">
                    New Agent Registration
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
