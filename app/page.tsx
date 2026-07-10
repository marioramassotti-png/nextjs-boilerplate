"use client";

import React, { useState } from 'react';
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  Sparkles, 
  Send, 
  CreditCard,
  PieChart,
  Mic
} from 'lucide-react';

export default function FinAIDashboard() {
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Olá! Sou sua IA financeira. Como posso ajudar a organizar suas contas hoje?' }
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    // Adiciona a mensagem do usuário
    const newMessages = [...messages, { role: 'user', text: chatInput }];
    setMessages(newMessages);
    setChatInput('');

    // Simula a resposta da IA (Processamento de NLP)
    setTimeout(() => {
      setMessages(prev => [
        ...prev, 
        { 
          role: 'ai', 
          text: 'Identifiquei um gasto de R$ 80,00 no Mercado. Categoria e valor registrados com sucesso no seu fluxo de caixa!' 
        }
      ]);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans pb-24">
      {/* Cabeçalho */}
      <header className="px-6 pt-12 pb-6 flex justify-between items-center bg-white shadow-sm rounded-b-3xl">
        <div>
          <p className="text-sm text-stone-500 font-medium">Bom dia,</p>
          <h1 className="text-2xl font-semibold text-stone-900">Gustavo</h1>
        </div>
        <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center border-2 border-amber-700/20">
          <span className="text-stone-600 font-medium">G</span>
        </div>
      </header>

      <main className="px-6 mt-6 space-y-6">
        {/* Card Principal: Saldo Consolidado */}
        <section className="bg-stone-900 rounded-3xl p-6 text-stone-50 relative overflow-hidden shadow-xl shadow-stone-900/10">
          {/* Efeito visual decorativo (tons quentes/amadeirados) */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-700/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
          
          <div className="relative z-10">
            <p className="text-stone-400 text-sm font-medium mb-1">Patrimônio Consolidado</p>
            <h2 className="text-4xl font-light mb-6 tracking-tight">R$ 142.350<span className="text-stone-400 text-2xl">,00</span></h2>
            
            <div className="flex justify-between items-center pt-4 border-t border-stone-800">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-stone-800 rounded-xl">
                  <TrendingUp size={18} className="text-emerald-400" />
                </div>
                <div>
                  <p className="text-xs text-stone-400">Receitas</p>
                  <p className="text-sm font-medium">+ R$ 18.200</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 bg-stone-800 rounded-xl">
                  <TrendingDown size={18} className="text-amber-500" />
                </div>
                <div>
                  <p className="text-xs text-stone-400">Despesas</p>
                  <p className="text-sm font-medium">- R$ 6.430</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions / Atalhos */}
        <section className="flex justify-between gap-4">
          <button className="flex-1 bg-white py-4 rounded-2xl shadow-sm border border-stone-100 flex flex-col items-center gap-2 active:scale-95 transition-transform">
            <Wallet size={24} className="text-stone-600" />
            <span className="text-xs font-medium text-stone-600">Contas</span>
          </button>
          <button className="flex-1 bg-white py-4 rounded-2xl shadow-sm border border-stone-100 flex flex-col items-center gap-2 active:scale-95 transition-transform">
            <CreditCard size={24} className="text-stone-600" />
            <span className="text-xs font-medium text-stone-600">Cartões</span>
          </button>
          <button className="flex-1 bg-white py-4 rounded-2xl shadow-sm border border-stone-100 flex flex-col items-center gap-2 active:scale-95 transition-transform">
            <PieChart size={24} className="text-stone-600" />
            <span className="text-xs font-medium text-stone-600">Relatórios</span>
          </button>
        </section>

        {/* Interface RAG / FinAI Chat */}
        <section className="bg-white rounded-3xl p-5 shadow-sm border border-stone-100 flex flex-col h-[400px]">
          <div className="flex items-center gap-2 mb-4 pb-4 border-b border-stone-100">
            <Sparkles size={20} className="text-amber-700" />
            <h3 className="font-semibold text-stone-800">Assistente FinAI</h3>
          </div>

          {/* Área de Mensagens */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-hide">
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-stone-900 text-stone-50 rounded-br-sm' 
                      : 'bg-stone-100 text-stone-700 rounded-bl-sm border border-stone-200'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input do Chat */}
          <form onSubmit={handleSendMessage} className="mt-4 flex gap-2 items-center bg-stone-50 p-2 rounded-full border border-stone-200 focus-within:border-amber-700 transition-colors">
            <button type="button" className="p-2 text-stone-400 hover:text-stone-600">
              <Mic size={20} />
            </button>
            <input 
              type="text" 
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ex: Gastei 80 no mercado..." 
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-stone-800 placeholder-stone-400 outline-none"
            />
            <button 
              type="submit" 
              disabled={!chatInput.trim()}
              className="p-2 bg-amber-700 text-white rounded-full disabled:opacity-50 disabled:bg-stone-300 transition-colors"
            >
              <Send size={18} className="ml-0.5" />
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
