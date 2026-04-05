import {
  Briefcase,
  Link as LinkIcon,
  Mail,
  QrCode,
  Smartphone,
} from "lucide-react";
import type { ScamType } from "@lib/types";

/**
 * Canonical scam categories for Guidance + Learning pages.
 * Each entry shares identity fields; `guidance` vs `learning` hold page-specific copy and art.
 */
export const scamTypes: ScamType[] = [
  {
    id: "job-scam",
    title: "Job Scams",
    shortTitle: "Job",
    icon: Briefcase,
    guidance: {
      description:
        "Fake job offers asking for upfront payment or personal details. Learn what to do if you've been targeted.",
      image:
        "https://images.unsplash.com/photo-1740479049014-274a2c756317?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqb2IlMjBzY2FtJTIwd2FybmluZyUyMGFsZXJ0fGVufDF8fHx8MTc3NTA0Mjg4Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      bgColor: "from-[#EAA866] to-[#D89654]",
    },
    learning: {
      description:
        "Calls from imposters pretending to be authorities threatening you to make payment.",
      image:
        "https://images.unsplash.com/photo-1729860646527-133c12feb8c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwaW5jb21pbmclMjBjYWxsJTIwc2NyZWVufGVufDF8fHx8MTc3NTAyNTk2OHww&ixlib=rb-4.1.0&q=80&w=1080",
      bgColor: "from-[#75AB93] to-[#669E84]",
    },
  },
  {
    id: "phishing",
    title: "Phishing Scams",
    shortTitle: "Phishing",
    icon: Mail,
    guidance: {
      description:
        "Fake messages pretending to be from legitimate organizations. Get immediate help to secure your accounts.",
      image:
        "https://images.unsplash.com/photo-1762330474207-ae7280bdef66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGlzaGluZyUyMGVtYWlsJTIwZnJhdWQlMjBhbGVydHxlbnwxfHx8fDE3NzUwNDI4ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      bgColor: "from-[#D89654] to-[#C68442]",
    },
    learning: {
      description:
        "Fake messages impersonating legitimate organizations to steal your personal data.",
      image:
        "https://images.unsplash.com/photo-1762330474207-ae7280bdef66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWFpbCUyMHBoaXNoaW5nJTIwYWxlcnQlMjBub3RpZmljYXRpb258ZW58MXx8fHwxNzc1MDI1OTY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      bgColor: "from-[#669E84] to-[#5A8B75]",
    },
  },
  {
    id: "otp-scam",
    title: "OTP Scams",
    shortTitle: "OTP",
    icon: Smartphone,
    guidance: {
      description:
        "Scammers trying to steal your one-time passwords. Take action now to protect your accounts.",
      image:
        "https://images.unsplash.com/photo-1762340275855-ae8f4c2c144e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdHAlMjB2ZXJpZmljYXRpb24lMjBjb2RlJTIwc2VjdXJpdHl8ZW58MXx8fHwxNzc1MDQyODg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      bgColor: "from-[#EAA866] to-[#EAA866]",
    },
    learning: {
      description:
        "Scammers trick you into revealing your one-time passwords and verification codes.",
      image:
        "https://images.unsplash.com/photo-1644047777798-fa92add387f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9uZSUyMHZlcmlmaWNhdGlvbiUyMGNvZGUlMjBvdHB8ZW58MXx8fHwxNzc1MDI1OTY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      bgColor: "from-[#669E84] to-[#669E84]",
    },
  },
  {
    id: "qr-scam",
    title: "QR Code Scams",
    shortTitle: "QR Code",
    icon: QrCode,
    guidance: {
      description:
        "Malicious QR codes leading to fake sites or installing malware. Learn how to minimize the damage.",
      image:
        "https://images.unsplash.com/photo-1685575112968-7dd67bc447b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxciUyMGNvZGUlMjBzY2FuJTIwd2FybmluZ3xlbnwxfHx8fDE3NzUwMjU5Njh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      bgColor: "from-[#EAA866] to-[#D89654]",
    },
    learning: {
      description:
        "Malicious QR codes that lead to fake websites or install harmful apps on your device.",
      image:
        "https://images.unsplash.com/photo-1685575112968-7dd67bc447b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxciUyMGNvZGUlMjBzY2FuJTIwd2FybmluZ3xlbnwxfHx8fDE3NzUwMjU5Njh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      bgColor: "from-[#75AB93] to-[#669E84]",
    },
  },
  {
    id: "suspicious-link",
    title: "Suspicious Links",
    shortTitle: "Links",
    icon: LinkIcon,
    guidance: {
      description:
        "Harmful URLs designed to steal data or spread malware. Find out what steps to take next.",
      image:
        "https://images.unsplash.com/photo-1762330474207-ae7280bdef66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNwaWNpb3VzJTIwbGluayUyMHBoaXNoaW5nJTIwdXJsfGVufDF8fHx8MTc3NTA0Mjg4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      bgColor: "from-[#D89654] to-[#C68442]",
    },
    learning: {
      description:
        "Harmful URLs designed to steal your information or infect your device with malware.",
      image:
        "https://images.unsplash.com/photo-1763568258439-de52f4b4e7f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGlzaGluZyUyMGxpbmslMjB3YXJuaW5nJTIwY29tcHV0ZXIlMjBzY3JlZW58ZW58MXx8fHwxNzc1MDI2NTQwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      bgColor: "from-[#669E84] to-[#5A8B75]",
    },
  },
];
