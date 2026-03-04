from typing import Annotated

from fastapi import APIRouter, HTTPException, Path
from pydantic import BaseModel, Field

router = APIRouter()


# ---------------------------------------------------------------------------
# Models
# ---------------------------------------------------------------------------

class Item(BaseModel):
    """Represents an item stored in the system."""

    id: int = Field(..., description="Unique identifier of the item.", examples=[1])
    name: str = Field(
        ..., min_length=1, max_length=128,
        description="Human-readable name of the item.",
        examples=["Widget"],
    )
    description: str | None = Field(
        None,
        max_length=512,
        description="Optional longer description of the item.",
        examples=["A useful widget"],
    )

    model_config = {
        "json_schema_extra": {
            "examples": [
                {"id": 1, "name": "Widget", "description": "A useful widget"},
                {"id": 2, "name": "Gadget", "description": "A fancy gadget"},
            ]
        }
    }


class ItemCreate(BaseModel):
    """Payload used to create a new item."""

    name: str = Field(
        ..., min_length=1, max_length=128,
        description="Human-readable name of the item.",
        examples=["Widget"],
    )
    description: str | None = Field(
        None,
        max_length=512,
        description="Optional longer description of the item.",
        examples=["A useful widget"],
    )

    model_config = {
        "json_schema_extra": {
            "examples": [
                {"name": "Widget", "description": "A useful widget"},
                {"name": "Gadget"},
            ]
        }
    }


# ---------------------------------------------------------------------------
# In-memory "database" for demonstration purposes
# ---------------------------------------------------------------------------

_items: dict[int, Item] = {
    1: Item(id=1, name="Widget", description="A useful widget"),
    2: Item(id=2, name="Gadget", description="A fancy gadget"),
}

_next_id: int = 3


# ---------------------------------------------------------------------------
# Endpoints
# ---------------------------------------------------------------------------

@router.get(
    "/",
    summary="List all items",
    description="Returns the complete collection of items currently stored in "
    "the in-memory database.  The list is **not** paginated.",
    response_description="A JSON array of Item objects.",
)
async def list_items() -> list[Item]:
    """Return every item currently stored.

    Example response:
    ```json
    [
      {"id": 1, "name": "Widget", "description": "A useful widget"},
      {"id": 2, "name": "Gadget", "description": "A fancy gadget"}
    ]
    ```
    """
    return list(_items.values())


@router.get(
    "/{item_id}",
    summary="Get an item by ID",
    description="Looks up a single item using its unique integer ID. "
    "Returns **404** if the item does not exist.",
    response_description="The requested Item object.",
    responses={
        404: {
            "description": "Item not found.",
            "content": {
                "application/json": {
                    "example": {"detail": "Item not found"}
                }
            },
        }
    },
)
async def get_item(
    item_id: Annotated[
        int,
        Path(
            description="The unique identifier of the item to retrieve.",
            examples=[1],
            ge=1,
        ),
    ],
) -> Item:
    """Retrieve a single item by its ID.

    - **item_id**: must be a positive integer that corresponds to an
      existing item.
    """
    item = _items.get(item_id)
    if item is None:
        raise HTTPException(status_code=404, detail="Item not found")
    return item


@router.post(
    "/",
    status_code=201,
    summary="Create a new item",
    description="Creates a new item with an auto-generated ID and adds it to "
    "the in-memory store. The created item (including its new ID) "
    "is returned in the response.",
    response_description="The newly created Item object.",
)
async def create_item(payload: ItemCreate) -> Item:
    """Create a new item and return it.

    - **name**: required, 1-128 characters.
    - **description**: optional, up to 512 characters.
    """
    global _next_id
    item = Item(id=_next_id, **payload.model_dump())
    _items[_next_id] = item
    _next_id += 1
    return item


@router.delete(
    "/{item_id}",
    status_code=204,
    summary="Delete an item",
    description="Permanently removes the item identified by **item_id** from "
    "the store. Returns **404** if the item does not exist.",
    response_description="No content – the item was deleted successfully.",
    responses={
        404: {
            "description": "Item not found.",
            "content": {
                "application/json": {
                    "example": {"detail": "Item not found"}
                }
            },
        }
    },
)
async def delete_item(
    item_id: Annotated[
        int,
        Path(
            description="The unique identifier of the item to delete.",
            examples=[1],
            ge=1,
        ),
    ],
) -> None:
    """Delete an item by its ID.

    - **item_id**: must correspond to an existing item, otherwise
      a 404 error is returned.
    """
    if item_id not in _items:
        raise HTTPException(status_code=404, detail="Item not found")
    del _items[item_id]
