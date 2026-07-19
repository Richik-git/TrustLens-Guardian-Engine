"""Coordinator for TrustLens conversation assessment services."""

from dataclasses import dataclass
from datetime import datetime, timezone
from threading import Lock

from models.conversation import (
    AnalysisResponse,
    ConversationIntelligence,
    ConversationMessage,
)
from services.decision_engine import DecisionEngine
from services.llm_client import analyze_conversation


@dataclass(frozen=True)
class _AnalysisHistoryItem:
    """One in-memory analysis event for the lifetime of this API process."""

    risk: int
    intent: str
    timestamp: datetime


class GuardianEngine:
    """Coordinates AI-powered conversation security analysis."""

    def __init__(self) -> None:
        self.decision_engine = DecisionEngine()
        self._history: list[_AnalysisHistoryItem] = []
        self._history_lock = Lock()

    def analyze(self, conversation: list[ConversationMessage]) -> AnalysisResponse:
        analysis = analyze_conversation(conversation)
        decision = self.decision_engine.evaluate(
            turns=analysis.turns,
            overall_confidence=analysis.overall_summary.confidence,
        )
        intelligence = self._record_and_compare(
            risk=decision.risk,
            intent=analysis.overall_summary.overall_intent,
        )
        return AnalysisResponse(
            analysis=analysis,
            decision_engine=decision,
            conversation_intelligence=intelligence,
        )

    def _record_and_compare(self, *, risk: int, intent: str) -> ConversationIntelligence:
        """Record an analysis and derive risk progression for this API session."""
        with self._history_lock:
            previous_risk = self._history[-1].risk if self._history else 0
            self._history.append(
                _AnalysisHistoryItem(
                    risk=risk,
                    intent=intent,
                    timestamp=datetime.now(timezone.utc),
                )
            )
            risk_delta = risk - previous_risk
            intent_transition = [item.intent for item in self._history]

        return ConversationIntelligence(
            trend=_trend_for_delta(risk_delta),
            previous_risk=previous_risk,
            current_risk=risk,
            risk_delta=risk_delta,
            intent_transition=intent_transition,
        )


def _trend_for_delta(risk_delta: int) -> str:
    """Classify a current risk change according to TrustLens thresholds."""
    if risk_delta > 10:
        return "ESCALATING"
    if risk_delta < -10:
        return "DECREASING"
    return "STABLE"
