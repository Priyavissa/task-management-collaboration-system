from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
import models, schemas
from database import get_db
from datetime import datetime
from auth import get_current_user

router = APIRouter(prefix="/tasks", tags=["Tasks"])

# CREATE TASK
@router.post("/")
def create_task(
    task: schemas.TaskCreate,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user)
):
    due_date_obj = datetime.strptime(task.due_date, "%Y-%m-%d").date()

    new_task = models.Task(
        title=task.title,
        description=task.description,
        status=task.status,
        due_date=due_date_obj,
        project_id=task.project_id,
        assigned_to=None
    )

    db.add(new_task)
    db.commit()
    db.refresh(new_task)

    # IMPORTANT: return id
    return {
        "id": new_task.id,
        "message": "Task created successfully"
    }


# GET TASKS
@router.get("/{project_id}")
def get_tasks(
    project_id: int,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user)
):
    tasks = db.query(models.Task).filter(models.Task.project_id == project_id).all()

    result = []
    for task in tasks:
            print("Assigned To value:", task.assigned_to)
            result.append({
            "id": task.id,
            "title": task.title,
            "description": task.description,
            "status": task.status,
            "due_date": task.due_date,
            "assigned_to": task.assigned_to   
        })

    return result


# ASSIGN TASK
@router.post("/{task_id}/assign")
def assign_task(
    task_id: int,
    user_id: int = Query(...),
    db: Session = Depends(get_db)
):
    task = db.query(models.Task).filter(models.Task.id == task_id).first()

    if not task:
        return {"error": "Task not found"}

    task.assigned_to = user_id
    db.commit()
    db.refresh(task)

    return {"message": "Task assigned successfully"}