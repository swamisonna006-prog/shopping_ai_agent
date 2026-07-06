import React, { useState, useRef, useEffect } from 'react';
import { Message, Order, RefundStatus, TrackingInfo, ProductInfo } from '../types';
import { mockOrders, mockRefunds, mockTracking, mockProducts } from '../data/mockData';
import OrderCard from '../Components/inline/OrderCard';
import TrackingCard from '../Components/inline/TrackingCard';
import RefundCard from '../Components/inline/RefundCard';
import ProductCard from '../Components/inline/ProductCard';
import { 
  Search, ShoppingCart, MessageSquare, User, Send, Paperclip, 
  Mic, Sparkles, Clock, HelpCircle, ShoppingBag, ShieldCheck,
  X, Plus, Minus, Trash2, LogOut, Home, ChevronRight, ArrowLeft, Check
} from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function ChatSupportPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m0",
      sender: "ai",
      text: "Hi JD! I am your AI Customer Support Copilot. I can lookup order details, check tracking timelines, display refund status, or recommend products. How can I help you today?",
      timestamp: "10:00 AM"
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Dynamic state for orders fetched from backend db.json
  const [orders, setOrders] = useState<Order[]>(mockOrders);

  const fetchOrders = () => {
    fetch(`${API_BASE}/api/orders`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch orders");
        return res.json();
      })
      .then(data => {
        if (data && data.orders) {
          setOrders(data.orders);
        }
      })
      .catch(err => {
        console.error("Error fetching orders:", err);
      });
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Expanded State for Drawers and Cart
  const [cart, setCart] = useState<CartItem[]>([
    { id: "P102", name: "KeyCraft Pro Mechanical Keyboard", price: 129.99, quantity: 1, image: "keyboard" },
    { id: "P103", name: "ErgoGlide Vertical Mouse", price: 59.99, quantity: 1, image: "mouse" }
  ]);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [showOrdersDrawer, setShowOrdersDrawer] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isLoggedOut, setIsLoggedOut] = useState(false);

  // Auto-scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Handle incoming queries
  const handleQuery = (text: string) => {
    if (!text.trim() || isTyping) return;

    // Append User Message
    const userMsg: Message = {
      id: `m-user-${Date.now()}`,
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    setInputText("");

    // Start Typing state
    setIsTyping(true);

    // Real AI agent API fetch
    fetch(`${API_BASE}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: text,
        history: messages.map(msg => ({
          sender: msg.sender,
          text: msg.text
        }))
      })
    })
      .then(res => {
        if (!res.ok) throw new Error("Server error");
        return res.json();
      })
      .then(data => {
        setIsTyping(false);
        const aiReply: Message = {
          id: `m-ai-${Date.now()}`,
          sender: 'ai',
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          cardType: data.cardType || undefined,
          cardData: data.cardData || undefined
        };
        setMessages(prev => [...prev, aiReply]);
        fetchOrders();
      })
      .catch(err => {
        console.error(err);
        setIsTyping(false);
        const errorReply: Message = {
          id: `m-ai-err-${Date.now()}`,
          sender: 'ai',
          text: "I'm having trouble connecting to the support servers right now. Please make sure the Python backend is running at http://localhost:8000.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, errorReply]);
      });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleQuery(inputText);
  };

  // Add Item to Cart Callback
  const handleAddToCart = (product: ProductInfo) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image
      }];
    });
  };

  // Adjust cart quantities
  const updateCartQty = (id: string, delta: number) => {
    setCart(prev => 
      prev.map(item => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter((item): item is CartItem => item !== null)
    );
  };

  const removeCartItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleReset = () => {
    setMessages([
      {
        id: "m0",
        sender: "ai",
        text: "Hi JD! I am your AI Customer Support Copilot. I can lookup order details, check tracking timelines, display refund status, or recommend products. How can I help you today?",
        timestamp: "10:00 AM"
      }
    ]);
    fetchOrders();
  };

  const renderInlineCard = (type: Message['cardType'], data: any) => {
    if (!type || !data) return null;
    switch (type) {
      case 'order-details':
        return <OrderCard order={data as Order} />;
      case 'tracking':
        return <TrackingCard tracking={data as TrackingInfo} />;
      case 'refund-status':
        return <RefundCard refund={data as RefundStatus} />;
      case 'product-info':
        return <ProductCard product={data as ProductInfo} onAddToCart={handleAddToCart} />;
      default:
        return null;
    }
  };

  // Calculate cart totals
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const helpPills = [
    { label: "📦 Track Keyboard (#1002)", query: "Track my order #1002" },
    { label: "💳 Refund Status (#1001)", query: "Refund status for order 1001" },
    { label: "🔍 View Mouse Order (#1003)", query: "Look up order #1003" },
    { label: "🎧 Recommend Audio", query: "Recommend a wireless headphone" }
  ];

  const renderOrderImage = (type: string) => {
    switch (type) {
      case 'headphones':
        return <svg className="w-5 h-5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 18v-6a9 9 0 0118 0v6M4 16h4v4H4v-4zm12 0h4v4h-4v-4z" /></svg>;
      case 'keyboard':
        return <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18m-9-8v8m-4-8v8m8-8v8M3 6h18a2 2 0 012 2v8a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2z" /></svg>;
      case 'mouse':
        return <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3a6 6 0 00-6 6v6a6 6 0 0012 0V9a6 6 0 00-6-6zm0 0v6m-3 0h6" /></svg>;
      default:
        return <ShoppingBag className="w-5 h-5 text-slate-400" />;
    }
  };

  const getStatusBadgeColor = (status: Order['status']) => {
    switch (status) {
      case 'Delivered': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Shipped': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Processing': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Canceled': return 'bg-rose-50 text-rose-700 border-rose-100';
      case 'Refunded': return 'bg-violet-50 text-violet-700 border-violet-100';
    }
  };

  // Main UI Screen
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 antialiased relative">
      
      {/* 1. STICKY TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200/80 shadow-sm backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          
          {/* Logo Brand */}
          <div 
            className="flex items-center gap-2.5 flex-shrink-0 cursor-pointer"
            onClick={() => {
              setShowCartDrawer(false);
              setShowOrdersDrawer(false);
              setShowProfileMenu(false);
            }}
          >
            <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-sm border border-slate-800">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-extrabold tracking-tight text-slate-950">ShopCopilot</span>
              <span className="text-[10px] font-bold text-emerald-600 tracking-wider uppercase -mt-0.5">Support Desk</span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center max-w-md w-full bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2 transition-all focus-within:border-slate-400 focus-within:ring-1 focus-within:ring-slate-300">
            <Search className="w-4 h-4 text-slate-400 mr-2.5" />
            <input 
              type="text" 
              placeholder="Search help topics, orders, or products..."
              className="bg-transparent border-none outline-none text-xs w-full text-slate-700 placeholder-slate-400"
            />
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1 sm:gap-4 text-xs font-semibold text-slate-600 relative">
            <button 
              onClick={() => {
                setShowOrdersDrawer(true);
                setShowCartDrawer(false);
                setShowProfileMenu(false);
              }}
              className={`px-3 py-2 rounded-lg transition hover:bg-slate-100 hover:text-slate-955 ${showOrdersDrawer ? 'bg-slate-100 text-slate-950' : ''}`}
            >
              Orders
            </button>
            <button 
              onClick={() => {
                setShowOrdersDrawer(false);
                setShowCartDrawer(false);
                setShowProfileMenu(false);
              }}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-slate-955 transition"
            >
              Support
            </button>
            
            {/* Cart Icon trigger */}
            <button 
              onClick={() => {
                setShowCartDrawer(true);
                setShowOrdersDrawer(false);
                setShowProfileMenu(false);
              }}
              className={`p-2 hover:bg-slate-100 rounded-lg text-slate-600 hover:text-slate-955 relative transition ${showCartDrawer ? 'bg-slate-100 text-slate-950' : ''}`}
            >
              <ShoppingCart className="w-4 h-4" />
              {totalCartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white font-bold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white animate-scale">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Profile Avatar trigger */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowProfileMenu(!showProfileMenu);
                  setShowCartDrawer(false);
                  setShowOrdersDrawer(false);
                }}
                className={`w-8 h-8 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-white text-xs font-bold shadow-sm transition ${showProfileMenu ? 'ring-2 ring-slate-400' : ''}`}
              >
                JD
              </button>

              {/* Profile Dropdown Menu */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-50 animate-scale">
                  <div className="px-4 py-2 border-b border-slate-100 flex flex-col">
                    <span className="text-xs font-bold text-slate-800">John Doe</span>
                    <span className="text-[10px] text-slate-400 font-medium">john.doe@example.com</span>
                  </div>
                  <button 
                    onClick={() => {
                      setShowProfileMenu(false);
                      setShowOrdersDrawer(false);
                      setShowCartDrawer(false);
                      handleReset();
                    }}
                    className="w-full text-left px-4 py-2 text-xs text-slate-600 hover:bg-slate-50 font-semibold flex items-center gap-2"
                  >
                    <Home className="w-3.5 h-3.5" />
                    Home
                  </button>
                  <button 
                    onClick={() => {
                      setShowProfileMenu(false);
                      setIsLoggedOut(true);
                    }}
                    className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 font-semibold flex items-center gap-2 border-t border-slate-50"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </nav>
        </div>
      </header>

      {/* 2. MAIN CENTERED CHAT INTERFACE */}
      <main className="flex-grow max-w-4xl w-full mx-auto px-4 py-6 flex flex-col h-[calc(100vh-4rem)]">
        <div className="flex-grow bg-white border border-slate-200/60 rounded-2xl shadow-sm flex flex-col overflow-hidden">
          
          {/* Header Banner */}
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 text-slate-800">
                <Sparkles className="w-5 h-5 text-slate-900" />
              </div>
              <div className="flex flex-col">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  ShopCopilot AI Agent
                </h3>
                <span className="text-[10.5px] text-slate-400 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  Verified Merchant Helper • Online Sandbox
                </span>
              </div>
            </div>
            
            <button 
              onClick={handleReset}
              className="text-xs font-semibold text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg transition"
            >
              Reset Session
            </button>
          </div>

          {/* Conversation Bubbles viewport */}
          <div className="flex-grow p-6 overflow-y-auto flex flex-col gap-6 bg-slate-50/20">
            {messages.map((msg) => {
              const isAI = msg.sender === 'ai';
              return (
                <div key={msg.id} className={`flex gap-3 max-w-[85%] ${isAI ? 'self-start' : 'self-end flex-row-reverse'}`}>
                  {/* Avatar */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 shadow-sm border ${
                    isAI ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-200 border-slate-300 text-slate-700'
                  }`}>
                    {isAI ? <Sparkles className="w-4 h-4 text-white" /> : 'U'}
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        {isAI ? 'AI Copilot' : 'Customer'}
                      </span>
                      <span className="text-[10px] text-slate-400">{msg.timestamp}</span>
                    </div>

                    <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed border ${
                      isAI 
                        ? 'bg-white text-slate-800 border-slate-100 rounded-tl-sm shadow-sm' 
                        : 'bg-slate-900 text-white border-transparent rounded-tr-sm'
                    }`}>
                      {msg.text}
                    </div>

                    {/* Inline Cards Render */}
                    {isAI && msg.cardType && renderInlineCard(msg.cardType, msg.cardData)}
                  </div>
                </div>
              );
            })}

            {/* Typing Indicator Bubble */}
            {isTyping && (
              <div className="flex gap-3 self-start">
                <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">AI Copilot</span>
                  <div className="bg-white border border-slate-100 rounded-2xl px-4 py-3 shadow-sm rounded-tl-sm flex items-center gap-1 w-16 justify-center">
                    <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick-reply actions wrapper */}
          <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex gap-2.5 overflow-x-auto">
            {helpPills.map((pill, idx) => (
              <button
                key={idx}
                onClick={() => handleQuery(pill.query)}
                className="text-xs font-bold px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-full shadow-sm hover:shadow transition flex-shrink-0"
              >
                {pill.label}
              </button>
            ))}
          </div>

          {/* Bottom Chat Input Form */}
          <div className="p-4 bg-white border-t border-slate-100">
            <form onSubmit={handleFormSubmit} className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl p-1.5 focus-within:border-slate-400 transition-all focus-within:ring-1 focus-within:ring-slate-300">
              <button 
                type="button" 
                className="p-2 hover:bg-slate-200/50 rounded-lg text-slate-400 hover:text-slate-600 transition"
                title="Attach Files (UI Only)"
              >
                <Paperclip className="w-4 h-4" />
              </button>
              
              <input
                type="text"
                placeholder="Ask me a question or click a quick help topic above..."
                className="flex-grow bg-transparent border-none outline-none text-xs px-2 text-slate-700 placeholder-slate-400"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isTyping}
              />
              
              <button 
                type="button" 
                className="p-2 hover:bg-slate-200/50 rounded-lg text-slate-400 hover:text-slate-600 transition"
                title="Voice Query (UI Only)"
              >
                <Mic className="w-4 h-4" />
              </button>

              <button 
                type="submit" 
                disabled={!inputText.trim() || isTyping}
                className="p-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white rounded-lg transition"
                title="Send Message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Small informational Footer */}
        <footer className="mt-4 flex items-center justify-between text-[11px] text-slate-400 px-2 font-semibold">
          <span>Sandbox Demo Environment</span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            July 06, 2026
          </span>
        </footer>
      </main>

      {/* 3. SLIDE-OVER ORDERS DRAWER PANEL (Shows 20 Orders) */}
      {showOrdersDrawer && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Overlay Backdrop */}
          <div 
            onClick={() => setShowOrdersDrawer(false)}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
          ></div>
          
          <div className="absolute inset-y-0 right-0 max-w-md w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full border-l border-slate-200 animate-scale">
              {/* Header */}
              <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Your Purchase History</h3>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Showing last 20 orders by JD</p>
                </div>
                <button 
                  onClick={() => setShowOrdersDrawer(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 border border-slate-100 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Orders List Container */}
              <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-4 bg-slate-50/40">
                {orders.map((order) => (
                  <div 
                    key={order.id}
                    className="bg-white border border-slate-100 rounded-xl p-4 shadow-xs flex flex-col gap-3 hover:border-slate-350 transition relative group"
                  >
                    {/* ID & Status Row */}
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-900">Order #{order.id}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadgeColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>

                    {/* Product visual details */}
                    <div className="flex gap-3 items-center">
                      <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center border border-slate-100 flex-shrink-0">
                        {renderOrderImage(order.image)}
                      </div>
                      <div className="flex-grow min-w-0">
                        <div className="text-xs font-bold text-slate-800 line-clamp-1 leading-snug">{order.items}</div>
                        <div className="text-[10px] text-slate-400 font-medium mt-0.5">{order.date} • ₹{order.amount.toLocaleString('en-IN')}</div>
                      </div>
                    </div>

                    {/* Ask AI Action Button */}
                    <button
                      onClick={() => {
                        setShowOrdersDrawer(false);
                        handleQuery(`Track order #${order.id}`);
                      }}
                      className="w-full py-1.5 bg-slate-50 hover:bg-slate-900 hover:text-white text-slate-600 border border-slate-100 text-[11px] font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Ask AI to Track
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. SLIDE-OVER CART DRAWER PANEL */}
      {showCartDrawer && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Overlay Backdrop */}
          <div 
            onClick={() => setShowCartDrawer(false)}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
          ></div>

          <div className="absolute inset-y-0 right-0 max-w-md w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full border-l border-slate-200 animate-scale">
              {/* Header */}
              <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Your Shopping Cart</h3>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{totalCartCount} items in bag</p>
                </div>
                <button 
                  onClick={() => setShowCartDrawer(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 border border-slate-100 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cart Items List */}
              <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-4 bg-slate-50/40">
                {cart.map((item) => (
                  <div key={item.id} className="bg-white border border-slate-100 rounded-xl p-4 shadow-xs flex items-center gap-3 justify-between">
                    <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0">
                      {renderOrderImage(item.image)}
                    </div>
                    
                    <div className="flex-grow min-w-0">
                      <div className="text-xs font-bold text-slate-800 line-clamp-1 leading-snug">{item.name}</div>
                      <div className="text-[10px] text-slate-500 font-bold mt-0.5">₹{item.price.toLocaleString('en-IN')} each</div>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 border border-slate-200 rounded-lg p-0.5 flex-shrink-0 bg-slate-50">
                      <button 
                        onClick={() => updateCartQty(item.id, -1)}
                        className="p-1 hover:bg-white rounded text-slate-500 transition"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-[11px] font-bold text-slate-700 w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateCartQty(item.id, 1)}
                        className="p-1 hover:bg-white rounded text-slate-500 transition"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Delete Item */}
                    <button 
                      onClick={() => removeCartItem(item.id)}
                      className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition flex-shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}

                {cart.length === 0 && (
                  <div className="flex flex-col items-center justify-center m-auto text-slate-400 gap-2 font-semibold">
                    <ShoppingCart className="w-12 h-12 text-slate-300 stroke-1" />
                    <span>Your cart is empty.</span>
                    <button onClick={() => setShowCartDrawer(false)} className="text-xs text-slate-900 font-bold underline mt-1">Continue Shopping</button>
                  </div>
                )}
              </div>

              {/* Checkout Block */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-slate-100 bg-white flex flex-col gap-4">
                  <div className="flex justify-between items-center text-xs font-semibold text-slate-500">
                    <span>Subtotal</span>
                    <span className="font-bold text-slate-800">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-semibold text-slate-500">
                    <span>Shipping</span>
                    <span className="text-emerald-600 font-bold">Free</span>
                  </div>
                  <div className="border-t border-slate-100 pt-3 flex justify-between items-center text-sm font-bold text-slate-900">
                    <span>Estimated Total</span>
                    <span>₹{cartSubtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <button className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-sm hover:shadow transition mt-2">
                    Checkout Now
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 5. SIMULATED LOGOUT OVERLAY */}
      {isLoggedOut && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center max-w-sm w-full shadow-2xl animate-scale flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center border border-slate-200">
              <LogOut className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-base font-bold text-slate-900">Session Closed</h3>
              <p className="text-xs text-slate-400 font-medium">You have successfully logged out of ShopCopilot.</p>
            </div>
            <button 
              onClick={() => {
                setIsLoggedOut(false);
                handleReset();
              }}
              className="w-full mt-2 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition"
            >
              Log Back In
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
