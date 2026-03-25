import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wrench, Mail, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({ title: "Error", description: "Please enter your email", variant: "destructive" });
      return;
    }
    setSent(true);
    toast({ title: "Reset Link Sent", description: "Check your email for a password reset link" });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6 animate-reveal-up">
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
            <Wrench className="h-6 w-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">HardwareOps</h1>
        </div>

        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-lg">Forgot Password</CardTitle>
            <CardDescription>
              {sent
                ? "We've sent a reset link to your email"
                : "Enter your email to receive a password reset link"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!sent ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="name@hardwareops.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full">Send Reset Link</Button>
                <button
                  type="button"
                  className="flex w-full items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                  onClick={() => navigate("/login")}
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Back to Sign In
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-center text-muted-foreground">
                  A password reset link has been sent to <span className="font-medium text-foreground">{email}</span>.
                  Check your inbox and follow the instructions.
                </p>
                <Button className="w-full" onClick={() => navigate("/reset-password")}>
                  Continue to Reset Password
                </Button>
                <button
                  type="button"
                  className="flex w-full items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                  onClick={() => { setSent(false); setEmail(""); }}
                >
                  Try a different email
                </button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
