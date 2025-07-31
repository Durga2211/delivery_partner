import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { Phone, Shield, ArrowRight, Smartphone } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSendOTP = () => {
    if (phone.length >= 10) {
      setStep("otp");
      toast({
        title: "OTP Sent",
        description: `Verification code sent to +91 ${phone}`,
      });
    }
  };

  const handleVerifyOTP = () => {
    if (otp.length === 6) {
      toast({
        title: "Login Successful",
        description: "Welcome back, Partner!",
      });
      navigate("/");
    }
  };

  return (
    <MobileLayout>
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/5 to-success/5">
        <div className="w-full max-w-md space-y-6">
          {/* Logo and Title */}
          <div className="text-center space-y-4">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary to-primary-glow rounded-2xl flex items-center justify-center shadow-lg">
              <Smartphone className="h-10 w-10 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Partner App</h1>
              <p className="text-muted-foreground">Start earning with delivery</p>
            </div>
          </div>

          <Card className="border-0 shadow-xl bg-card/80 backdrop-blur-sm">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-xl">
                {step === "phone" ? "Enter Phone Number" : "Verify OTP"}
              </CardTitle>
              <CardDescription>
                {step === "phone" 
                  ? "We'll send you a verification code" 
                  : `Code sent to +91 ${phone}`
                }
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {step === "phone" ? (
                <div className="space-y-4">
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      type="tel"
                      placeholder="Enter 10-digit phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      className="pl-12 h-14 text-lg rounded-xl border-2"
                      maxLength={10}
                    />
                  </div>
                  <Button 
                    onClick={handleSendOTP}
                    disabled={phone.length < 10}
                    size="mobile"
                    className="w-full"
                  >
                    Send OTP
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative">
                    <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Enter 6-digit OTP"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      className="pl-12 h-14 text-lg text-center tracking-widest rounded-xl border-2"
                      maxLength={6}
                    />
                  </div>
                  <Button 
                    onClick={handleVerifyOTP}
                    disabled={otp.length < 6}
                    size="mobile"
                    className="w-full"
                  >
                    Verify & Login
                  </Button>
                  <Button 
                    variant="ghost" 
                    onClick={() => setStep("phone")}
                    className="w-full"
                  >
                    Change Phone Number
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="text-center text-sm text-muted-foreground">
            By continuing, you agree to our Terms & Privacy Policy
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}