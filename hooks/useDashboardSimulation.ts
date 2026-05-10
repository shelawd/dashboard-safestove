"use client";

import { useState, useEffect, useCallback } from "react";

export type KitchenStatus = "safe" | "warning" | "danger";
export type SmokeLevel = "normal" | "medium" | "high";

export interface ActivityEvent {
  id: string;
  time: string;
  event: string;
  status: KitchenStatus;
}

export interface ChartDataPoint {
  time: string;
  value: number;
}

export interface SmartAiInsight {
  probability: number;
  factors: string[];
  recommendation: string;
}

export interface DailyMetrics {
  stoveUsageMins: number;
  highRiskEvents: number;
  avgTemp: number;
  alertsSent: number;
}

export interface DashboardState {
  kitchenStatus: KitchenStatus;
  stoveOn: boolean;
  stoveActiveMinutes: number;
  temperature: number;
  motionDetected: boolean;
  lastMotionMinutes: number;
  smokeLevel: SmokeLevel;
  smokeValue: number;
  gasValue: number;
  
  aiInsight: SmartAiInsight;
  dailyMetrics: DailyMetrics;
  
  activityHistory: ActivityEvent[];
  systemLogs: string[];
  tempHistory: ChartDataPoint[];
  alertVisible: boolean;
  alertMessage: string;
  cameraOverlays: string[];
  isActionLoading: boolean;
  
  // Controls
  toggleStove: () => Promise<void>;
  simulateMotion: () => void;
  dismissAlert: () => void;
  triggerScenario: (type: "fire" | "idle") => void;
  simulateEmergencyAction: (actionId: string) => Promise<void>;
}

const getTimeString = () => {
  return new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
};

