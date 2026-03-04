from fastapi import APIRouter

from slug_backend.api.example import router as example_router

router = APIRouter()

router.include_router(example_router, prefix="/example", tags=["Example"])


@router.get(
    "/health",
    tags=["Health"],
    summary="Health check",
    description="Returns the current health status of the API. "
    "Use this endpoint for liveness probes or uptime monitoring.",
    response_description="A JSON object with a `status` field.",
)
async def health_check():
    """Simple health-check endpoint.

    Returns `{"status": "ok"}` when the service is running.
    """
    return {"status": "ok"}
