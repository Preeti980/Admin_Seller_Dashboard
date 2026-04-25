"use client";

import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

const tabs = ["Profile", "Store", "Notifications", "Payment", "Security", "API"];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("Profile");

  return (
    <DashboardLayout activeHref="/settings">
      <div className="px-6 py-5">
        <div className="mb-5">
          <div className="flex items-center gap-1.5 text-[12px] text-text-muted mb-1.5">
            <a href="/" className="text-accent">Home</a><span>›</span><span>Settings</span>
          </div>
          <h1 className="font-display text-[20px] font-bold text-white">Settings</h1>
          <p className="text-[13px] text-text-muted mt-0.5">Manage your account and store preferences</p>
        </div>

        <div className="grid grid-cols-[200px_1fr] gap-5">
          {/* Sidebar tabs */}
          <div className="panel h-fit">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-[13px] transition-all mb-0.5 ${activeTab === tab ? "bg-accent/15 text-accent font-medium" : "text-text-muted hover:text-text-primary hover:bg-bg-card2"}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="panel">
            {activeTab === "Profile" && (
              <div>
                <div className="font-display text-sm font-semibold text-white mb-5">Profile Settings</div>
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center text-xl font-bold text-white">JS</div>
                  <div>
                    <div className="text-sm font-medium text-text-primary mb-1">Priti Seller</div>
                    <div className="text-[12px] text-text-muted mb-2">Pro Seller · Gold Level</div>
                    <button className="btn-sm text-[11px]">📷 Change Photo</button>
                  </div>
                </div>
                <div className="space-y-4">
                  {[
                    { label: "Full Name", value: "Priti Seller", type: "text" },
                    { label: "Email Address", value: "Priti@sellerhub.com", type: "email" },
                    { label: "Phone Number", value: "+1 (555) 012-3456", type: "tel" },
                    { label: "Location", value: "New York, United States", type: "text" },
                  ].map((field) => (
                    <div key={field.label}>
                      <label className="block text-[12px] text-text-muted mb-1.5">{field.label}</label>
                      <input
                        type={field.type}
                        defaultValue={field.value}
                        className="w-full bg-bg-primary border border-border rounded-lg py-2 px-3 text-[13px] text-text-primary outline-none focus:border-accent transition-colors"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-[12px] text-text-muted mb-1.5">Bio</label>
                    <textarea
                      rows={3}
                      defaultValue="Passionate entrepreneur selling high-quality tech and lifestyle products."
                      className="w-full bg-bg-primary border border-border rounded-lg py-2 px-3 text-[13px] text-text-primary outline-none focus:border-accent transition-colors resize-none"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button className="btn-sm">Cancel</button>
                    <button className="btn-sm btn-primary">Save Changes</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "Notifications" && (
              <div>
                <div className="font-display text-sm font-semibold text-white mb-5">Notification Preferences</div>
                <div className="space-y-4">
                  {[
                    { label: "New Orders", desc: "Get notified when you receive a new order", enabled: true },
                    { label: "Order Shipped", desc: "Notifications when orders are dispatched", enabled: true },
                    { label: "Low Stock Alerts", desc: "Alert when product stock falls below threshold", enabled: true },
                    { label: "Customer Reviews", desc: "Notifications for new reviews", enabled: false },
                    { label: "Payout Completed", desc: "When your payout is processed successfully", enabled: true },
                    { label: "Promotions & Tips", desc: "Marketing tips and platform updates", enabled: false },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-3 border-b border-border/50 last:border-b-0">
                      <div>
                        <div className="text-[13px] font-medium text-text-primary">{item.label}</div>
                        <div className="text-[12px] text-text-muted mt-0.5">{item.desc}</div>
                      </div>
                      <div className={`w-10 h-5 rounded-full cursor-pointer transition-all relative ${item.enabled ? "bg-accent" : "bg-border"}`}>
                        <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${item.enabled ? "right-0.5" : "left-0.5"}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab !== "Profile" && activeTab !== "Notifications" && (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="text-4xl mb-3">⚙️</div>
                <div className="font-display text-sm font-semibold text-white mb-1">{activeTab} Settings</div>
                <div className="text-[13px] text-text-muted">Configure your {activeTab.toLowerCase()} settings here.</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
