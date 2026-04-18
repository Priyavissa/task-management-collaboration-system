from sqlalchemy import Column, Integer, String
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String, unique=True, index=True)
    password = Column(String)

from sqlalchemy import Column, Integer, String, ForeignKey
from database import Base

class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    project_name = Column(String)
    description = Column(String)
    owner_id = Column(Integer, ForeignKey("users.id"))   

from sqlalchemy import Column, Integer, String, ForeignKey, Date

class Task(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    description = Column(String)
    status = Column(String)  
    due_date = Column(Date)

    project_id = Column(Integer, ForeignKey("projects.id"))    
    assigned_to = Column(Integer, nullable=True)

class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer)
    message = Column(String)    
