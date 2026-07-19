import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  Tooltip,
} from "recharts";

interface DashboardProps {
  analysis: any;
  riskHistory: {
    turn: number;
    risk: number;
  }[];
}

export function Dashboard({
  analysis,
  riskHistory,
}: DashboardProps) {
  const risk = analysis?.decision_engine?.risk ?? 0;

  return (
    <section className="space-y-5">

      {/* Risk Score */}

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">

        <h3 className="mb-3 text-lg font-semibold">
          Risk Score
        </h3>

        <div
          className={`text-5xl font-bold transition-all duration-300 ${
            risk >= 70
              ? "text-red-400"
              : risk >= 40
              ? "text-yellow-400"
              : "text-green-400"
          }`}
        >
          {risk}
        </div>

        {analysis && (
          <p className="mt-2 text-slate-400">
            Confidence{" "}
            {(
              analysis.analysis.overall_summary.confidence *
              100
            ).toFixed(0)}
            %
          </p>
        )}

      </div>

      {/* Decision */}

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">

        <h3 className="mb-3 text-lg font-semibold">
          Decision
        </h3>

        <p
          className={`inline-block rounded-full px-4 py-2 text-lg font-bold ${
            analysis?.decision_engine?.level === "HIGH"
              ? "bg-red-500/20 text-red-400"
              : analysis?.decision_engine?.level === "MEDIUM"
              ? "bg-yellow-500/20 text-yellow-400"
              : "bg-green-500/20 text-green-400"
          }`}
        >
          {analysis?.decision_engine?.level ?? "SAFE"}
        </p>

        {analysis && (
          <div className="mt-4 border-t border-white/10 pt-4">

            <p className="text-xs uppercase tracking-wider text-slate-500">
              Attack Category
            </p>

            <p className="mt-2 text-lg font-semibold text-indigo-300">
              {
                analysis.analysis.overall_summary
                  .overall_intent
              }
            </p>

          </div>
        )}

      </div>

      {/* AI Explanation */}

      <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-5">

        <h3 className="mb-3 text-lg font-semibold">
          AI Explanation
        </h3>

        <p className="text-sm leading-7 text-slate-300">

          {analysis?.analysis?.explanation ??
            "Run a conversation to view TrustLens' reasoning behind the detected attack category and assigned risk score."}

        </p>

      </div>
            {/* Threat Signals */}

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">

        <h3 className="mb-3 text-lg font-semibold">
          Threat Signals
        </h3>

        <div className="space-y-2">

          {analysis?.analysis?.turns?.length ? (

            analysis.analysis.turns[
              analysis.analysis.turns.length - 1
            ].signals.length ? (

              analysis.analysis.turns[
                analysis.analysis.turns.length - 1
              ].signals.map((signal: string) => (
                <div
                  key={signal}
                  className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300"
                >
                  {signal}
                </div>
              ))

            ) : (

              <p className="text-slate-500">
                No threats detected.
              </p>

            )

          ) : (

            <p className="text-slate-500">
              No threats detected.
            </p>

          )}

        </div>

      </div>

      {/* Conversation Trend */}

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">

        <h3 className="mb-3 text-lg font-semibold">
          Conversation Trend
        </h3>

        <p
          className={`inline-block rounded-full px-4 py-2 font-semibold ${
            analysis?.conversation_intelligence?.trend === "ESCALATING"
              ? "bg-red-500/20 text-red-400"
              : analysis?.conversation_intelligence?.trend === "DECREASING"
              ? "bg-green-500/20 text-green-400"
              : "bg-blue-500/20 text-blue-400"
          }`}
        >
          {analysis?.conversation_intelligence?.trend ??
            "STABLE"}
        </p>

      </div>

      {/* Risk Timeline */}

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">

        <h3 className="mb-4 text-lg font-semibold">
          Risk Timeline
        </h3>

        <div className="h-48">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <LineChart data={riskHistory}>

              <XAxis dataKey="turn" />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="risk"
                stroke="#6366f1"
                strokeWidth={3}
                dot
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </div>

    </section>
  );
}