"""Placeholder intent classification service."""

from models.conversation import ConversationMessage


class IntentClassifier:
    """Provides a deterministic mock intent until AI is integrated."""

    def classify(self, conversation: list[ConversationMessage]) -> str:
        del conversation
        return "General"
