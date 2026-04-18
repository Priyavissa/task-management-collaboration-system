from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
import models
from database import get_db
from auth import get_current_user

router = APIRouter(prefix="/notifications", tags=["Notifications"])


@router.get("/")
def get_notifications(
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user)
):
    notifications = db.query(models.Notification).filter(models.Notification.user_id == int(user_id)).all()
    return notifications