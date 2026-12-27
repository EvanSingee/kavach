"use client";

import { useState, useEffect, useRef } from "react";
import {
  MicOff,
  Mic,
  Volume2,
  VolumeX,
  PhoneOff,
  MoreVertical,
  PhoneCall,
  User,
  Clock,
} from "lucide-react";
import { motion } from "framer-motion";
import useSound from "use-sound";
import { IoKeypad } from "react-icons/io5";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CALLER_PRESETS = [
  { label: "Mom", name: "Mom", phone: "+91 98765 43210", gender: "Female" },
  { label: "Dad", name: "Dad", phone: "+91 98765 12345", gender: "Male" },
  { label: "Office", name: "Office Manager", phone: "+91 98100 55443", gender: "Male" },
  { label: "Roommate", name: "Ananya", phone: "+91 98200 66778", gender: "Female" },
];

const DELAY_OPTIONS = [
  { label: "Now", seconds: 0 },
  { label: "5s", seconds: 5 },
  { label: "15s", seconds: 15 },
  { label: "30s", seconds: 30 },
];

export default function FakeCallScreen() {
  const [screen, setScreen] = useState("input");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("Female");
  const [delaySeconds, setDelaySeconds] = useState(0);
  const [countdown, setCountdown] = useState(null);
  const [timer, setTimer] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(false);
  const countdownTimerRef = useRef(null);

  const [playRingtone, { stop }] = useSound("/ringtone.mp3", {
    volume: 1,
    loop: false,
  });
  const [playCallConnected] = useSound("/call-connected.mp3", { volume: 0.5 });

  useEffect(() => {
    let ringtoneInterval;

    if (screen === "incoming") {
      const playWithDelay = () => {
        playRingtone();
        ringtoneInterval = setTimeout(playWithDelay, 28000);
      };

      playWithDelay();
    }

    return () => {
      clearTimeout(ringtoneInterval);
      stop();
    };
  }, [screen, playRingtone, stop]);

  useEffect(() => {
    let interval;
    if (screen === "active") {
      setTimer(0);
      playCallConnected();
      interval = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [screen, playCallConnected]);

  useEffect(() => {
    if (countdown === null) return;
    if (countdown <= 0) {
      setCountdown(null);
      setScreen("incoming");
      enterFullScreen();
      return;
    }

    countdownTimerRef.current = setTimeout(() => {
      setCountdown((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);

    return () => clearTimeout(countdownTimerRef.current);
  }, [countdown]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const enterFullScreen = () => {
    const element = document.documentElement;
    if (element.requestFullscreen) {
      element.requestFullscreen().catch(() => {});
    } else if (element.mozRequestFullScreen) {
      element.mozRequestFullScreen();
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen();
    }
  };

  const exitFullScreen = () => {
    if (!document.fullscreenElement) return;
    if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    } else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
  };

  const applyPreset = (preset) => {
    setName(preset.name);
    setPhone(preset.phone);
    setGender(preset.gender);
  };

  const handleStartCall = () => {
    setIsMuted(false);
    setIsSpeaker(false);
    if (delaySeconds > 0) {
      setCountdown(delaySeconds);
    } else {
      setScreen("incoming");
      enterFullScreen();
    }
  };

  const cancelScheduledCall = () => {
    clearTimeout(countdownTimerRef.current);
    setCountdown(null);
  };

  const displayName = name.trim() || "Mom";
  const displayPhone = phone.trim() || "+91 98765 43210";

  return (
    <div className="flex items-center justify-center h-[90vh] px-4">
      {screen === "input" && (
        <Card className="w-full max-w-[360px]">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">
              Schedule Fake Call
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-medium text-gray-500 mb-2">
                  Quick Presets
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {CALLER_PRESETS.map((preset) => (
                    <Button
                      key={preset.label}
                      type="button"
                      size="sm"
                      variant={name === preset.name ? "default" : "outline"}
                      onClick={() => applyPreset(preset)}
                      className="text-xs px-2"
                    >
                      {preset.label}
                    </Button>
                  ))}
                </div>
              </div>

              <Input
                type="text"
                placeholder="Caller Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <div className="flex gap-4">
                <Button
                  type="button"
                  variant={gender === "Male" ? "default" : "outline"}
                  onClick={() => setGender("Male")}
                  className="flex-1"
                >
                  Male
                </Button>
                <Button
                  type="button"
                  variant={gender === "Female" ? "default" : "outline"}
                  onClick={() => setGender("Female")}
                  className="flex-1"
                >
                  Female
                </Button>
              </div>

              <div>
                <p className="text-xs font-medium text-gray-500 mb-2 flex items-center gap-1">
                  <Clock size={12} /> Ring Delay
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {DELAY_OPTIONS.map((opt) => (
                    <Button
                      key={opt.seconds}
                      type="button"
                      size="sm"
                      variant={
                        delaySeconds === opt.seconds ? "default" : "outline"
                      }
                      onClick={() => setDelaySeconds(opt.seconds)}
                    >
                      {opt.label}
                    </Button>
                  ))}
                </div>
              </div>

              {countdown !== null ? (
                <div className="space-y-2 text-center">
                  <p className="text-sm font-medium text-[#dc2446]">
                    Incoming call from {displayName} in {countdown}s...
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={cancelScheduledCall}
                  >
                    Cancel Scheduled Call
                  </Button>
                </div>
              ) : (
                <Button
                  type="button"
                  className="w-full bg-[#dc2446] hover:bg-[#b81d3a] text-white"
                  onClick={handleStartCall}
                >
                  {delaySeconds > 0
                    ? `Schedule Call (${delaySeconds}s)`
                    : "Create Call Now"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {screen === "incoming" && (
        <Card className="w-[320px] h-[640px] portrait:w-screen portrait:h-[90vh] bg-gray-900 text-white">
          <CardContent className="flex flex-col items-center justify-between h-full p-6">
            <div className="text-center">
              <p className="text-lg font-semibold">Incoming Call</p>
              <p className="text-3xl font-bold mt-1">{displayName}</p>
              <p className="text-md text-gray-400">{displayPhone}</p>
            </div>
            <motion.div
              className="flex justify-around w-full"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
            >
              <Button
                variant="destructive"
                size="icon"
                className="rounded-full h-16 w-16"
                onClick={() => {
                  setScreen("input");
                  exitFullScreen();
                }}
              >
                <PhoneOff size={32} />
              </Button>
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{
                  repeat: Number.POSITIVE_INFINITY,
                  duration: 1.2,
                }}
              >
                <Button
                  variant="default"
                  size="icon"
                  className="rounded-full h-16 w-16 bg-green-600 hover:bg-green-700"
                  onClick={() => setScreen("active")}
                >
                  <PhoneCall size={32} />
                </Button>
              </motion.div>
            </motion.div>
          </CardContent>
        </Card>
      )}

      {screen === "active" && (
        <Card className="w-[320px] h-[640px] portrait:w-screen portrait:h-[90vh] bg-gray-900 text-white">
          <CardContent className="flex flex-col items-center justify-between h-full p-6">
            <div className="text-center">
              <p className="text-lg font-semibold">On Call</p>
              <div className="w-16 h-16 rounded-full bg-gray-700 mx-auto my-4 flex items-center justify-center">
                <User className="w-10 h-10 text-gray-400" />
              </div>
              <p className="text-3xl font-bold mt-1">{displayName}</p>
              <p className="text-md text-gray-400">{displayPhone}</p>
              <p className="text-lg mt-2">{formatTime(timer)}</p>
            </div>

            <div className="grid grid-cols-2 gap-6 w-full mt-4">
              <Button
                type="button"
                variant={isMuted ? "secondary" : "default"}
                className="flex flex-col items-center h-auto py-3"
                onClick={() => setIsMuted((prev) => !prev)}
              >
                {isMuted ? <MicOff size={28} /> : <Mic size={28} />}
                <p className="text-xs mt-1">{isMuted ? "Muted" : "Mute"}</p>
              </Button>
              <Button
                type="button"
                variant={isSpeaker ? "secondary" : "default"}
                className="flex flex-col items-center h-auto py-3"
                onClick={() => setIsSpeaker((prev) => !prev)}
              >
                {isSpeaker ? <Volume2 size={28} /> : <VolumeX size={28} />}
                <p className="text-xs mt-1">
                  {isSpeaker ? "Speaker On" : "Speaker"}
                </p>
              </Button>
              <Button
                type="button"
                className="flex flex-col items-center h-auto py-3"
              >
                <IoKeypad size={28} />
                <p className="text-xs mt-1">Keypad</p>
              </Button>
              <Button
                type="button"
                className="flex flex-col items-center h-auto py-3"
              >
                <MoreVertical size={28} />
                <p className="text-xs mt-1">Options</p>
              </Button>
            </div>

            <Button
              variant="destructive"
              size="icon"
              className="rounded-full h-16 w-16 mt-4"
              onClick={() => {
                setScreen("input");
                exitFullScreen();
              }}
            >
              <PhoneOff size={32} />
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
