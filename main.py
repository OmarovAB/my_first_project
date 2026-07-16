from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
from typing import List, Optional
import uvicorn

app = FastAPI(title="TaskFlow API")

# Mount static files
app.mount("/static", StaticFiles(directory="static"), name="static")

# Templates
templates = Jinja2Templates(directory="templates")

# Models
class Task(BaseModel):
    id: Optional[int] = None
    text: str
    completed: bool = False
    created_at: Optional[str] = None

class TaskUpdate(BaseModel):
    text: Optional[str] = None
    completed: Optional[bool] = None

# In-memory storage (replace with database in production)
tasks_db: List[Task] = []
next_id = 1

@app.get("/", response_class=HTMLResponse)
async def read_root(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})

@app.get("/api/tasks", response_model=List[Task])
async def get_tasks():
    return tasks_db

@app.post("/api/tasks", response_model=Task)
async def create_task(task: Task):
    global next_id
    task.id = next_id
    next_id += 1
    task.created_at = None  # Will be set by client
    tasks_db.append(task)
    return task

@app.patch("/api/tasks/{task_id}", response_model=Task)
async def update_task(task_id: int, task_update: TaskUpdate):
    for i, task in enumerate(tasks_db):
        if task.id == task_id:
            if task_update.completed is not None:
                tasks_db[i].completed = task_update.completed
            if task_update.text is not None:
                tasks_db[i].text = task_update.text
            return tasks_db[i]
    return None

@app.delete("/api/tasks/{task_id}")
async def delete_task(task_id: int):
    global tasks_db
    tasks_db = [task for task in tasks_db if task.id != task_id]
    return {"message": "Task deleted"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
