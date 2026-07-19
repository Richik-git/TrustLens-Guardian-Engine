"""Placeholder threat detection service."""

from models.conversation import ConversationMessage


class ThreatDetector:
    """Provides a deterministic mock threat result until AI is integrated."""

    def detect(self, conversation: list[ConversationMessage]) -> str:
        del conversation
        return "None"
