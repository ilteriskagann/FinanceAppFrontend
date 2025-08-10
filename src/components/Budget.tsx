import React from "react";
import {
  PiggyBank,
  Target,
  AlertTriangle,
  CheckCircle,
  Plus,
  Edit,
  Trash2,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Transaction, BudgetItem } from "../types/finance";
import BudgetForm from "./BudgetForm";
import { formatCurrency } from "../utils/currency";

interface BudgetProps {
  transactions: Transaction[];
  budgetItems: BudgetItem[];
  addBudgetItem: (budgetItem: Omit<BudgetItem, "id" | "spent">) => void;
  updateBudgetItem: (id: string, updates: Partial<BudgetItem>) => void;
  deleteBudgetItem: (id: string) => void;
}

export default function Budget({
  transactions,
  budgetItems,
  addBudgetItem,
  updateBudgetItem,
  deleteBudgetItem,
}: BudgetProps) {
  const [showAddForm, setShowAddForm] = React.useState(false);
  const [editingBudgetItem, setEditingBudgetItem] =
    React.useState<BudgetItem | null>(null);

  const totalAllocated = budgetItems.reduce(
    (sum, item) => sum + item.allocated,
    0
  );
  const totalSpent = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  const remaining = totalAllocated - totalSpent;

  // Calculate actual spending by category
  const categorySpending = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);

  // Update budget items with actual spending
  const updatedBudgetItems = budgetItems.map((item) => ({
    ...item,
    spent: categorySpending[item.category] || 0,
  }));

  const getBudgetStatus = (allocated: number, spent: number) => {
    const percentage = (spent / allocated) * 100;
    if (percentage >= 90) return "danger";
    if (percentage >= 75) return "warning";
    return "good";
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "danger":
        return AlertTriangle;
      case "warning":
        return Target;
      default:
        return CheckCircle;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "danger":
        return "text-red-600 bg-red-100";
      case "warning":
        return "text-amber-600 bg-amber-100";
      default:
        return "text-green-600 bg-green-100";
    }
  };

  const handleEditBudgetItem = (budgetItem: BudgetItem) => {
    setEditingBudgetItem(budgetItem);
  };

  const handleUpdateBudgetItem = (
    budgetData: Omit<BudgetItem, "id" | "spent">
  ) => {
    if (editingBudgetItem) {
      updateBudgetItem(editingBudgetItem.id, budgetData);
      setEditingBudgetItem(null);
    }
  };

  const handleDeleteBudgetItem = (id: string) => {
    if (
      window.confirm("Are you sure you want to delete this budget category?")
    ) {
      deleteBudgetItem(id);
    }
  };

  return (
    <div className="space-y-6">
      <BudgetForm
        isOpen={showAddForm}
        onClose={() => setShowAddForm(false)}
        onSubmit={addBudgetItem}
      />

      <BudgetForm
        isOpen={!!editingBudgetItem}
        onClose={() => setEditingBudgetItem(null)}
        onSubmit={handleUpdateBudgetItem}
        budgetItem={editingBudgetItem || undefined}
      />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Budget Planning</h1>
          <p className="text-gray-600 mt-1">
            Monitor and control your spending across categories
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Budget</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Budget</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">
                {formatCurrency(totalAllocated)}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <PiggyBank className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Spent</p>
              <p className="text-2xl font-bold text-red-600 mt-2">
                {formatCurrency(totalSpent)}
              </p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <div className="mt-2">
            <p className="text-sm text-gray-500">
              {((totalSpent / totalAllocated) * 100).toFixed(1)}% of budget used
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Remaining</p>
              <p className="text-2xl font-bold text-green-600 mt-2">
                {formatCurrency(remaining)}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">
          Budget vs Spending
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={updatedBudgetItems}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="category" stroke="#666" />
            <YAxis stroke="#666" />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
            />
            <Bar dataKey="allocated" fill="#e5e7eb" name="Allocated" />
            <Bar dataKey="spent" fill="#3b82f6" name="Spent" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">
          Category Breakdown
        </h3>
        <div className="space-y-4">
          {updatedBudgetItems.map((item) => {
            const percentage = (item.spent / item.allocated) * 100;
            const status = getBudgetStatus(item.allocated, item.spent);
            const StatusIcon = getStatusIcon(status);

            return (
              <div
                key={item.id}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <h4 className="font-semibold text-gray-900">
                      {item.category}
                    </h4>
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center ${getStatusColor(
                        status
                      )}`}
                    >
                      <StatusIcon className="w-3 h-3" />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right mr-4">
                      <p className="font-semibold text-gray-900">
                        {formatCurrency(item.spent)} /{" "}
                        {formatCurrency(item.allocated)}
                      </p>
                      <p className="text-sm text-gray-600">
                        {percentage.toFixed(1)}% used
                      </p>
                    </div>
                    <button
                      onClick={() => handleEditBudgetItem(item)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-blue-100 text-blue-600 transition-colors"
                      title="Edit budget"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteBudgetItem(item.id)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-100 text-red-600 transition-colors"
                      title="Delete budget"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="h-3 rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.min(percentage, 100)}%`,
                        backgroundColor: item.color,
                      }}
                    ></div>
                  </div>
                </div>

                <div className="flex justify-between mt-2 text-sm text-gray-600">
                  <span>
                    Remaining: {formatCurrency(item.allocated - item.spent)}
                  </span>
                  <span>
                    {status === "danger"
                      ? "Over budget!"
                      : status === "warning"
                      ? "Close to limit"
                      : "On track"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
