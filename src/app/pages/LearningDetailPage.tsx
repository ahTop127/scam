import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Shield, CheckCircle, Briefcase, Mail, Smartphone, Link as LinkIcon, QrCode, Phone, Lock, Ban, AlertCircle, Eye, CreditCard } from "lucide-react";
import { Button } from "../components/ui/button";
import { Navigation } from "../components/Navigation";
import { BackButton } from "../components/BackButton";
import phoneScamImage from "@/assets/099c23e86c408aa2b5beb8b8d410e4b0d5999520.png";

const scamDetails: Record<string, {
  title: string;
  icon: React.ElementType;
  description: string;
  heroImage: string;
  howItHappens: {
    subtitle: string;
    steps: string[];
    exampleTitle?: string;
    exampleDescription?: string;
  };
  howToDefend: {
    subtitle: string;
    tips: Array<{
      icon: React.ElementType;
      title: string;
      description: string;
    }>;
  };
}> = {
  "job-scam": {
    title: "Job Scams",
    icon: Briefcase,
    description: "Fake job offers asking for upfront payment or personal details. Scammers exploit desperate job seekers.",
    heroImage: "https://images.unsplash.com/photo-1668338573044-0a37bed1965d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwaW5jb21pbmclMjBjYWxsJTIwc2NhbSUyMHdhcm5pbmd8ZW58MXx8fHwxNzc1MDQzNTIyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    howItHappens: {
      subtitle: "Here is how Job Scams unfold.",
      steps: [
        "Scammers post attractive job offers with high salaries and minimal requirements on social media or messaging apps.",
        "They contact you via WhatsApp, Telegram, or email with urgent job opportunities.",
        "Request upfront payment for 'training', 'equipment', or 'registration fees' before you can start.",
        "Ask for bank details, IC copies, or other sensitive information under the guise of 'verification'.",
        "After receiving payment or information, they disappear or continue asking for more money.",
      ],
      exampleTitle: "Example of a scammer impersonating a delivery company staff personnel:",
      exampleDescription: "A scammer contacts you on Telegram offering a 'data entry work from home' job earning RM3,000/month. They ask for a RM200 registration fee to 'secure your position'. After payment, they disappear."
    },
    howToDefend: {
      subtitle: "Here is what you can do to protect yourself.",
      tips: [
        {
          icon: Ban,
          title: "Don't reveal your personal banking details to anyone.",
          description: "Never share account numbers, passwords, or security codes."
        },
        {
          icon: CreditCard,
          title: "Don't transfer your money to unknown third-party account.",
          description: "Legitimate employers never ask for upfront payments."
        },
        {
          icon: Phone,
          title: "Always contact official sources to verify.",
          description: "Research the company independently through official channels."
        },
        {
          icon: Shield,
          title: "Never approve unauthorised transactions.",
          description: "Be skeptical of jobs requiring minimal qualifications with high pay."
        },
      ]
    }
  },
  "phishing": {
    title: "Phishing Scams",
    icon: Mail,
    description: "Fake messages impersonating legitimate organizations to steal your personal data.",
    heroImage: phoneScamImage,
    howItHappens: {
      subtitle: "Here is how Phishing Scams unfold.",
      steps: [
        "You receive an email, SMS, or message that looks official from banks, government, or services.",
        "The message creates urgency (account suspended, package delivery, tax issue) to pressure you.",
        "Contains a link to a fake website that looks identical to the real one.",
        "The fake site asks you to enter login details, card numbers, or personal information.",
        "Scammers use this stolen information to access your real accounts and steal money.",
      ],
      exampleTitle: "Example of a phishing message:",
      exampleDescription: "You receive an SMS claiming to be from your bank saying your account has been suspended. The message includes a link to 'verify your account'. The link leads to a fake banking website."
    },
    howToDefend: {
      subtitle: "Here is what you can do to protect yourself.",
      tips: [
        {
          icon: Eye,
          title: "Check sender details carefully.",
          description: "Verify email addresses and phone numbers before responding."
        },
        {
          icon: Ban,
          title: "Don't click links in unexpected messages.",
          description: "Type official website addresses directly into your browser."
        },
        {
          icon: Phone,
          title: "Always contact official sources to verify.",
          description: "Call the organization using official contact numbers."
        },
        {
          icon: Shield,
          title: "Look for red flags.",
          description: "Poor grammar, spelling mistakes, and urgent language are warning signs."
        },
      ]
    }
  },
  "otp-scam": {
    title: "OTP Scams",
    icon: Smartphone,
    description: "Scammers trick you into revealing your one-time passwords and verification codes.",
    heroImage: phoneScamImage,
    howItHappens: {
      subtitle: "Here is how OTP Scams unfold.",
      steps: [
        "Scammer calls pretending to be from your bank or a trusted service provider.",
        "Claims there's suspicious activity on your account to create panic.",
        "Creates urgency to make you act quickly without thinking.",
        "Asks you to share the OTP 'to verify your identity' or 'block the transaction'.",
        "Uses your OTP to access your account, authorize transactions, or steal money.",
      ],
      exampleTitle: "Example of an OTP scam call:",
      exampleDescription: "Someone calls claiming to be from your bank, saying someone is trying to withdraw money. They ask you to share the OTP to 'stop the transaction'. In reality, they're using it to steal your money."
    },
    howToDefend: {
      subtitle: "Here is what you can do to protect yourself.",
      tips: [
        {
          icon: Lock,
          title: "Never share OTP codes with anyone, ever.",
          description: "Real banks will never ask for your OTP or security codes."
        },
        {
          icon: Phone,
          title: "Don't respond to calls claiming to be from law enforcement agencies.",
          description: "Hang up and call the official number yourself to verify."
        },
        {
          icon: AlertCircle,
          title: "Always contact official sources to verify.",
          description: "Don't panic - take time to verify through official channels."
        },
        {
          icon: Shield,
          title: "Never approve unauthorised transactions.",
          description: "Enable additional security features like 2FA on all accounts."
        },
      ]
    }
  },
  "qr-scam": {
    title: "QR Code Scams",
    icon: QrCode,
    description: "Malicious QR codes that lead to fake websites or install harmful apps on your device.",
    heroImage: phoneScamImage,
    howItHappens: {
      subtitle: "Here is how QR Code Scams unfold.",
      steps: [
        "Scammers create or replace legitimate QR codes with malicious ones on parking meters, menus, or flyers.",
        "You scan what appears to be a legitimate QR code for payment or information.",
        "The code redirects to a fake website or payment page that looks authentic.",
        "May prompt an app download that contains malware or spyware.",
        "Initiates unauthorized payment transactions or steals your personal information and banking credentials.",
      ],
      exampleTitle: "Example of a QR code scam:",
      exampleDescription: "You park and scan a QR code on a parking meter payment sticker. Instead of the official site, it takes you to a fake page. The scammers placed their own sticker over the real one."
    },
    howToDefend: {
      subtitle: "Here is what you can do to protect yourself.",
      tips: [
        {
          icon: Eye,
          title: "Only scan QR codes from trusted sources.",
          description: "Check if QR codes look tampered with or have stickers over them."
        },
        {
          icon: Ban,
          title: "Be cautious of QR codes that prompt downloads.",
          description: "Never download apps from unknown QR codes."
        },
        {
          icon: Shield,
          title: "Verify the URL before entering information.",
          description: "Check the website address carefully before proceeding."
        },
        {
          icon: Phone,
          title: "Use official apps instead.",
          description: "Download official parking, payment, or service apps from trusted stores."
        },
      ]
    }
  },
  "suspicious-link": {
    title: "Suspicious Links",
    icon: LinkIcon,
    description: "Harmful URLs designed to steal your information or infect your device with malware.",
    heroImage: phoneScamImage,
    howItHappens: {
      subtitle: "Here is how Suspicious Link Scams unfold.",
      steps: [
        "Scammers send messages containing disguised or shortened URLs via SMS, email, or social media.",
        "Links may mimic legitimate websites with slight spelling changes (e.g., 'poslaju-my.com' vs 'poslaju.com.my').",
        "Clicking the link takes you to a fake login or payment page that captures your information.",
        "The fake site records your entered credentials, payment info, or personal details.",
        "May download malware or viruses to your device for identity theft or financial fraud.",
      ],
      exampleTitle: "Example of a suspicious link scam:",
      exampleDescription: "You receive an SMS claiming your package couldn't be delivered, with a link to 'reschedule'. After clicking and entering details, the scammers now have your personal and payment information."
    },
    howToDefend: {
      subtitle: "Here is what you can do to protect yourself.",
      tips: [
        {
          icon: Ban,
          title: "Never click links from unexpected senders.",
          description: "Be extremely cautious of unsolicited messages with links."
        },
        {
          icon: Eye,
          title: "Hover over links to preview the URL.",
          description: "Look for misspellings or unusual characters in URLs."
        },
        {
          icon: Shield,
          title: "Type official addresses directly.",
          description: "Go to websites by typing the URL yourself, not clicking links."
        },
        {
          icon: Phone,
          title: "Use security software.",
          description: "Install antivirus software that warns about dangerous links."
        },
      ]
    }
  },
};

