from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware

import models
from database import engine

# routers
from routes import auth_routes, project_routes, task_routes, analytics_routes, notification_routes, user_routes

# auth
from auth import get_current_user

# Create tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_routes.router)
app.include_router(project_routes.router)
app.include_router(task_routes.router)
app.include_router(analytics_routes.router)
app.include_router(notification_routes.router)
app.include_router(user_routes.router)

# test auth endpoint
@app.get("/test-auth")
def test_auth(user_id: str = Depends(get_current_user)):
    return {"message": f"Auth working for user {user_id}"}