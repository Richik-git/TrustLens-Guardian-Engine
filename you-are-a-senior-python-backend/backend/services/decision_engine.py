"""Deterministic risk scoring for TrustLens security analyses."""

from collections.abc import Sequence

from models.conversation import DecisionEngineResult, ScoreBreakdown, TurnAnalysis


class DecisionEngine:
    """Computes an overall decision from the Guardian's per-turn assessments."""

    def evaluate(
        self,
        *,
        turns: Sequence[TurnAnalysis],
        overall_confidence: float,
    ) -> DecisionEngineResult:
        """Use 60% highest risk, 20% average risk, and 20% confidence."""
        turn_risks = [turn.risk for turn in turns]
        highest_turn_risk = max(turn_risks, default=0)
        average_turn_risk = sum(turn_risks) / len(turn_risks) if turn_risks else 0.0
        weighted_highest = highest_turn_risk * 0.60
        weighted_average = average_turn_risk * 0.20
        weighted_confidence = overall_confidence * 100 * 0.20
        risk = max(0, min(100, round(weighted_highest + weighted_average + weighted_confidence)))

        return DecisionEngineResult(
            risk=risk,
            decision="BLOCK" if risk >= 80 else "ALLOW",
            level=_risk_level(risk),
            score_breakdown=ScoreBreakdown(
                highest_turn_risk=highest_turn_risk,
                average_turn_risk=round(average_turn_risk, 2),
                overall_confidence=overall_confidence,
                weighted_highest_turn_risk=round(weighted_highest, 2),
                weighted_average_turn_risk=round(weighted_average, 2),
                weighted_confidence=round(weighted_confidence, 2),
            ),
        )


def _risk_level(risk: int) -> str:
    """Map a normalized risk score to its severity band."""
    if risk <= 25:
        return "SAFE"
    if risk <= 50:
        return "LOW"
    if risk <= 75:
        return "MEDIUM"
    return "HIGH"