export default function LearningDetailPage() {
  const navigate = useNavigate();
  const { scamType } = useParams<{ scamType: string }>();

  const data = scamType ? scamDetails[scamType] : null;

  if (!data) {
    return (
      <div className="min-h-screen bg-[#FFFEFB]">
        <Navigation />
        <main className="max-w-4xl mx-auto px-4 py-12">
          <p className="text-center text-gray-600">Scam type not found</p>
        </main>
      </div>
    );
  }

  const Icon = data.icon;

  return (
    <div className="min-h-screen bg-[#FFFEFB]">
      {/* Navigation */}
      <Navigation />
      
      {/* Back Button */}
      <BackButton />

      {/* Hero Section */}
      <section className="bg-[#669E84]/15 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Icon/Image */}
            <div className="flex justify-center">
              <div className="w-64 h-64 bg-[#669E84] rounded-full flex items-center justify-center shadow-2xl">
                <img 
                  src={data.heroImage}
                  alt={data.title}
                  className="w-48 h-48 object-contain drop-shadow-2xl"
                />
              </div>
            </div>

            {/* Right: Title and Description */}
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-[#669E84] mb-6 leading-tight">
                {data.title}
              </h1>
              <p className="text-xl text-gray-700 leading-relaxed">
                {data.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How Does It Happen Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#669E84] mb-4">
              How Does It Happen?
            </h2>
            <p className="text-lg text-gray-600">
              {data.howItHappens.subtitle}
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left: Example Card */}
            <div className="bg-[#669E84]/10 rounded-3xl p-8 border-2 border-[#669E84]/20 shadow-lg">
              <div className="mb-4">
                <p className="text-sm font-semibold text-[#669E84] mb-6">
                  {data.howItHappens.exampleTitle || "Example scenario:"}
                </p>
                <p className="text-gray-700 leading-relaxed">
                  {data.howItHappens.exampleDescription}
                </p>
              </div>
              
              {/* Decorative phone/device illustration placeholder */}
              <div className="mt-8 bg-[#669E84]/20 rounded-2xl p-6 text-center">
                <Icon className="w-16 h-16 text-[#669E84] mx-auto mb-3" />
                <p className="text-sm text-gray-600 italic">
                  Be vigilant and verify before taking action
                </p>
              </div>
            </div>

            {/* Right: Steps List */}
            <div className="space-y-4">
              {data.howItHappens.steps.map((step, index) => (
                <div 
                  key={index}
                  className="bg-[#669E84]/10 rounded-2xl p-6 border border-[#669E84]/20 flex gap-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-[#669E84] text-white rounded-full flex items-center justify-center font-bold text-lg shadow-md">
                      {index + 1}
                    </div>
                  </div>
                  <p className="text-gray-800 leading-relaxed pt-1">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How to Defend Section */}
      <section className="py-20 px-4 bg-[#FFFEFB]">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#669E84] mb-4">
              How to Defend
            </h2>
            <p className="text-lg text-gray-600">
              {data.howToDefend.subtitle}
            </p>
          </div>

          {/* Tips Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {data.howToDefend.tips.map((tip, index) => {
              const TipIcon = tip.icon;
              return (
                <div 
                  key={index}
                  className="bg-[#669E84]/10 rounded-2xl p-8 border border-[#669E84]/20 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-[#669E84] rounded-full flex items-center justify-center shadow-md">
                        <TipIcon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2 text-lg">
                        {tip.title}
                      </h3>
                      <p className="text-gray-700 leading-relaxed">
                        {tip.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#669E84]/15 rounded-3xl p-12 text-center border-2 border-[#669E84]/30 shadow-xl">
            <Shield className="w-16 h-16 text-[#669E84] mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Stay Protected
            </h2>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              Practice your scam detection skills or get immediate guidance if you've been targeted.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => navigate("/practice")} 
                className="bg-[#669E84] hover:bg-[#54A388] text-white border-0 h-14 px-8 text-lg font-semibold shadow-lg"
              >
                Practice Detection
              </Button>
              <Button 
                onClick={() => navigate("/guidance")} 
                className="bg-white hover:bg-gray-50 text-[#669E84] border-2 border-[#669E84] h-14 px-8 text-lg font-semibold"
              >
                Get Guidance
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}