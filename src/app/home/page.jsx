"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Phone,
  BookOpen,
  Briefcase,
  Shield,
  ArrowRight,
  Heart,
  CheckCircle2,
  Circle,
  Copy,
  AlertTriangle,
  MapPin,
  Users,
  RotateCcw,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import YouTube from "react-youtube";
import { toast } from "sonner";

const DEFAULT_CHECKLIST = [
  { id: "charge", label: "Phone charged above 50% (or power bank packed)", done: false },
  { id: "share-route", label: "Share live trip route with a trusted wellwisher", done: false },
  { id: "wellwisher", label: "Confirm at least one wellwisher passcode is active", done: false },
  { id: "sos-ready", label: "Keep Kavach SOS & Fake Call shortcuts accessible", done: false },
  { id: "helplines", label: "Save local emergency numbers (100 / 1091 / 181)", done: false },
];

const CHECKLIST_STORAGE_KEY = "kavach_safety_checklist";

const HomePage = () => {
  const router = useRouter();
  const [checklist, setChecklist] = useState(DEFAULT_CHECKLIST);

  useEffect(() => {
    if (typeof window !== "undefined" && !localStorage.getItem("token")) {
      router.push("/login");
    }
  }, [router]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === DEFAULT_CHECKLIST.length) {
          setChecklist(parsed);
        }
      }
    } catch {
      // Ignore malformed local checklist state
    }
  }, []);

  const toggleChecklistItem = (id) => {
    setChecklist((prev) => {
      const next = prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      );
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const resetChecklist = () => {
    setChecklist(DEFAULT_CHECKLIST);
    localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(DEFAULT_CHECKLIST));
    toast.success("Safety checklist reset");
  };

  const copyHelpline = async (number, info) => {
    try {
      await navigator.clipboard.writeText(number);
      toast.success(`Copied ${number} (${info})`);
    } catch {
      toast.error("Unable to copy number");
    }
  };

  const completedCount = checklist.filter((item) => item.done).length;
  const progressPercent = Math.round((completedCount / checklist.length) * 100);

  const quickActions = [
    {
      label: "Emergency SOS",
      description: "Send alert & record",
      icon: AlertTriangle,
      className: "bg-[#dc2446] hover:bg-[#b81d3a] text-white",
      onClick: () => router.push("/sos"),
    },
    {
      label: "Safe Navigation",
      description: "Check marked places",
      icon: MapPin,
      className: "bg-black hover:bg-zinc-800 text-white",
      onClick: () => router.push("/navigate"),
    },
    {
      label: "Travel Buddy",
      description: "Find safe companions",
      icon: Users,
      className: "bg-zinc-100 hover:bg-zinc-200 text-black border border-zinc-200",
      onClick: () => router.push("/travel"),
    },
  ];

  const gridItems = [
    {
      title: "Fake Call",
      icon: Phone,
      description: "Quick access to emergency fake calls",
      onClick: () => router.push("/phone"),
    },
    {
      title: "Scholarship Community",
      icon: BookOpen,
      description: "Connect with scholarship opportunities",
      onClick: () => router.push("/scholarship"),
    },
    {
      title: "Jobs Community",
      icon: Briefcase,
      description: "Explore career opportunities",
      onClick: () => router.push("/jobs"),
    },
    {
      title: "NGOs & Women's Safety",
      icon: Shield,
      description: "Tap a helpline to dial or copy",
      content: [
        { number: "1091", info: "Women Helpline (All India)" },
        { number: "181", info: "Women Helpline (Domestic Abuse)" },
        { number: "1098", info: "Child Helpline" },
        { number: "100", info: "Police" },
        { number: "1076", info: "Anti Stalking Helpline" },
      ],
    },
  ];

  return (
    <div className="min-h-screen mt-16 bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r rounded-lg portrait:mx-4 from-black to-[#dc2446] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-4">
              <h1 className="text-5xl font-bold">Welcome to Kavach</h1>
              <p className="text-lg opacity-90 max-w-lg">
                Your trusted shield for safety, opportunities, and community
                support
              </p>
            </div>
            <Heart className="h-24 w-24 text-white animate-pulse shrink-0" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Quick Actions Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {quickActions.map((action) => (
            <button
              key={action.label}
              onClick={action.onClick}
              className={`flex items-center justify-between p-4 rounded-xl shadow-sm transition-all hover:scale-[1.01] text-left ${action.className}`}
            >
              <div className="flex items-center gap-3">
                <action.icon className="h-6 w-6 shrink-0" />
                <div>
                  <p className="font-semibold text-base">{action.label}</p>
                  <p className="text-xs opacity-80">{action.description}</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 opacity-80" />
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {gridItems.map((item, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 border-none bg-white shadow-md hover:scale-105"
            >
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <item.icon className="h-6 w-6 text-[#dc2446]" />
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                </div>
                <p className="text-sm text-gray-600">{item.description}</p>
              </CardHeader>
              <CardContent>
                {item.content ? (
                  <div className="space-y-3">
                    {item.content.map((subItem, subIndex) => (
                      <div
                        key={subIndex}
                        className="flex items-center justify-between gap-2 p-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                      >
                        <a
                          href={`tel:${subItem.number}`}
                          className="flex items-center gap-2 flex-1 min-w-0"
                        >
                          <Badge
                            variant="secondary"
                            className="text-[#dc2446] bg-white hover:bg-[#dc2446] hover:text-white transition-colors shrink-0"
                          >
                            {subItem.number}
                          </Badge>
                          <span className="text-xs sm:text-sm text-gray-700 truncate">
                            {subItem.info}
                          </span>
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            copyHelpline(subItem.number, subItem.info)
                          }
                          aria-label={`Copy ${subItem.info} number`}
                          className="p-1 rounded hover:bg-gray-200 text-gray-500 hover:text-gray-800 shrink-0"
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <Button
                    onClick={item.onClick}
                    className="w-full bg-[#dc2446] hover:bg-[#dc2446]/90 text-white group-hover:translate-x-1 transition-transform"
                  >
                    <span>View {item.title}</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <Separator className="my-12" />

        {/* Pre-Trip Safety Checklist */}
        <Card className="mb-12 border border-gray-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between gap-4 flex-wrap">
            <div>
              <CardTitle className="text-2xl font-bold">
                Pre-Trip Safety Checklist
              </CardTitle>
              <p className="text-sm text-gray-600 mt-1">
                Quick checks saved locally in your browser before stepping out.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="text-[#dc2446] border-[#dc2446]">
                {completedCount}/{checklist.length} ready ({progressPercent}%)
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={resetChecklist}
                className="flex items-center gap-1.5"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#dc2446] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {checklist.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleChecklistItem(item.id)}
                  className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-colors ${
                    item.done
                      ? "bg-green-50 border-green-200 text-green-900"
                      : "bg-gray-50 border-gray-200 text-gray-800 hover:bg-gray-100"
                  }`}
                >
                  {item.done ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" />
                  ) : (
                    <Circle className="h-5 w-5 text-gray-400 shrink-0" />
                  )}
                  <span
                    className={`text-sm ${
                      item.done ? "line-through opacity-75" : "font-medium"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold">Helpful Videos</h2>
            <Badge variant="outline" className="text-[#dc2446]">
              Educational Content
            </Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <YouTube
                videoId="KVpxP3ZZtAc"
                className="w-full"
                opts={{
                  width: "100%",
                  playerVars: {
                    autoplay: 0,
                  },
                }}
              />
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <YouTube
                videoId="IDhy-AqBUmQ"
                className="w-full"
                opts={{
                  width: "100%",
                  playerVars: {
                    autoplay: 0,
                  },
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
