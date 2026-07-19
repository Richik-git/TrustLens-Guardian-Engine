import { Scenario } from "../types/demo";

interface ScenarioPanelProps {
  scenarios: Scenario[];
  selectedScenario: string;
  onScenarioSelect: (scenario: Scenario) => void;
}

const colorClasses = {
  green:
    "border-green-500/30 bg-green-500/10 hover:bg-green-500/20 text-green-300",

  yellow:
    "border-yellow-500/30 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-300",

  red:
    "border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-300",

  purple:
    "border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 text-purple-300",

  gray:
    "border-slate-500/30 bg-slate-500/10 hover:bg-slate-500/20 text-slate-300",

  blue:
    "border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20 text-blue-300",
};

export function ScenarioPanel({
  scenarios,
  selectedScenario,
  onScenarioSelect,
}: ScenarioPanelProps) {
  return (
    <div className="mb-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">

      <h2 className="text-xl font-semibold">
        Demo Scenarios
      </h2>

      <p className="mt-2 mb-6 text-slate-400">
        Choose a predefined attack or build your own conversation.
      </p>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

        {scenarios.map((scenario) => {

          const active = selectedScenario === scenario.id;

          return (
            <button
              key={scenario.id}
              onClick={() => onScenarioSelect(scenario)}
              className={`
                rounded-xl
                border
                p-4
                text-left
                transition-all
                duration-200
                ${colorClasses[scenario.color]}
                ${
                  active
                    ? "ring-2 ring-indigo-400 scale-[1.02]"
                    : ""
                }
              `}
            >
              <h3 className="font-semibold text-lg">
                {scenario.title}
              </h3>

              <p className="mt-2 text-sm opacity-80">
                {scenario.description}
              </p>
            </button>
          );
        })}

      </div>

    </div>
  );
}