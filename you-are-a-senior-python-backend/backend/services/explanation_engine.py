"""Placeholder explanation service."""


class ExplanationEngine:
    """Creates mock human-readable analysis reasons."""

    def explain(self, *, intent: str, threat: str) -> list[str]:
        del intent, threat
        return ["Conversation appears safe"]
