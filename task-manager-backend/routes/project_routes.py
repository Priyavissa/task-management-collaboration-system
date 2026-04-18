from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
import models, schemas
from database import get_db
from auth import get_current_user

router = APIRouter(prefix="/projects", tags=["Projects"])

# CREATE PROJECT
@router.post("/")
def create_project(
    project: schemas.ProjectCreate,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user)
):
    new_project = models.Project(
        project_name=project.project_name,
        description=project.description,
        owner_id=int(user_id)
    )

    db.add(new_project)
    db.commit()
    db.refresh(new_project)

    return {"message": "Project created successfully"}


# GET PROJECTS
@router.get("/")
def get_projects(
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user)
):
    projects = db.query(models.Project).filter(models.Project.owner_id == int(user_id)).all()
    return projects


# UPDATE PROJECT
@router.put("/{project_id}")
def update_project(
    project_id: int,
    updated_project: schemas.ProjectCreate,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user)
):
    project = db.query(models.Project).filter(models.Project.id == project_id).first()

    if not project:
        return {"error": "Project not found"}

    project.project_name = updated_project.project_name
    project.description = updated_project.description

    db.commit()
    db.refresh(project)

    return {"message": "Project updated successfully"}


# DELETE PROJECT
@router.delete("/{project_id}")
def delete_project(
    project_id: int,
    db: Session = Depends(get_db),
    user_id: str = Depends(get_current_user)
):
    project = db.query(models.Project).filter(models.Project.id == project_id).first()

    if not project:
        return {"error": "Project not found"}

    db.delete(project)
    db.commit()

    return {"message": "Project deleted successfully"}