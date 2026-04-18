from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
import models
from database import get_db
from auth import get_current_user
from sqlalchemy import func

router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/tasks")
def get_task_analytics(
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user)
):
    
    # Total tasks
    total_tasks = db.query(models.Task).count()

    # Completed tasks
    completed_tasks = db.query(models.Task).filter(models.Task.status == "completed").count()

    # Pending tasks
    pending_tasks = db.query(models.Task).filter(models.Task.status == "pending").count()

    # Tasks per project
    tasks_per_project = (
        db.query(models.Task.project_id, func.count(models.Task.id))
        .group_by(models.Task.project_id)
        .all()
    )

    project_data = [
        {"project_id": proj_id, "task_count": count}
        for proj_id, count in tasks_per_project
    ]

    return {
        "total_tasks": total_tasks,
        "completed_tasks": completed_tasks,
        "pending_tasks": pending_tasks,
        "tasks_per_project": project_data
    }