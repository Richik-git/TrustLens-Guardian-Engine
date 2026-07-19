"""Conversation analysis endpoint."""

import asyncio

from fastapi import APIRouter

from models.conversation import AnalysisResponse, ConversationAnalysisRequest
from services.guardian_engine import GuardianEngine

router = APIRouter(tags=["analysis"])
guardian_engine = GuardianEngine()


@router.post("/analyze", response_model=AnalysisResponse)
async def analyze_conversation(request: ConversationAnalysisRequest) -> AnalysisResponse:
    """Return an AI-powered security analysis for the supplied conversation."""
    return await asyncio.to_thread(guardian_engine.analyze, request.conversation)