const getShortTimeString = () => {
  return new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const generateAiInsight = (
  stoveOn: boolean,
  stoveMinutes: number,
  motionDetected: boolean,
  lastMotion: number,
  smokeLevel: SmokeLevel,
  gasValue: number,
  temperature: number
): SmartAiInsight => {
  if (smokeLevel === "high" || temperature > 95 || gasValue > 100) {
    const factors = [];
    if (temperature > 95) factors.push("Temperature exceeded critical threshold (95°C)");
    if (smokeLevel === "high") factors.push("High density smoke detected");
    if (gasValue > 100) factors.push(`Gas leak detected (${gasValue.toFixed(0)} ppm)`);
    if (stoveMinutes > 20) factors.push(`Stove active dangerously long (${stoveMinutes}m)`);
    
    return {
      probability: 98,
      factors,
      recommendation: "EMERGENCY: Shut down stove and evacuate kitchen immediately.",
    };
  }
  
  if ((stoveOn && lastMotion > 10 && !motionDetected) || stoveMinutes > 25) {
    const factors = [];
    if (stoveMinutes > 25) factors.push(`Stove running for extended period (${stoveMinutes}m)`);
    if (lastMotion > 10) factors.push(`No human presence for ${lastMotion} minutes`);
    if (smokeLevel === "medium") factors.push("Slight increase in smoke levels");

    return {
      probability: 64,
      factors,
      recommendation: "WARNING: Check kitchen state. Consider remote shutdown if unattended.",
    };
  }
  
  if (stoveOn) {
    return {
      probability: 12,
      factors: [
        "Stove is currently active",
        "Temperature rising steadily",
        motionDetected ? "Human presence confirmed" : "No human presence detected yet",
      ],
      recommendation: "SAFE: Monitoring ongoing cooking activity.",
    };
  }
  
  return {
    probability: 2,
    factors: [
      "Stove is powered off",
      "Sensors reading normal baselines",
      "No gas or smoke detected",
    ],
    recommendation: "SAFE: Kitchen is idle and secured.",
  };
};

const INITIAL_HISTORY: ActivityEvent[] = [
  { id: "1", time: "18:05", event: "System Started", status: "safe" },
  { id: "2", time: "18:10", event: "Stove Activated", status: "safe" },
];

export function useDashboardSimulation(): DashboardState {
  const [stoveOn, setStoveOn] = useState(true);
  const [stoveActiveSeconds, setStoveActiveSeconds] = useState(18 * 60);
  const [temperature, setTemperature] = useState(78.4);
  const [motionDetected, setMotionDetected] = useState(false);
  const [lastMotionSeconds, setLastMotionSeconds] = useState(8 * 60);
  const [smokeValue, setSmokeValue] = useState(12.2);
  const [gasValue, setGasValue] = useState(0.0);
  
  const [activityHistory, setActivityHistory] = useState<ActivityEvent[]>(INITIAL_HISTORY);
  const [systemLogs, setSystemLogs] = useState<string[]>([`[${getTimeString()}] SYSTEM_INIT: AI Monitoring Hub Active`]);
  const [tempHistory, setTempHistory] = useState<ChartDataPoint[]>(
    Array.from({ length: 20 }).map((_, i) => ({ time: `-${20 - i}s`, value: 75 + Math.random() * 5 }))
  );
  
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [isActionLoading, setIsActionLoading] = useState(false);

  // Daily Metrics State
  const [dailyMetrics, setDailyMetrics] = useState<DailyMetrics>({
    stoveUsageMins: 202, // 3h 22m
    highRiskEvents: 1,
    avgTemp: 62,
    alertsSent: 1,
  });

  // Derived values
  const stoveActiveMinutes = Math.floor(stoveActiveSeconds / 60);
  const lastMotionMinutes = Math.floor(lastMotionSeconds / 60);

  const smokeLevel: SmokeLevel = smokeValue >= 60 ? "high" : smokeValue >= 30 ? "medium" : "normal";

  const kitchenStatus: KitchenStatus = (() => {
    if (smokeLevel === "high" || temperature > 95 || gasValue > 100) return "danger";
    if ((stoveOn && lastMotionMinutes > 10 && !motionDetected) || stoveActiveMinutes > 25) return "warning";
    return "safe";
  })();

  const aiInsight = generateAiInsight(
    stoveOn, stoveActiveMinutes, motionDetected, lastMotionMinutes, smokeLevel, gasValue, temperature
  );

  const cameraOverlays: string[] = [];
  if (stoveOn) cameraOverlays.push("Stove ON");
  if (motionDetected) cameraOverlays.push("Human Detected");
  cameraOverlays.push(`Smoke: ${smokeLevel.toUpperCase()}`);

  const appendLog = useCallback((msg: string) => {
    setSystemLogs(prev => {
      const newLogs = [...prev, `[${getTimeString()}] ${msg}`];
      return newLogs.slice(-50);
    });
  }, []);

  // Simulation tick: runs every second
  useEffect(() => {
    const interval = setInterval(() => {
      if (stoveOn) {
        setStoveActiveSeconds((s) => s + 60); // 1 real sec = 1 sim minute

        // Fluctuating temperature increase
        setTemperature((t) => {
          const target = 78 + stoveActiveSeconds / 120;
          const jitter = (Math.random() - 0.5) * 0.8;
          return Math.min(100, t + (target - t) * 0.05 + jitter);
        });

        // Slowly increase smoke
        if (stoveActiveSeconds > 20 * 60) {
          setSmokeValue((v) => Math.min(100, v + 0.3 + (Math.random() - 0.2)));
        } else {
           setSmokeValue((v) => Math.max(5, v + (Math.random() - 0.5) * 0.2));
        }
        
        // Random micro gas fluctuation
        setGasValue((v) => Math.max(0, v > 5 ? v + (Math.random() - 0.5) * 2 : (Math.random() * 0.5)));

      } else {
        // Cool down
        setTemperature((t) => Math.max(24, t - 0.8 + (Math.random() - 0.5) * 0.4));
        setSmokeValue((v) => Math.max(5, v - 0.5));
        setGasValue((v) => Math.max(0, v - 5));
      }

      // Increment time since last motion if no motion
      if (!motionDetected) {
        setLastMotionSeconds((s) => s + 60);
      }

      // Update Chart Data
      setTempHistory(prev => {
        const newHistory = [...prev, { time: getShortTimeString(), value: temperature }];
        return newHistory.slice(-20);
      });

      // Random background system logs
      if (Math.random() > 0.7) {
        const logs = [
          `SENSOR_TEMP_01: Ping OK (12ms)`,
          `CAM_01: Frame analyzed. No hazards.`,
          `SENSOR_SMOKE_02: Value at ${smokeValue.toFixed(1)}ppm`,
          `SENSOR_GAS_01: Status OK (${gasValue.toFixed(1)}ppm)`,
          `AI_CORE: Routine model validation complete.`
        ];
        appendLog(logs[Math.floor(Math.random() * logs.length)]);
      }

    }, 1000);

    return () => clearInterval(interval);
  }, [stoveOn, motionDetected, stoveActiveSeconds, temperature, smokeValue, gasValue, appendLog]);

  // Show alerts on status changes
  const [prevStatus, setPrevStatus] = useState<KitchenStatus>("safe");
  useEffect(() => {
    if (kitchenStatus !== prevStatus) {
      if (kitchenStatus === "warning") {
        setAlertMessage("⚠️ Warning: Stove has been active too long without activity!");
        setAlertVisible(true);
        addHistory("Status Changed to Warning", "warning");
        appendLog(`ALERT_SYS: Triggered WARNING state`);
      } else if (kitchenStatus === "danger") {
        setAlertMessage("🚨 Danger Detected! High smoke, gas, or temperature! Take action now!");
        setAlertVisible(true);
        addHistory("Danger Detected!", "danger");
        appendLog(`ALERT_SYS: Triggered CRITICAL DANGER state`);
        
        // Increment high risk events
        setDailyMetrics(prev => ({ ...prev, highRiskEvents: prev.highRiskEvents + 1 }));
      } else if (kitchenStatus === "safe") {
        appendLog(`ALERT_SYS: System returned to SAFE state`);
      }
      setPrevStatus(kitchenStatus);
    }
  }, [kitchenStatus, prevStatus, appendLog]);

  const addHistory = (event: string, status: KitchenStatus) => {
    setActivityHistory((h) => [
      { id: Date.now().toString(), time: getShortTimeString(), event, status },
      ...h.slice(0, 19),
    ]);
  };

  const toggleStove = async () => {
    setIsActionLoading(true);
    appendLog(`IOT_COMMAND: Sending ToggleStove to Smart Plug #1...`);
    
    // Simulate latency
    await new Promise(r => setTimeout(r, 1500));
    
    setStoveOn((on) => {
      const newState = !on;
      appendLog(`IOT_COMMAND_SUCCESS: Stove is now ${newState ? 'ON' : 'OFF'}`);
      if (newState) {
        setStoveActiveSeconds(0);
        addHistory("Stove Activated", "safe");
      } else {
        addHistory("Stove Deactivated", "safe");
      }
      return newState;
    });
    setIsActionLoading(false);
  };

  const simulateEmergencyAction = async (actionId: string) => {
    setIsActionLoading(true);
    appendLog(`EMERGENCY_SYS: Executing action [${actionId.toUpperCase()}]...`);
    
    // Simulate latency
    await new Promise(r => setTimeout(r, 1500));
    
    if (actionId === "notify") {
       setDailyMetrics(prev => ({ ...prev, alertsSent: prev.alertsSent + 1 }));
    }
    
    appendLog(`EMERGENCY_SYS: Action [${actionId.toUpperCase()}] executed successfully.`);
    addHistory(`Emergency: ${actionId}`, "safe");
    setIsActionLoading(false);
  };

  const simulateMotion = useCallback(() => {
    setMotionDetected(true);
    setLastMotionSeconds(0);
    addHistory("Motion Detected", "safe");
    appendLog(`SENSOR_MOTION: Human presence detected`);
    setTimeout(() => {
      setMotionDetected(false);
      appendLog(`SENSOR_MOTION: Area clear`);
    }, 8000);
  }, [appendLog]);

  const triggerScenario = useCallback((type: "fire" | "idle") => {
    appendLog(`SYS_ADMIN: Manual scenario trigger [${type.toUpperCase()}] executed.`);
    if (type === "fire") {
      setStoveOn(true);
      setStoveActiveSeconds(26 * 60);
      setTemperature(98.5);
      setSmokeValue(85.2);
      setGasValue(245.0); // Spike gas
    } else {
      setStoveOn(false);
      setTemperature(26.1);
      setSmokeValue(5.0);
      setGasValue(0.0);
      setAlertVisible(false);
    }
  }, [appendLog]);

  const dismissAlert = useCallback(() => setAlertVisible(false), []);

  return {
    kitchenStatus,
    stoveOn,
    stoveActiveMinutes,
    temperature,
    motionDetected,
    lastMotionMinutes,
    smokeLevel,
    smokeValue,
    gasValue,
    aiInsight,
    dailyMetrics,
    activityHistory,
    systemLogs,
    tempHistory,
    alertVisible,
    alertMessage,
    cameraOverlays,
    isActionLoading,
    toggleStove,
    simulateMotion,
    dismissAlert,
    triggerScenario,
    simulateEmergencyAction
  };
}
