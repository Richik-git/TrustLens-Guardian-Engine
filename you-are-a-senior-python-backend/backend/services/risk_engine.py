"""Placeholder risk scoring service."""


class RiskEngine:
    """Calculates the deterministic mock risk score."""

    def calculate(self, *, intent: str, threat: str) -> int:
        del intent, threat
        return 12
