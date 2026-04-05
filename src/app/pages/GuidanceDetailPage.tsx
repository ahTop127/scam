import { useNavigate, useParams } from "react-router";
import { ArrowLeft, CheckCircle, Briefcase, Mail, Smartphone } from "lucide-react";
import { Button } from "../components/ui/button";
import { Navigation } from "../components/Navigation";
import { BackButton } from "../components/BackButton";

const scamData: Record<string, {
  title: string;
  icon: React.ElementType;
  steps: { title: string; description: string }[];
}> = {
  "job-scam": {
    title: "Job Scam",
    icon: Briefcase,
    steps: [
      {
        title: "Do not reply or engage",
        description: "Stop all communication with the sender immediately. Do not provide any additional information.",
      },
      {
        title: "Block the sender",
        description: "Block the phone number, email address, or social media account that contacted you.",
      },
      {
        title: "Report the scam",
        description: "Report to relevant authorities: Malaysian Communications and Multimedia Commission (MCMC) or local police.",
      },
      {
        title: "Secure your accounts",
        description: "If you shared any information, change passwords immediately and enable two-factor authentication.",
      },
      {
        title: "Warn others",
        description: "Share your experience with friends and family to help them avoid similar scams.",
      },
    ],
  },
  "phishing": {
    title: "Phishing",
    icon: Mail,
    steps: [
      {
        title: "Do not click any links",
        description: "Avoid clicking links or downloading attachments from the suspicious message.",
      },
      {
        title: "Block the sender",
        description: "Mark the message as spam and block the sender to prevent future contact.",
      },
      {
        title: "Report the message",
        description: "Forward phishing emails to the organization being impersonated and report to MCMC.",
      },
      {
        title: "Check your accounts",
        description: "If you clicked any links, immediately change passwords and monitor your accounts for suspicious activity.",
      },
      {
        title: "Enable security features",
        description: "Turn on two-factor authentication and security alerts for all your important accounts.",
      },
    ],
  },
  "otp-scam": {
    title: "OTP Scam",
    icon: Smartphone,
    steps: [
      {
        title: "Do not share the OTP",
        description: "Never give your OTP to anyone. Legitimate companies will never ask for your OTP.",
      },
      {
        title: "Block the contact",
        description: "Block the phone number or account that requested your OTP.",
      },
      {
        title: "Report immediately",
        description: "Contact your bank or service provider right away if you suspect unauthorized access.",
      },
      {
        title: "Monitor your accounts",
        description: "Check for any unauthorized transactions or changes to your account settings.",
      },
      {
        title: "Update security settings",
        description: "Change passwords and review security questions for all affected accounts.",
      },
    ],
  },
  "qr-scam": {
    title: "QR Scam",
    icon: Mail,
    steps: [
      {
        title: "Do not scan unknown QR codes",
        description: "Avoid scanning QR codes from untrusted sources or public places that could be tampered with.",
      },
      {
        title: "Delete the app if installed",
        description: "If you scanned a QR code and installed an app, uninstall it immediately and run a security scan.",
      },
      {
        title: "Check device for malware",
        description: "Use antivirus software to scan your device for potential malware or spyware.",
      },
      {
        title: "Monitor accounts and transactions",
        description: "Check your bank accounts and payment apps for any unauthorized transactions.",
      },
      {
        title: "Report the scam",
        description: "Report malicious QR codes to the platform where you found them and to local authorities.",
      },
    ],
  },
  "suspicious-link": {
    title: "Suspicious Link",
    icon: Mail,
    steps: [
      {
        title: "Do not click the link",
        description: "If you haven't clicked yet, avoid clicking suspicious links in messages or emails.",
      },
      {
        title: "Clear browser data",
        description: "If you clicked the link, clear your browser cache, cookies, and history immediately.",
      },
      {
        title: "Change passwords",
        description: "Update passwords for all important accounts, especially if you entered any credentials.",
      },
      {
        title: "Monitor for suspicious activity",
        description: "Watch for unusual logins, transactions, or changes to your accounts.",
      },
      {
        title: "Report the link",
        description: "Report the suspicious link to your email provider or the platform where you received it.",
      },
    ],
  },
};

export default function GuidanceDetailPage() {
  const navigate = useNavigate();
  const { scamType } = useParams<{ scamType: string }>();

  const data = scamType ? scamData[scamType] : null;

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main className="max-w-4xl mx-auto px-4 py-12">
          <p className="text-center text-gray-600">Scam type not found</p>
        </main>
      </div>
    );
  }

  const Icon = data.icon;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />
      
      {/* Back Button */}
      <BackButton />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Title Section */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-gradient-to-br from-[#FFA00E] to-[#E0AB71] rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Icon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-[#213034] mb-3">
            {data.title}
          </h1>
          <p className="text-lg text-gray-600">
            Follow these steps to protect yourself
          </p>
        </div>

        {/* Steps */}
        <div className="bg-white rounded-2xl shadow-sm border-2 border-gray-200 p-8 mb-8">
          <div className="space-y-8">
            {data.steps.map((step, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-[#FFA00E] text-white rounded-full flex items-center justify-center font-semibold shadow-md">
                    {index + 1}
                  </div>
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="font-semibold text-[#213034] mb-2 text-lg">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-8">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-[#213034] mb-1">
                Need Immediate Help?
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                Contact the National Scam Response Centre (NSRC) at 997 or your bank's hotline immediately.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-2 gap-4">
          <Button 
            onClick={() => navigate("/learning")} 
            variant="outline" 
            className="h-12 border-2 border-[#54A388] text-[#54A388] hover:bg-[#54A388] hover:text-white"
          >
            Learn More About Scams
          </Button>
          <Button 
            onClick={() => navigate("/")} 
            className="h-12 bg-[#FFA00E] hover:bg-[#E09A0D] text-white border-0"
          >
            Check Another Message
          </Button>
        </div>
      </main>
    </div>
  );
}