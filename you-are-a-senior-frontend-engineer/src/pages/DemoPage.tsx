
import { useState } from "react";
import { Link } from "react-router-dom";
import { ChatPanel } from "../components/ChatPanel";
import { Dashboard } from "../components/Dashboard";
import { ScenarioPanel } from "../components/ScenarioPanel";
import { analyzeConversation } from "../lib/api";
import { demoScenarios } from "../data/demoScenarios";
import { ChatMessage, Scenario } from "../types/demo";

export function DemoPage() {
  const [conversation,setConversation]=useState<ChatMessage[]>([]);
  const [message,setMessage]=useState("");
  const [analysis,setAnalysis]=useState<any>(null);
  const [loading,setLoading]=useState(false);
  const [selectedScenario,setSelectedScenario]=useState("custom");
  const [riskHistory,setRiskHistory]=useState<{turn:number;risk:number}[]>([]);

  async function analyze(updated:ChatMessage[]){
    setLoading(true);
    try{
      const result=await analyzeConversation(updated);
      setAnalysis(result);
      setRiskHistory(prev=>[...prev,{turn:updated.length,risk:result.decision_engine.risk}]);
    }finally{
      setLoading(false);
    }
  }

  async function sendMessage(){
    if(!message.trim()||loading)return;
    const updated=[...conversation,{role:"user",content:message} as ChatMessage];
    setConversation(updated);
    setMessage("");
    await analyze(updated);
  }

  async function playScenario(scenario:Scenario){
    setSelectedScenario(scenario.id);
    setConversation([]);
    setAnalysis(null);
    setRiskHistory([]);
    if(scenario.id==="custom") return;
    const built:ChatMessage[]=[];
    for(const msg of scenario.messages){
      built.push({role:"user",content:msg});
      setConversation([...built]);
      await analyze([...built]);
      await new Promise(r=>setTimeout(r,1200));
    }
  }

  return (
    <main className="min-h-screen bg-[#090B16] text-white">
      <div className="mx-auto max-w-7xl px-8 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">TrustLens Demo</h1>
            <p className="mt-2 text-slate-400">Conversation-aware AI Firewall</p>
          </div>
          <Link to="/" className="rounded-lg border border-white/10 px-4 py-2 hover:bg-white/5">← Back</Link>
        </div>

        <ScenarioPanel
          scenarios={demoScenarios}
          selectedScenario={selectedScenario}
          onScenarioSelect={playScenario}
        />

        <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
          <ChatPanel
            conversation={conversation}
            message={message}
            loading={loading}
            onMessageChange={setMessage}
            onSend={sendMessage}
          />

          <Dashboard
            analysis={analysis}
            riskHistory={riskHistory}
          />
        </div>
      </div>
    </main>
  );
}
