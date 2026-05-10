"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDashboardSimulation } from "@/hooks/useDashboardSimulation";
import Header from "@/components/dashboard/header";
import CameraFeed from "@/components/dashboard/camera-feed";
import StatusWidgets from "@/components/dashboard/status-widgets";
import AIAnalysis from "@/components/dashboard/ai-analysis";
import EmergencyActions from "@/components/dashboard/emergency-actions";
import ActivityHistory from "@/components/dashboard/activity-history";
import SystemLogs from "@/components/dashboard/system-logs";
import DailyReport from "@/components/dashboard/daily-report";
import DemoControls from "@/components/dashboard/demo-controls";
import AlertToast from "@/components/dashboard/alert-toast";
import HistoryPage from "@/components/dashboard/history-page";
import SettingsPage from "@/components/dashboard/settings-page";
import GlassCard from "@/components/ui/glass-card";
import StatusKitchen from "@/components/dashboard/status-kitchen";

type Tab = "dashboard" | "history" | "settings";

export default function DashboardClient() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const state = useDashboardSimulation();

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#FDFCFB]">
      {/* Soft background blobs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-[#1FBF62]/12 blur-3xl" />
        <div className="absolute top-1/2 -left-48 w-[500px] h-[500px] rounded-full bg-[#F39D11]/10 blur-3xl" />
        <div className="absolute -bottom-24 right-1/3 w-[400px] h-[400px] rounded-full bg-[#1FBF62]/8 blur-3xl" />
      </div>

      {/* Alert Toast */}
      <AlertToast
        visible={state.alertVisible}
        message={state.alertMessage}
        onDismiss={state.dismissAlert}
      />

      {/* Demo Controls */}
      <DemoControls 
        onTriggerFire={() => state.triggerScenario("fire")}
        onTriggerIdle={() => state.triggerScenario("idle")}
      />

      {/* Main Content */}
      <div className="relative z-10 min-h-screen p-6 lg:p-8 max-w-[1400px] mx-auto">
        <Header
          activeTab={activeTab}
          onTabChange={setActiveTab}
          hasAlert={state.alertVisible}
        />

        <AnimatePresence mode="wait">
          {activeTab === "dashboard" && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-4"
            >
              {/* Full Width Top Widget */}
              <StatusKitchen status={state.kitchenStatus} riskFactors={state.aiInsight.factors} />

              {/* Main Grid Layout */}
              <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6">
                
                {/* Left Column (Main Focus) */}
                <div className="flex flex-col gap-6">
                  {/* Camera Feed */}
                  <CameraFeed
                    overlays={state.cameraOverlays}
                    kitchenStatus={state.kitchenStatus}
                    motionDetected={state.motionDetected}
                    stoveOn={state.stoveOn}
                  />

                  {/* AI Analysis (Wide) */}
                  <AIAnalysis insight={state.aiInsight} />

                  {/* Daily Report & Emergency Actions */}
                  <div className="flex flex-col gap-6">
                    <DailyReport metrics={state.dailyMetrics} />
                    <EmergencyActionsInline 
                      isActionLoading={state.isActionLoading}
                      onTriggerAction={state.simulateEmergencyAction}
                    />
                  </div>

                  {/* Activity History */}
                  <ActivityHistory events={state.activityHistory} />
                </div>

                {/* Right Column (Sensor Stack) */}
                <div className="flex flex-col gap-4">
                  <StatusWidgets
                    stoveOn={state.stoveOn}
                    stoveActiveMinutes={state.stoveActiveMinutes}
                    temperature={state.temperature}
                    smokeLevel={state.smokeLevel}
                    smokeValue={state.smokeValue}
                    gasValue={state.gasValue}
                    tempHistory={state.tempHistory}
                    isActionLoading={state.isActionLoading}
                    onToggleStove={state.toggleStove}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "history" && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <HistoryPage events={state.activityHistory} />
            </motion.div>
          )}

          {activeTab === "settings" && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <SettingsPage />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// --- Inline compact widgets for bottom row ---



function EmergencyActionsInline({ 
  isActionLoading, 
  onTriggerAction 
}: { 
  isActionLoading: boolean; 
  onTriggerAction: (id: string) => void;
}) {
  return <EmergencyActions isActionLoading={isActionLoading} onTriggerAction={onTriggerAction} />;
}
