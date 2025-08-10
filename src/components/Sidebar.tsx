import React from "react";
import {
  LayoutDashboard,
  TrendingUp,
  CreditCard,
  PiggyBank,
  Calendar,
} from "lucide-react";
import { LiraIcon } from "./icons/LiraIcon";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "income", label: "Income & Outcome", icon: TrendingUp },
  { id: "expenses", label: "Expenses", icon: CreditCard },
  { id: "budget", label: "Budget Planning", icon: PiggyBank },
  { id: "future", label: "Future Planning", icon: Calendar },
];

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <div className="w-64 bg-white shadow-lg h-full flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <LiraIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">FinancePro</h1>
            <p className="text-sm text-gray-600">Smart Finance Management</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 pt-6">
        <ul className="space-y-2 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-left transition-all duration-200 ${
                    activeTab === item.id
                      ? "bg-blue-50 text-blue-700 border-l-4 border-blue-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-4 text-white">
          <h3 className="font-semibold text-sm">Need Help?</h3>
          <p className="text-xs text-blue-100 mt-1">Check our financial tips</p>
        </div>
      </div>
    </div>
  );
}
