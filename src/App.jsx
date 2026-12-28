```react
import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Home,
  History,
  PieChart as PieChartIcon,
  Wallet,
  Plus,
  Sun,
  Moon,
  Eye,
  EyeOff,
  Search,
  Filter,
  ArrowUpRight,
  ArrowDownLeft,
  ArrowLeftRight,
  Utensils,
  Car,
  Home as HomeIcon,
  Receipt,
  ShoppingBag,
  Gamepad2,
  HeartPulse,
  GraduationCap,
  MoreHorizontal,
  Briefcase,
  Gift,
  TrendingUp,
  Coins,
  X,
  Trash2,
  Download,
  Upload,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Calendar,
  CreditCard,
  Banknote,
  Smartphone,
  PiggyBank,
  Edit3
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';

// --- CẤU HÌNH DANH MỤC & MÀU SẮC ---
const EXPENSE_CATEGORIES = [
  { id: 'food', name: 'Ăn uống', icon: 'Utensils', color: '#f97316', bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-600 dark:text-orange-400' },
  { id: 'transport', name: 'Di chuyển', icon: 'Car', color: '#3b82f6', bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-600 dark:text-blue-400' },
  { id: 'housing', name: 'Nhà cửa', icon: 'HomeIcon', color: '#8b5cf6', bg: 'bg-violet-100 dark:bg-violet-900/30', text: 'text-violet-600 dark:text-violet-400' },
  { id: 'bills', name: 'Hóa đơn', icon: 'Receipt', color: '#ef4444', bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-600 dark:text-red-400' },
  { id: 'shopping', name: 'Mua sắm', icon: 'ShoppingBag', color: '#ec4899', bg: 'bg-pink-100 dark:bg-pink-900/30', text: 'text-pink-600 dark:text-pink-400' },
  { id: 'entertainment', name: 'Giải trí', icon: 'Gamepad2', color: '#14b8a6', bg: 'bg-teal-100 dark:bg-teal-900/30', text: 'text-teal-600 dark:text-teal-400' },
  { id: 'health', name: 'Sức khỏe', icon: 'HeartPulse', color: '#f43f5e', bg: 'bg-rose-100 dark:bg-rose-900/30', text: 'text-rose-600 dark:text-rose-400' },
  { id: 'education', name: 'Giáo dục', icon: 'GraduationCap', color: '#6366f1', bg: 'bg-indigo-100 dark:bg-indigo-900/30', text: 'text-indigo-600 dark:text-indigo-400' },
  { id: 'other_expense', name: 'Khác', icon: 'MoreHorizontal', color: '#64748b', bg: 'bg-slate-100 dark:bg-slate-800', text: 'text-slate-600 dark:text-slate-400' },
];

const INCOME_CATEGORIES = [
  { id: 'salary', name: 'Lương', icon: 'Briefcase', color: '#10b981', bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-600 dark:text-emerald-400' },
  { id: 'bonus', name: 'Thưởng', icon: 'Gift', color: '#f59e0b', bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-600 dark:text-amber-400' },
  { id: 'investment', name: 'Đầu tư', icon: 'TrendingUp', color: '#06b6d4', bg: 'bg-cyan-100 dark:bg-cyan-900/30', text: 'text-cyan-600 dark:text-cyan-400' },
  { id: 'allowance', name: 'Phụ cấp', icon: 'Coins', color: '#84cc16', bg: 'bg-lime-100 dark:bg-lime-900/30', text: 'text-lime-600 dark:text-lime-400' },
  { id: 'other_income', name: 'Khác', icon: 'MoreHorizontal', color: '#64748b', bg: 'bg-slate-100 dark:bg-slate-800', text: 'text-slate-600 dark:text-slate-400' },
];

const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

const ICON_MAP = {
  Utensils, Car, HomeIcon, Receipt, ShoppingBag, Gamepad2, HeartPulse, GraduationCap,
  MoreHorizontal, Briefcase, Gift, TrendingUp, Coins, ArrowLeftRight, CreditCard,
  Banknote, Smartphone, PiggyBank
};

const QUICK_AMOUNTS = [
  { label: '10k', value: 10000 },
  { label: '20k', value: 20000 },
  { label: '50k', value: 50000 },
  { label: '100k', value: 100000 },
  { label: '200k', value: 200000 },
  { label: '500k', value: 500000 },
  { label: '1tr', value: 1000000 },
];

const INITIAL_WALLETS = [
  { id: 'w_cash', name: 'Tiền mặt', initialBalance: 2500000, icon: 'Banknote', color: 'from-emerald-500 to-teal-600' },
  { id: 'w_bank', name: 'Vietcombank', initialBalance: 18500000, icon: 'CreditCard', color: 'from-blue-600 to-indigo-700' },
  { id: 'w_momo', name: 'Ví MoMo', initialBalance: 1200000, icon: 'Smartphone', color: 'from-pink-500 to-rose-600' },
  { id: 'w_saving', name: 'Quỹ tiết kiệm', initialBalance: 35000000, icon: 'PiggyBank', color: 'from-violet-500 to-purple-700' },
];

const INITIAL_BUDGETS = {
  total: 12000000,
  categories: {
    food: 4000000,
    transport: 1200000,
    shopping: 2000000,
    bills: 1800000,
    entertainment: 1000000,
  }
};

// Hàm sinh dữ liệu mẫu thực tế theo tháng hiện tại
const generateMockTransactions = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();

  const makeDate = (monthOffset, day, hour = 12, minute = 0) => {
    const d = new Date(y, m + monthOffset, day, hour, minute);
    return d.toISOString();
  };

  return [
    // Tháng hiện tại
    { id: 't1', type: 'income', amount: 18500000, categoryId: 'salary', walletId: 'w_bank', date: makeDate(0, 1, 9, 0), note: 'Lương tháng này' },
    { id: 't2', type: 'expense', amount: 45000, categoryId: 'food', walletId: 'w_cash', date: makeDate(0, Math.min(now.getDate(), 28), 8, 15), note: 'Phở bò tái chín + trà đá' },
    { id: 't3', type: 'expense', amount: 35000, categoryId: 'food', walletId: 'w_momo', date: makeDate(0, Math.min(now.getDate(), 28), 10, 30), note: 'Cà phê sữa đá Highland' },
    { id: 't4', type: 'expense', amount: 120000, categoryId: 'transport', walletId: 'w_cash', date: makeDate(0, Math.max(1, now.getDate() - 1), 17, 45), note: 'Đổ xăng đầy bình' },
    { id: 't5', type: 'expense', amount: 55000, categoryId: 'food', walletId: 'w_momo', date: makeDate(0, Math.max(1, now.getDate() - 1), 12, 10), note: 'Cơm trưa văn phòng' },
    { id: 't6', type: 'transfer', amount: 5000000, categoryId: 'transfer', walletId: 'w_bank', toWalletId: 'w_saving', date: makeDate(0, Math.max(1, now.getDate() - 2), 14, 0), note: 'Trích tiền tiết kiệm định kỳ' },
    { id: 't7', type: 'expense', amount: 850000, categoryId: 'bills', walletId: 'w_bank', date: makeDate(0, Math.max(1, now.getDate() - 3), 20, 0), note: 'Tiền điện & Internet tháng' },
    { id: 't8', type: 'expense', amount: 650000, categoryId: 'shopping', walletId: 'w_bank', date: makeDate(0, Math.max(1, now.getDate() - 4), 19, 30), note: 'Mua áo sơ mi Uniqlo' },
    { id: 't9', type: 'expense', amount: 320000, categoryId: 'entertainment', walletId: 'w_momo', date: makeDate(0, Math.max(1, now.getDate() - 5), 21, 0), note: 'Vé xem phim CGV cuối tuần' },
    { id: 't10', type: 'income', amount: 2500000, categoryId: 'bonus', walletId: 'w_bank', date: makeDate(0, Math.max(1, now.getDate() - 6), 15, 0), note: 'Thưởng dự án hoàn thành sớm' },
    { id: 't11', type: 'expense', amount: 3500000, categoryId: 'housing', walletId: 'w_bank', date: makeDate(0, 5, 10, 0), note: 'Tiền thuê phòng trọ' },

    // Tháng -1
    { id: 't_m1_1', type: 'income', amount: 18500000, categoryId: 'salary', walletId: 'w_bank', date: makeDate(-1, 1, 9, 0), note: 'Lương tháng trước' },
    { id: 't_m1_2', type: 'expense', amount: 3500000, categoryId: 'housing', walletId: 'w_bank', date: makeDate(-1, 5, 10, 0), note: 'Tiền thuê phòng' },
    { id: 't_m1_3', type: 'expense', amount: 3200000, categoryId: 'food', walletId: 'w_cash', date: makeDate(-1, 12, 12, 0), note: 'Ăn uống cả tháng' },
    { id: 't_m1_4', type: 'expense', amount: 1800000, categoryId: 'shopping', walletId: 'w_bank', date: makeDate(-1, 18, 19, 0), note: 'Mua giày chạy bộ' },
    { id: 't_m1_5', type: 'expense', amount: 920000, categoryId: 'bills', walletId: 'w_bank', date: makeDate(-1, 20, 14, 0), note: 'Điện nước + 4G' },

    // Tháng -2
    { id: 't_m2_1', type: 'income', amount: 17500000, categoryId: 'salary', walletId: 'w_bank', date: makeDate(-2, 1, 9, 0), note: 'Lương tháng' },
    { id: 't_m2_2', type: 'expense', amount: 3500000, categoryId: 'housing', walletId: 'w_bank', date: makeDate(-2, 5, 10, 0), note: 'Tiền thuê nhà' },
    { id: 't_m2_3', type: 'expense', amount: 2800000, categoryId: 'food', walletId: 'w_cash', date: makeDate(-2, 15, 12, 0), note: 'Chi phí ăn uống' },
    { id: 't_m2_4', type: 'expense', amount: 1200000, categoryId: 'health', walletId: 'w_momo', date: makeDate(-2, 22, 16, 0), note: 'Khám sức khỏe định kỳ' },

    // Tháng -3
    { id: 't_m3_1', type: 'income', amount: 18000000, categoryId: 'salary', walletId: 'w_bank', date: makeDate(-3, 1, 9, 0), note: 'Lương tháng' },
    { id: 't_m3_2', type: 'expense', amount: 3500000, categoryId: 'housing', walletId: 'w_bank', date: makeDate(-3, 5, 10, 0), note: 'Tiền thuê nhà' },
    { id: 't_m3_3', type: 'expense', amount: 4100000, categoryId: 'food', walletId: 'w_momo', date: makeDate(-3, 14, 19, 0), note: 'Tiệc sinh nhật bạn bè' },
    { id: 't_m3_4', type: 'expense', amount: 850000, categoryId: 'transport', walletId: 'w_cash', date: makeDate(-3, 25, 11, 0), note: 'Bảo dưỡng xe máy' },

    // Tháng -4
    { id: 't_m4_1', type: 'income', amount: 17500000, categoryId: 'salary', walletId: 'w_bank', date: makeDate(-4, 1, 9, 0), note: 'Lương tháng' },
    { id: 't_m4_2', type: 'expense', amount: 3500000, categoryId: 'housing', walletId: 'w_bank', date: makeDate(-4, 5, 10, 0), note: 'Tiền nhà' },
    { id: 't_m4_3', type: 'expense', amount: 2600000, categoryId: 'food', walletId: 'w_cash', date: makeDate(-4, 18, 12, 0), note: 'Ăn uống sinh hoạt' },
    { id: 't_m4_4', type: 'income', amount: 1500000, categoryId: 'investment', walletId: 'w_bank', date: makeDate(-4, 24, 10, 0), note: 'Cổ tức chứng khoán' },

    // Tháng -5
    { id: 't_m5_1', type: 'income', amount: 17000000, categoryId: 'salary', walletId: 'w_bank', date: makeDate(-5, 1, 9, 0), note: 'Lương tháng' },
    { id: 't_m5_2', type: 'expense', amount: 3500000, categoryId: 'housing', walletId: 'w_bank', date: makeDate(-5, 5, 10, 0), note: 'Tiền nhà' },
    { id: 't_m5_3', type: 'expense', amount: 3900000, categoryId: 'education', walletId: 'w_bank', date: makeDate(-5, 10, 14, 0), note: 'Khóa học lập trình online' },
    { id: 't_m5_4', type: 'expense', amount: 2100000, categoryId: 'food', walletId: 'w_cash', date: makeDate(-5, 20, 18, 0), note: 'Ăn uống' },
  ];
};

// --- TIỆN ÍCH ĐỊNH DẠNG ---
const formatVND = (amount, hide = false) => {
  if (hide) return '•••••• đ';
  return new Intl.NumberFormat('vi-VN').format(Math.round(amount || 0)) + ' đ';
};

const formatInputNumber = (val) => {
  const digits = String(val).replace(/\D/g, '');
  if (!digits) return '';
  return new Intl.NumberFormat('vi-VN').format(parseInt(digits, 10));
};

const parseInputNumber = (str) => {
  const digits = String(str).replace(/\D/g, '');
  return digits ? parseInt(digits, 10) : 0;
};

const formatDateLabel = (isoString) => {
  const date = new Date(isoString);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) return 'Hôm nay';
  if (date.toDateString() === yesterday.toDateString()) return 'Hôm qua';

  const d = String(date.getDate()).padStart(2, '0');
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const y = date.getFullYear();
  return `${d}/${m}/${y}`;   // ✅ Đúng
};

const formatTime = (isoString) => {
  const date = new Date(isoString);
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
};

const toDateTimeLocalValue = (isoString) => {
  const d = isoString ? new Date(isoString) : new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const CategoryIcon = ({ name, className = 'w-5 h-5' }) => {
  const IconComp = ICON_MAP[name] || MoreHorizontal;
  return <IconComp className={className} />;
};

// --- COMPONENT CHÍNH ---
export default function App() {
  // Quản lý Theme Dark/Light
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('sct_dark_mode');
      return saved ? JSON.parse(saved) : false;
    } catch { return false; }
  });

  // Quản lý Ẩn/Hiện số dư
  const [hideBalance, setHideBalance] = useState(() => {
    try {
      const saved = localStorage.getItem('sct_hide_balance');
      return saved ? JSON.parse(saved) : false;
    } catch { return false; }
  });

  // Dữ liệu cốt lõi
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem('sct_transactions');
      return saved ? JSON.parse(saved) : generateMockTransactions();
    } catch { return generateMockTransactions(); }
  });

  const [wallets, setWallets] = useState(() => {
    try {
      const saved = localStorage.getItem('sct_wallets');
      return saved ? JSON.parse(saved) : INITIAL_WALLETS;
    } catch { return INITIAL_WALLETS; }
  });

  const [budgets, setBudgets] = useState(() => {
    try {
      const saved = localStorage.getItem('sct_budgets');
      return saved ? JSON.parse(saved) : INITIAL_BUDGETS;
    } catch { return INITIAL_BUDGETS; }
  });

  // Điều hướng & Modal
  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard | history | analytics | wallets
  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [editingWallet, setEditingWallet] = useState(null);
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);

  // Toast thông báo
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2800);
  };

  // Lưu vào localStorage
  useEffect(() => {
    localStorage.setItem('sct_dark_mode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('sct_hide_balance', JSON.stringify(hideBalance));
  }, [hideBalance]);

  useEffect(() => {
    localStorage.setItem('sct_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('sct_wallets', JSON.stringify(wallets));
  }, [wallets]);

  useEffect(() => {
    localStorage.setItem('sct_budgets', JSON.stringify(budgets));
  }, [budgets]);

  // Thêm các thẻ meta chuẩn PWA
  useEffect(() => {
    document.title = 'Sổ Chi Tiêu - Quản lý tài chính cá nhân';
    const setMeta = (name, content) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.name = name;
        document.head.appendChild(el);
      }
      el.content = content;
    };
    setMeta('theme-color', darkMode ? '#0f172a' : '#10b981');
    setMeta('apple-mobile-web-app-capable', 'yes');
    setMeta('apple-mobile-web-app-status-bar-style', darkMode ? 'black-translucent' : 'default');
    setMeta('apple-mobile-web-app-title', 'Sổ Chi Tiêu');
  }, [darkMode]);

  // Tính toán số dư từng ví tự động
  const walletsWithBalance = useMemo(() => {
    return wallets.map(w => {
      let bal = Number(w.initialBalance) || 0;
      transactions.forEach(t => {
        if (t.type === 'income' && t.walletId === w.id) bal += Number(t.amount);
        if (t.type === 'expense' && t.walletId === w.id) bal -= Number(t.amount);
        if (t.type === 'transfer') {
          if (t.walletId === w.id) bal -= Number(t.amount);
          if (t.toWalletId === w.id) bal += Number(t.amount);
        }
      });
      return { ...w, currentBalance: bal };
    });
  }, [wallets, transactions]);

  const totalBalance = useMemo(
    () => walletsWithBalance.reduce((sum, w) => sum + w.currentBalance, 0),
    [walletsWithBalance]
  );

  // Tháng hiện tại cho Dashboard
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const currentMonthStats = useMemo(() => {
    let income = 0;
    let expense = 0;
    const byCategory = {};

    transactions.forEach(t => {
      const d = new Date(t.date);
      if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
        if (t.type === 'income') income += Number(t.amount);
        if (t.type === 'expense') {
          expense += Number(t.amount);
          byCategory[t.categoryId] = (byCategory[t.categoryId] || 0) + Number(t.amount);
        }
      }
    });

    return { income, expense, net: income - expense, byCategory };
  }, [transactions, currentMonth, currentYear]);

  // Mở modal thêm / sửa giao dịch
  const openAddTx = () => {
    setEditingTx(null);
    setIsTxModalOpen(true);
  };

  const openEditTx = (tx) => {
    setEditingTx(tx);
    setIsTxModalOpen(true);
  };

  const handleSaveTx = (txData) => {
    if (editingTx) {
      setTransactions(prev => prev.map(t => t.id === editingTx.id ? { ...txData, id: editingTx.id } : t));
      showToast('Đã cập nhật giao dịch');
    } else {
      const newTx = { ...txData, id: 'tx_' + Date.now() };
      setTransactions(prev => [newTx, ...prev]);
      showToast('Đã thêm giao dịch mới');
    }
    setIsTxModalOpen(false);
    setEditingTx(null);
  };

  const handleDeleteTx = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
    showToast('Đã xóa giao dịch', 'info');
    setIsTxModalOpen(false);
    setEditingTx(null);
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-200 dark:bg-slate-950 flex justify-center transition-colors duration-300 font-sans">
        {/* Khung điện thoại chuẩn Mobile-first (căn giữa trên Desktop) */}
        <div className="w-full max-w-md min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 relative shadow-2xl flex flex-col overflow-x-hidden">
          
          {/* Toast Thông báo */}
          {toast && (
            <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-[380px] animate-bounce-short">
              <div className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-lg text-sm font-medium backdrop-blur-md ${
                toast.type === 'error'
                  ? 'bg-rose-600/95 text-white'
                  : toast.type === 'info'
                    ? 'bg-slate-800/95 text-white dark:bg-slate-700'
                    : 'bg-emerald-600/95 text-white'
              }`}>
                {toast.type === 'error' ? <AlertCircle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 shrink-0" />}
                <span>{toast.message}</span>
              </div>
            </div>
          )}

          {/* NỘI DUNG TỪNG MÀN HÌNH */}
          <main className="flex-1 pb-24">
            {activeTab === 'dashboard' && (
              <DashboardScreen
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                hideBalance={hideBalance}
                setHideBalance={setHideBalance}
                totalBalance={totalBalance}
                currentMonthStats={currentMonthStats}
                budgets={budgets}
                transactions={transactions}
                wallets={wallets}
                onEditTx={openEditTx}
                onViewAll={() => setActiveTab('history')}
              />
            )}

            {activeTab === 'history' && (
              <HistoryScreen
                transactions={transactions}
                wallets={wallets}
                hideBalance={hideBalance}
                onEditTx={openEditTx}
              />
            )}

            {activeTab === 'analytics' && (
              <AnalyticsScreen
                transactions={transactions}
                hideBalance={hideBalance}
                darkMode={darkMode}
              />
            )}

            {activeTab === 'wallets' && (
              <WalletsSettingsScreen
                walletsWithBalance={walletsWithBalance}
                budgets={budgets}
                currentMonthStats={currentMonthStats}
                hideBalance={hideBalance}
                transactions={transactions}
                onAddWallet={() => { setEditingWallet(null); setIsWalletModalOpen(true); }}
                onEditWallet={(w) => { setEditingWallet(w); setIsWalletModalOpen(true); }}
                onOpenBudget={() => setIsBudgetModalOpen(true)}
                onImportData={(data) => {
                  if (data.transactions) setTransactions(data.transactions);
                  if (data.wallets) setWallets(data.wallets);
                  if (data.budgets) setBudgets(data.budgets);
                  showToast('Đã nhập dữ liệu thành công');
                }}
                onResetMock={() => {
                  setTransactions(generateMockTransactions());
                  setWallets(INITIAL_WALLETS);
                  setBudgets(INITIAL_BUDGETS);
                  showToast('Đã khôi phục dữ liệu mẫu');
                }}
                showToast={showToast}
              />
            )}
          </main>

          {/* THANH ĐIỀU HƯỚNG DƯỚI (Bottom Navigation Bar) + FAB */}
          <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-40 px-3 pb-3 pt-1">
            <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl border border-slate-200/80 dark:border-slate-700/80 rounded-3xl shadow-xl shadow-slate-900/10 px-2 py-2 flex items-center justify-around relative">
              <NavButton
                active={activeTab === 'dashboard'}
                onClick={() => setActiveTab('dashboard')}
                icon={Home}
                label="Tổng quan"
              />
              <NavButton
                active={activeTab === 'history'}
                onClick={() => setActiveTab('history')}
                icon={History}
                label="Lịch sử"
              />

              {/* Nút FAB (+) Nổi ở chính giữa */}
              <div className="w-16 flex justify-center">
                <button
                  onClick={openAddTx}
                  aria-label="Thêm giao dịch"
                  className="absolute -top-6 w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-lg shadow-emerald-500/40 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform border-4 border-slate-50 dark:border-slate-900"
                >
                  <Plus className="w-7 h-7 stroke-[2.5]" />
                </button>
              </div>

              <NavButton
                active={activeTab === 'analytics'}
                onClick={() => setActiveTab('analytics')}
                icon={PieChartIcon}
                label="Báo cáo"
              />
              <NavButton
                active={activeTab === 'wallets'}
                onClick={() => setActiveTab('wallets')}
                icon={Wallet}
                label="Ví & Cài đặt"
              />
            </div>
          </nav>

          {/* Modal Thêm / Sửa Giao Dịch */}
          {isTxModalOpen && (
            <TransactionModal
              initialData={editingTx}
              wallets={wallets}
              onClose={() => { setIsTxModalOpen(false); setEditingTx(null); }}
              onSave={handleSaveTx}
              onDelete={handleDeleteTx}
              showToast={showToast}
            />
          )}

          {/* Modal Thêm / Sửa Ví */}
          {isWalletModalOpen && (
            <WalletModal
              initialData={editingWallet}
              onClose={() => { setIsWalletModalOpen(false); setEditingWallet(null); }}
              onSave={(walletData) => {
                if (editingWallet) {
                  setWallets(prev => prev.map(w => w.id === editingWallet.id ? { ...walletData, id: editingWallet.id } : w));
                  showToast('Đã cập nhật ví');
                } else {
                  setWallets(prev => [...prev, { ...walletData, id: 'w_' + Date.now() }]);
                  showToast('Đã tạo ví mới');
                }
                setIsWalletModalOpen(false);
                setEditingWallet(null);
              }}
              onDelete={(id) => {
                if (wallets.length <= 1) {
                  showToast('Cần giữ lại ít nhất 1 ví', 'error');
                  return;
                }
                setWallets(prev => prev.filter(w => w.id !== id));
                showToast('Đã xóa ví', 'info');
                setIsWalletModalOpen(false);
                setEditingWallet(null);
              }}
            />
          )}

          {/* Modal Cài đặt Ngân sách */}
          {isBudgetModalOpen && (
            <BudgetModal
              budgets={budgets}
              onClose={() => setIsBudgetModalOpen(false)}
              onSave={(newBudgets) => {
                setBudgets(newBudgets);
                setIsBudgetModalOpen(false);
                showToast('Đã lưu hạn mức ngân sách');
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// --- NÚT NAVIGATION ---
function NavButton({ active, onClick, icon: Icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-16 py-1 rounded-2xl transition-all ${
        active
          ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
          : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
      }`}
    >
      <Icon className={`w-5 h-5 mb-0.5 transition-transform ${active ? 'scale-110' : ''}`} />
      <span className="text-[10px] tracking-tight">{label}</span>
    </button>
  );
}

// --- MÀN HÌNH 1: TỔNG QUAN (DASHBOARD) ---
function DashboardScreen({
  darkMode, setDarkMode, hideBalance, setHideBalance,
  totalBalance, currentMonthStats, budgets, transactions, wallets, onEditTx, onViewAll
}) {
  const now = new Date();
  const monthLabel = `Tháng ${now.getMonth() + 1}, ${now.getFullYear()}`;
  const greeting = now.getHours() < 12 ? 'Chào buổi sáng' : now.getHours() < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';

  const recentTransactions = useMemo(() => {
    return [...transactions]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 7);
  }, [transactions]);

  const budgetLimit = budgets.total || 1;
  const budgetPercent = Math.min(100, Math.round((currentMonthStats.expense / budgetLimit) * 100));
  const realPercent = Math.round((currentMonthStats.expense / budgetLimit) * 100);

  let budgetColor = 'bg-emerald-500';
  let budgetTextColor = 'text-emerald-600 dark:text-emerald-400';
  let budgetMsg = 'Chi tiêu đang ở mức an toàn.';
  if (realPercent >= 100) {
    budgetColor = 'bg-rose-500';
    budgetTextColor = 'text-rose-600 dark:text-rose-400';
    budgetMsg = 'Đã vượt ngân sách tháng! Hãy cân nhắc chi tiêu.';
  } else if (realPercent >= 80) {
    budgetColor = 'bg-amber-500';
    budgetTextColor = 'text-amber-600 dark:text-amber-400';
    budgetMsg = 'Sắp chạm ngưỡng ngân sách, chú ý tiết kiệm nhé.';
  }

  return (
    <div className="p-4 space-y-5">
      {/* Header */}
      <header className="flex items-center justify-between pt-2">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{greeting} 👋</p>
          <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
            Sổ Chi Tiêu
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300">
              {monthLabel}
            </span>
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setHideBalance(!hideBalance)}
            className="w-9 h-9 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 shadow-sm active:scale-95 transition"
            title={hideBalance ? 'Hiện số dư' : 'Ẩn số dư'}
          >
            {hideBalance ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-9 h-9 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 shadow-sm active:scale-95 transition"
            title="Chuyển giao diện Sáng/Tối"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-500" />}
          </button>
        </div>
      </header>

      {/* Card Số dư chính */}
      <section className="rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 text-white p-5 shadow-lg shadow-emerald-600/20 relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10 blur-xl" />
        <div className="absolute -left-6 -bottom-10 w-28 h-28 rounded-full bg-black/10 blur-xl" />

        <div className="relative z-10">
          <p className="text-xs font-medium text-emerald-100 mb-1">Tổng số dư hiện tại</p>
          <p className="text-3xl font-bold tracking-tight mb-5">{formatVND(totalBalance, hideBalance)}</p>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/20">
            <div>
              <div className="flex items-center gap-1 text-[11px] text-emerald-100 mb-0.5">
                <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-200" />
                <span>Thu nhập</span>
              </div>
              <p className="text-xs font-bold truncate">{formatVND(currentMonthStats.income, hideBalance)}</p>
            </div>
            <div className="border-x border-white/15 px-2">
              <div className="flex items-center gap-1 text-[11px] text-emerald-100 mb-0.5">
                <ArrowUpRight className="w-3.5 h-3.5 text-rose-200" />
                <span>Chi tiêu</span>
              </div>
              <p className="text-xs font-bold truncate">{formatVND(currentMonthStats.expense, hideBalance)}</p>
            </div>
            <div className="pl-1">
              <div className="flex items-center gap-1 text-[11px] text-emerald-100 mb-0.5">
                <Coins className="w-3.5 h-3.5 text-amber-200" />
                <span>Còn lại</span>
              </div>
              <p className="text-xs font-bold truncate">{formatVND(currentMonthStats.net, hideBalance)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Thanh tiến độ Ngân sách tháng */}
      <section className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-100 dark:border-slate-700/70 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold">Ngân sách tháng này</span>
          <span className={`text-sm font-bold ${budgetTextColor}`}>{realPercent}%</span>
        </div>
        <div className="w-full h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden mb-2">
          <div
            className={`h-full rounded-full transition-all duration-500 ${budgetColor}`}
            style={{ width: `${budgetPercent}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Đã chi: <strong className="text-slate-700 dark:text-slate-200">{formatVND(currentMonthStats.expense, hideBalance)}</strong></span>
          <span>Hạn mức: {formatVND(budgets.total, hideBalance)}</span>
        </div>
        <p className={`text-[11px] mt-2 font-medium flex items-center gap-1 ${budgetTextColor}`}>
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          {budgetMsg}
        </p>
      </section>

      {/* Giao dịch gần nhất */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold">Giao dịch gần đây</h2>
          <button
            onClick={onViewAll}
            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Xem tất cả
          </button>
        </div>

        <div className="space-y-2.5">
          {recentTransactions.length === 0 ? (
            <div className="text-center py-8 bg-white dark:bg-slate-800 rounded-3xl border border-dashed border-slate-200 dark:border-slate-700 text-slate-400 text-sm">
              Chưa có giao dịch nào. Bấm dấu + để thêm nhé!
            </div>
          ) : (
            recentTransactions.map(tx => (
              <TransactionItem
                key={tx.id}
                tx={tx}
                wallets={wallets}
                hideBalance={hideBalance}
                onClick={() => onEditTx(tx)}
              />
            ))
          )}
        </div>
      </section>
    </div>
  );
}

// --- ITEM GIAO DỊCH ---
function TransactionItem({ tx, wallets, hideBalance, onClick }) {
  const wallet = wallets.find(w => w.id === tx.walletId);
  const toWallet = wallets.find(w => w.id === tx.toWalletId);
  const cat = ALL_CATEGORIES.find(c => c.id === tx.categoryId);

  const isIncome = tx.type === 'income';
  const isTransfer = tx.type === 'transfer';

  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 active:scale-[0.99] transition-all p-3 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm flex items-center gap-3"
    >
      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
        isTransfer
          ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
          : (cat?.bg || 'bg-slate-100 dark:bg-slate-700') + ' ' + (cat?.text || 'text-slate-600')
      }`}>
        {isTransfer ? <ArrowLeftRight className="w-5 h-5" /> : <CategoryIcon name={cat?.icon} />}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold truncate">
          {tx.note || (isTransfer ? 'Chuyển ví' : cat?.name || 'Giao dịch')}
        </p>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
          {isTransfer
            ? `${wallet?.name || 'Ví'} → ${toWallet?.name || 'Ví'}`
            : `${cat?.name || 'Khác'} • ${wallet?.name || 'Ví'}`} • {formatDateLabel(tx.date)}
        </p>
      </div>

      <div className="text-right shrink-0">
        <p className={`text-sm font-bold ${
          isTransfer
            ? 'text-indigo-600 dark:text-indigo-400'
            : isIncome
              ? 'text-emerald-600 dark:text-emerald-400'
              : 'text-rose-600 dark:text-rose-400'
        }`}>
          {isTransfer ? '' : isIncome ? '+' : '-'}{formatVND(tx.amount, hideBalance)}
        </p>
        <p className="text-[10px] text-slate-400 mt-0.5">{formatTime(tx.date)}</p>
      </div>
    </button>
  );
}

// --- MÀN HÌNH 2: LỊCH SỬ & TÌM KIẾM ---
function HistoryScreen({ transactions, wallets, hideBalance, onEditTx }) {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all'); // all | expense | income | transfer
  const [filterWallet, setFilterWallet] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [monthOffset, setMonthOffset] = useState(0); // 0 = tháng hiện tại

  const selectedDate = new Date();
  selectedDate.setDate(1);
  selectedDate.setMonth(selectedDate.getMonth() + monthOffset);
  const selMonth = selectedDate.getMonth();
  const selYear = selectedDate.getFullYear();

  const filtered = useMemo(() => {
    return transactions
      .filter(t => {
        const d = new Date(t.date);
        if (d.getMonth() !== selMonth || d.getFullYear() !== selYear) return false;
        if (filterType !== 'all' && t.type !== filterType) return false;
        if (filterWallet !== 'all' && t.walletId !== filterWallet && t.toWalletId !== filterWallet) return false;
        if (filterCategory !== 'all' && t.categoryId !== filterCategory) return false;
        if (search.trim()) {
          const q = search.toLowerCase();
          const catName = ALL_CATEGORIES.find(c => c.id === t.categoryId)?.name.toLowerCase() || '';
          if (!(t.note || '').toLowerCase().includes(q) && !catName.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [transactions, selMonth, selYear, filterType, filterWallet, filterCategory, search]);

  // Nhóm theo ngày
  const grouped = useMemo(() => {
    const groups = {};
    filtered.forEach(t => {
      const label = formatDateLabel(t.date);
      if (!groups[label]) {
        groups[label] = { label, items: [], income: 0, expense: 0 };
      }
      groups[label].items.push(t);
      if (t.type === 'income') groups[label].income += Number(t.amount);
      if (t.type === 'expense') groups[label].expense += Number(t.amount);
    });
    return Object.values(groups);
  }, [filtered]);

  return (
    <div className="p-4 space-y-4">
      <header className="pt-2 flex items-center justify-between">
        <h1 className="text-xl font-bold">Lịch sử giao dịch</h1>
        <div className="flex items-center gap-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-2 py-1">
          <button onClick={() => setMonthOffset(m => m - 1)} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-semibold min-w-[76px] text-center">
            Tháng {selMonth + 1}/{selYear}
          </span>
          <button onClick={() => setMonthOffset(m => m + 1)} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Thanh tìm kiếm */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Tìm theo ghi chú, danh mục..."
          className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* Bộ lọc nhanh */}
      <div className="space-y-2">
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {[
            { id: 'all', label: 'Tất cả' },
            { id: 'expense', label: 'Chi tiêu' },
            { id: 'income', label: 'Thu nhập' },
            { id: 'transfer', label: 'Chuyển ví' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setFilterType(item.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                filterType === item.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <select
            value={filterWallet}
            onChange={e => setFilterWallet(e.target.value)}
            className="text-xs px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">Tất cả ví</option>
            {wallets.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
          </select>

          <select
            value={filterCategory}
            onChange={e => setFilterCategory(e.target.value)}
            className="text-xs px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">Tất cả danh mục</option>
            {ALL_CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      </div>

      {/* Danh sách nhóm theo ngày */}
      <div className="space-y-4">
        {grouped.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-3xl border border-dashed border-slate-200 dark:border-slate-700 text-slate-400 text-sm">
            Không tìm thấy giao dịch phù hợp.
          </div>
        ) : (
          grouped.map(group => (
            <div key={group.label} className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{group.label}</span>
                <div className="flex items-center gap-3 text-[11px] font-semibold">
                  {group.income > 0 && <span className="text-emerald-600 dark:text-emerald-400">+{formatVND(group.income, hideBalance)}</span>}
                  {group.expense > 0 && <span className="text-rose-600 dark:text-rose-400">-{formatVND(group.expense, hideBalance)}</span>}
                </div>
              </div>
              <div className="space-y-2">
                {group.items.map(tx => (
                  <TransactionItem
                    key={tx.id}
                    tx={tx}
                    wallets={wallets}
                    hideBalance={hideBalance}
                    onClick={() => onEditTx(tx)}
                  />
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// --- MÀN HÌNH 3: BÁO CÁO & THỐNG KÊ ---
function AnalyticsScreen({ transactions, hideBalance, darkMode }) {
  const [period, setPeriod] = useState('month'); // week | month | year

  const filteredExpenses = useMemo(() => {
    const now = new Date();
    return transactions.filter(t => {
      if (t.type !== 'expense') return false;
      const d = new Date(t.date);
      if (period === 'week') {
        const weekAgo = new Date();
        weekAgo.setDate(now.getDate() - 7);
        return d >= weekAgo && d <= now;
      }
      if (period === 'month') {
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      }
      return d.getFullYear() === now.getFullYear();
    });
  }, [transactions, period]);

  const totalExpense = useMemo(
    () => filteredExpenses.reduce((sum, t) => sum + Number(t.amount), 0),
    [filteredExpenses]
  );

  // Dữ liệu biểu đồ tròn (Donut Chart)
  const pieData = useMemo(() => {
    const map = {};
    filteredExpenses.forEach(t => {
      map[t.categoryId] = (map[t.categoryId] || 0) + Number(t.amount);
    });
    return Object.entries(map)
      .map(([catId, value]) => {
        const cat = EXPENSE_CATEGORIES.find(c => c.id === catId) || { name: 'Khác', color: '#64748b' };
        return {
          name: cat.name,
          value,
          color: cat.color,
          percent: totalExpense > 0 ? Math.round((value / totalExpense) * 100) : 0
        };
      })
      .sort((a, b) => b.value - a.value);
  }, [filteredExpenses, totalExpense]);

  // Dữ liệu biểu đồ cột 6 tháng gần nhất
  const barData = useMemo(() => {
    const now = new Date();
    const result = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const m = d.getMonth();
      const y = d.getFullYear();
      let income = 0;
      let expense = 0;
      transactions.forEach(t => {
        const td = new Date(t.date);
        if (td.getMonth() === m && td.getFullYear() === y) {
          if (t.type === 'income') income += Number(t.amount);
          if (t.type === 'expense') expense += Number(t.amount);
        }
      });
      result.push({
        name: `T${m + 1}`,
        Thu: Math.round(income / 1000000 * 10) / 10, // triệu đồng
        Chi: Math.round(expense / 1000000 * 10) / 10,
      });
    }
    return result;
  }, [transactions]);

  return (
    <div className="p-4 space-y-5">
      <header className="pt-2 flex items-center justify-between">
        <h1 className="text-xl font-bold">Báo cáo & Thống kê</h1>
      </header>

      {/* Chọn kỳ báo cáo */}
      <div className="grid grid-cols-3 bg-slate-200/70 dark:bg-slate-800 p-1 rounded-2xl">
        {[
          { id: 'week', label: '7 ngày' },
          { id: 'month', label: 'Tháng này' },
          { id: 'year', label: 'Năm nay' },
        ].map(p => (
          <button
            key={p.id}
            onClick={() => setPeriod(p.id)}
            className={`py-2 rounded-xl text-xs font-semibold transition ${
              period === p.id
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Biểu đồ tròn phân bổ chi tiêu */}
      <section className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-100 dark:border-slate-700/70 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-bold">Phân bổ chi tiêu</h2>
          <span className="text-xs font-bold text-rose-600 dark:text-rose-400">{formatVND(totalExpense, hideBalance)}</span>
        </div>

        {pieData.length === 0 ? (
          <div className="h-44 flex items-center justify-center text-sm text-slate-400">
            Chưa có dữ liệu chi tiêu trong kỳ này
          </div>
        ) : (
          <>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={76}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val) => formatVND(val, hideBalance)}
                    contentStyle={{
                      borderRadius: '14px',
                      border: 'none',
                      backgroundColor: darkMode ? '#1e293b' : '#ffffff',
                      color: darkMode ? '#f8fafc' : '#0f172a',
                      boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                      fontSize: '12px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2.5 mt-3">
              {pieData.map(item => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 dark:text-slate-400">{formatVND(item.value, hideBalance)}</span>
                    <span className="font-bold w-9 text-right">{item.percent}%</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      {/* Biểu đồ cột Thu vs Chi 6 tháng */}
      <section className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-100 dark:border-slate-700/70 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold">Thu vs. Chi (6 tháng)</h2>
          <span className="text-[10px] text-slate-400">Đơn vị: Triệu đ</span>
        </div>
        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 5, right: 5, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? '#334155' : '#e2e8f0'} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: darkMode ? '#94a3b8' : '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: darkMode ? '#94a3b8' : '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip
                formatter={(val) => `${val} triệu đ`}
                contentStyle={{
                  borderRadius: '14px',
                  border: 'none',
                  backgroundColor: darkMode ? '#1e293b' : '#ffffff',
                  color: darkMode ? '#f8fafc' : '#0f172a',
                  fontSize: '12px'
                }}
              />
              <Bar dataKey="Thu" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={18} />
              <Bar dataKey="Chi" fill="#f43f5e" radius={[6, 6, 0, 0]} maxBarSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-5 mt-2 text-xs">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> Thu nhập</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-rose-500" /> Chi tiêu</span>
        </div>
      </section>
    </div>
  );
}

// --- MÀN HÌNH 4: VÍ, NGÂN SÁCH & CÀI ĐẶT ---
function WalletsSettingsScreen({
  walletsWithBalance, budgets, currentMonthStats, hideBalance, transactions,
  onAddWallet, onEditWallet, onOpenBudget, onImportData, onResetMock, showToast
}) {
  const fileInputRef = useRef(null);

  const exportJSON = () => {
    const data = { transactions, wallets: walletsWithBalance, budgets, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `so-chi-tieu-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã xuất file sao lưu JSON');
  };

  const exportCSV = () => {
    const header = 'Ngày,Loại,Số tiền,Danh mục,Ghi chú\n';
    const rows = transactions.map(t => {
      const cat = ALL_CATEGORIES.find(c => c.id === t.categoryId)?.name || 'Chuyển ví';
      const typeLabel = t.type === 'income' ? 'Thu' : t.type === 'expense' ? 'Chi' : 'Chuyển';
      return `"${t.date}","${typeLabel}",${t.amount},"${cat}","${(t.note || '').replace(/"/g, '""')}"`;
    }).join('\n');
    const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `so-chi-tieu-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã xuất file CSV thành công');
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const json = JSON.parse(ev.target.result);
        onImportData(json);
      } catch {
        showToast('File JSON không hợp lệ', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="p-4 space-y-5">
      <header className="pt-2 flex items-center justify-between">
        <h1 className="text-xl font-bold">Ví & Cài đặt</h1>
      </header>

      {/* Danh sách ví */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-slate-600 dark:text-slate-300">Tài khoản & Ví</h2>
          <button
            onClick={onAddWallet}
            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 bg-emerald-50 dark:bg-emerald-900/30 px-2.5 py-1 rounded-xl"
          >
            <Plus className="w-3.5 h-3.5" /> Thêm ví
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {walletsWithBalance.map(w => (
            <button
              key={w.id}
              onClick={() => onEditWallet(w)}
              className={`text-left p-3.5 rounded-3xl bg-gradient-to-br ${w.color || 'from-slate-600 to-slate-800'} text-white shadow-md relative overflow-hidden active:scale-95 transition`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                  <CategoryIcon name={w.icon} className="w-4 h-4" />
                </div>
                <Edit3 className="w-3.5 h-3.5 opacity-70" />
              </div>
              <p className="text-[11px] opacity-90 truncate">{w.name}</p>
              <p className="text-sm font-bold truncate mt-0.5">{formatVND(w.currentBalance, hideBalance)}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Ngân sách tháng */}
      <section className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-100 dark:border-slate-700/70 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold">Hạn mức chi tiêu tháng</h2>
          <button
            onClick={onOpenBudget}
            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Chỉnh sửa
          </button>
        </div>

        <div className="space-y-3">
          {Object.entries(budgets.categories || {}).map(([catId, limit]) => {
            if (!limit) return null;
            const cat = EXPENSE_CATEGORIES.find(c => c.id === catId);
            const spent = currentMonthStats.byCategory[catId] || 0;
            const pct = Math.min(100, Math.round((spent / limit) * 100));
            const color = pct >= 100 ? 'bg-rose-500' : pct >= 80 ? 'bg-amber-500' : 'bg-emerald-500';
            return (
              <div key={catId}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium flex items-center gap-1.5">
                    {cat?.name}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {formatVND(spent, hideBalance)} / {formatVND(limit, hideBalance)}
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sao lưu & Dữ liệu */}
      <section className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-100 dark:border-slate-700/70 shadow-sm space-y-2.5">
        <h2 className="text-sm font-bold mb-2">Dữ liệu & Sao lưu</h2>
        <button onClick={exportJSON} className="w-full flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-700/60 hover:bg-slate-100 dark:hover:bg-slate-700 text-sm font-medium transition">
          <span className="flex items-center gap-2.5"><Download className="w-4 h-4 text-emerald-600" /> Xuất sao lưu (JSON)</span>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>
        <button onClick={exportCSV} className="w-full flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-700/60 hover:bg-slate-100 dark:hover:bg-slate-700 text-sm font-medium transition">
          <span className="flex items-center gap-2.5"><Download className="w-4 h-4 text-blue-600" /> Xuất bảng tính (CSV)</span>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>
        <button onClick={() => fileInputRef.current?.click()} className="w-full flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-700/60 hover:bg-slate-100 dark:hover:bg-slate-700 text-sm font-medium transition">
          <span className="flex items-center gap-2.5"><Upload className="w-4 h-4 text-indigo-600" /> Nhập dữ liệu (JSON)</span>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>
        <input ref={fileInputRef} type="file" accept=".json" onChange={handleImportFile} className="hidden" />
        <button onClick={onResetMock} className="w-full flex items-center justify-between p-3 rounded-2xl bg-rose-50 dark:bg-rose-900/20 hover:bg-rose-100 dark:hover:bg-rose-900/30 text-sm font-medium text-rose-600 dark:text-rose-400 transition">
          <span className="flex items-center gap-2.5"><RotateCcw className="w-4 h-4" /> Khôi phục dữ liệu mẫu</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
}

// --- MODAL THÊM / SỬA GIAO DỊCH ---
function TransactionModal({ initialData, wallets, onClose, onSave, onDelete, showToast }) {
  const [type, setType] = useState(initialData?.type || 'expense');
  const [amountStr, setAmountStr] = useState(initialData ? formatInputNumber(initialData.amount) : '');
  const [categoryId, setCategoryId] = useState(initialData?.categoryId || 'food');
  const [walletId, setWalletId] = useState(initialData?.walletId || wallets[0]?.id || '');
  const [toWalletId, setToWalletId] = useState(initialData?.toWalletId || wallets[1]?.id || wallets[0]?.id || '');
  const [dateStr, setDateStr] = useState(toDateTimeLocalValue(initialData?.date));
  const [note, setNote] = useState(initialData?.note || '');

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  useEffect(() => {
    if (type !== 'transfer' && !categories.find(c => c.id === categoryId)) {
      setCategoryId(categories[0].id);
    }
  }, [type]);

  const handleQuickAmount = (val) => {
    const current = parseInputNumber(amountStr);
    setAmountStr(formatInputNumber(current + val));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = parseInputNumber(amountStr);
    if (!amount || amount <= 0) {
      showToast('Vui lòng nhập số tiền hợp lệ', 'error');
      return;
    }
    if (type === 'transfer' && walletId === toWalletId) {
      showToast('Ví nguồn và ví đích phải khác nhau', 'error');
      return;
    }

    onSave({
      type,
      amount,
      categoryId: type === 'transfer' ? 'transfer' : categoryId,
      walletId,
      toWalletId: type === 'transfer' ? toWalletId : undefined,
      date: new Date(dateStr).toISOString(),
      note: note.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-t-3xl max-h-[92vh] overflow-y-auto shadow-2xl animate-slide-up">
        {/* Header modal */}
        <div className="sticky top-0 bg-white dark:bg-slate-900 px-5 pt-4 pb-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between z-10">
          <h2 className="text-lg font-bold">{initialData ? 'Sửa giao dịch' : 'Thêm giao dịch'}</h2>
          <div className="flex items-center gap-1">
            {initialData && (
              <button
                type="button"
                onClick={() => onDelete(initialData.id)}
                className="p-2 rounded-full text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
            <button type="button" onClick={onClose} className="p-2 rounded-full text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-5">
          {/* Segmented Control */}
          <div className="grid grid-cols-3 bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl">
            {[
              { id: 'expense', label: 'Chi tiêu', activeClass: 'bg-rose-500 text-white' },
              { id: 'income', label: 'Thu nhập', activeClass: 'bg-emerald-500 text-white' },
              { id: 'transfer', label: 'Chuyển ví', activeClass: 'bg-indigo-500 text-white' },
            ].map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setType(tab.id)}
                className={`py-2 rounded-xl text-xs font-bold transition ${
                  type === tab.id ? tab.activeClass + ' shadow-sm' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Ô nhập số tiền */}
          <div>
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">Số tiền (VNĐ)</label>
            <div className="relative">
              <input
                type="text"
                inputMode="numeric"
                value={amountStr}
                onChange={e => setAmountStr(formatInputNumber(e.target.value))}
                placeholder="0"
                className={`w-full text-3xl font-bold bg-slate-50 dark:bg-slate-800 border-2 rounded-2xl px-4 py-3 pr-12 focus:outline-none ${
                  type === 'expense'
                    ? 'border-rose-200 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 focus:border-rose-500'
                    : type === 'income'
                      ? 'border-emerald-200 dark:border-emerald-900/50 text-emerald-600 dark:text-emerald-400 focus:border-emerald-500'
                      : 'border-indigo-200 dark:border-indigo-900/50 text-indigo-600 dark:text-indigo-400 focus:border-indigo-500'
                }`}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-lg font-bold text-slate-400">đ</span>
            </div>

            {/* Phím gợi ý nhanh */}
            <div className="flex gap-1.5 overflow-x-auto pt-2.5 pb-1">
              {QUICK_AMOUNTS.map(q => (
                <button
                  key={q.label}
                  type="button"
                  onClick={() => handleQuickAmount(q.value)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 shrink-0 active:scale-95 transition"
                >
                  +{q.label}
                </button>
              ))}
            </div>
          </div>

          {/* Chọn danh mục */}
          {type !== 'transfer' && (
            <div>
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-2">Danh mục</label>
              <div className="grid grid-cols-3 gap-2">
                {categories.map(c => {
                  const selected = categoryId === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCategoryId(c.id)}
                      className={`p-2.5 rounded-2xl border flex flex-col items-center gap-1.5 transition ${
                        selected
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 ring-1 ring-emerald-500'
                          : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60'
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${c.bg} ${c.text}`}>
                        <CategoryIcon name={c.icon} className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-medium truncate w-full text-center">{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Chọn Ví */}
          <div className="grid grid-cols-1 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                {type === 'transfer' ? 'Từ ví' : 'Ví / Nguồn tiền'}
              </label>
              <select
                value={walletId}
                onChange={e => setWalletId(e.target.value)}
                className="w-full px-3.5 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {wallets.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
              </select>
            </div>

            {type === 'transfer' && (
              <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">Đến ví</label>
                <select
                  value={toWalletId}
                  onChange={e => setToWalletId(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {wallets.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                </select>
              </div>
            )}
          </div>

          {/* Ngày giờ & Ghi chú */}
          <div className="grid grid-cols-1 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">Ngày giờ</label>
              <input
                type="datetime-local"
                value={dateStr}
                onChange={e => setDateStr(e.target.value)}
                className="w-full px-3.5 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">Ghi chú</label>
              <input
                type="text"
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="Ví dụ: Ăn trưa cơm tấm..."
                className="w-full px-3.5 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 active:scale-[0.98] transition"
          >
            {initialData ? 'Cập nhật giao dịch' : 'Lưu giao dịch'}
          </button>
        </form>
      </div>
    </div>
  );
}

// --- MODAL THÊM / SỬA VÍ ---
function WalletModal({ initialData, onClose, onSave, onDelete }) {
  const [name, setName] = useState(initialData?.name || '');
  const [initialBalanceStr, setInitialBalanceStr] = useState(initialData ? formatInputNumber(initialData.initialBalance) : '0');
  const [icon, setIcon] = useState(initialData?.icon || 'Banknote');
  const [color, setColor] = useState(initialData?.color || 'from-emerald-500 to-teal-600');

  const colors = [
    'from-emerald-500 to-teal-600',
    'from-blue-600 to-indigo-700',
    'from-pink-500 to-rose-600',
    'from-violet-500 to-purple-700',
    'from-amber-500 to-orange-600',
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      name: name.trim(),
      initialBalance: parseInputNumber(initialBalanceStr),
      icon,
      color,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-t-3xl p-5 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">{initialData ? 'Sửa ví' : 'Thêm ví mới'}</h2>
          <div className="flex items-center gap-1">
            {initialData && (
              <button onClick={() => onDelete(initialData.id)} className="p-2 text-rose-500 rounded-full hover:bg-rose-50 dark:hover:bg-rose-900/30">
                <Trash2 className="w-5 h-5" />
              </button>
            )}
            <button onClick={onClose} className="p-2 text-slate-400 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-500 block mb-1">Tên ví</label>
            <input
              type="text"
              required
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Ví dụ: Techcombank, ZaloPay..."
              className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 block mb-1">Số dư ban đầu (VNĐ)</label>
            <input
              type="text"
              inputMode="numeric"
              value={initialBalanceStr}
              onChange={e => setInitialBalanceStr(formatInputNumber(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 block mb-1.5">Màu thẻ</label>
            <div className="flex gap-2.5">
              {colors.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`w-8 h-8 rounded-full bg-gradient-to-br ${c} ${color === c ? 'ring-2 ring-offset-2 ring-emerald-500 dark:ring-offset-slate-900' : ''}`}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 block mb-1.5">Biểu tượng</label>
            <div className="flex gap-2">
              {['Banknote', 'CreditCard', 'Smartphone', 'PiggyBank'].map(ic => (
                <button
                  key={ic}
                  type="button"
                  onClick={() => setIcon(ic)}
                  className={`p-3 rounded-2xl border ${icon === ic ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600' : 'border-slate-200 dark:border-slate-700 text-slate-500'}`}
                >
                  <CategoryIcon name={ic} className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="w-full py-3 rounded-2xl bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-600/20">
            Lưu ví
          </button>
        </form>
      </div>
    </div>
  );
}

// --- MODAL CÀI ĐẶT NGÂN SÁCH ---
function BudgetModal({ budgets, onClose, onSave }) {
  const [totalStr, setTotalStr] = useState(formatInputNumber(budgets.total || 0));
  const [catBudgets, setCatBudgets] = useState(() => {
    const res = {};
    EXPENSE_CATEGORIES.forEach(c => {
      res[c.id] = budgets.categories?.[c.id] ? formatInputNumber(budgets.categories[c.id]) : '';
    });
    return res;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const categories = {};
    Object.entries(catBudgets).forEach(([k, v]) => {
      const num = parseInputNumber(v);
      if (num > 0) categories[k] = num;
    });
    onSave({
      total: parseInputNumber(totalStr),
      categories,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-t-3xl max-h-[85vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white dark:bg-slate-900 px-5 pt-4 pb-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-lg font-bold">Cài đặt ngân sách tháng</h2>
          <button onClick={onClose} className="p-2 text-slate-400 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200 block mb-1">Hạn mức tổng thể (VNĐ / tháng)</label>
            <input
              type="text"
              inputMode="numeric"
              value={totalStr}
              onChange={e => setTotalStr(formatInputNumber(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-emerald-300 dark:border-emerald-800 text-base font-bold text-emerald-600 dark:text-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs font-bold text-slate-500">Hạn mức theo danh mục (tùy chọn)</p>
            {EXPENSE_CATEGORIES.map(c => (
              <div key={c.id} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-[110px]">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${c.bg} ${c.text}`}>
                    <CategoryIcon name={c.icon} className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-medium">{c.name}</span>
                </div>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Không giới hạn"
                  value={catBudgets[c.id]}
                  onChange={e => setCatBudgets(prev => ({ ...prev, [c.id]: formatInputNumber(e.target.value) }))}
                  className="flex-1 text-right px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            ))}
          </div>

          <button type="submit" className="w-full py-3 rounded-2xl bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-600/20">
            Lưu hạn mức
          </button>
        </form>
      </div>
    </div>
  );
}
```
