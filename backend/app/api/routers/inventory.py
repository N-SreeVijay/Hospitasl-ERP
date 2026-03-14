from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.inventory_item import InventoryItem

router = APIRouter(prefix="/inventory", tags=["inventory"])


@router.get("")
def list_inventory(db: Session = Depends(get_db)) -> list[dict]:
    rows = db.scalars(select(InventoryItem).order_by(InventoryItem.name.asc())).all()
    return [
        {
            "id": i.id,
            "name": i.name,
            "category": i.category,
            "stock_quantity": i.stock_quantity,
            "min_stock": i.min_stock,
            "unit": i.unit,
            "status": i.status
        }
        for i in rows
    ]
