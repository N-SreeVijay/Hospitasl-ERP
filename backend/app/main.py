from pathlib import Path

from fastapi import Depends, FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from app.api.routers import router_configs
from app.core.config import settings
from app.core.realtime import get_realtime_manager
from app.core.rbac import get_module_roles
from app.core.security import require_roles
from app.db.base import Base
from app.db.seed import seed_data
from app.db.session import SessionLocal, engine


app = FastAPI(title=settings.app_name, version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

for module_name, router in router_configs:
    if module_name in {"health", "auth"}:
        app.include_router(router, prefix="/api")
        continue

    allowed_roles = get_module_roles(module_name)
    app.include_router(
        router,
        prefix="/api",
        dependencies=[Depends(require_roles(allowed_roles))],
    )


@app.on_event("startup")
def on_startup() -> None:
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        seed_data(db)


BASE_DIR = Path(__file__).resolve().parent.parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"
WEB_DIR = FRONTEND_DIR / "dist"

# Serve Vite assets
if WEB_DIR.exists():
    app.mount("/assets", StaticFiles(directory=WEB_DIR / "assets"), name="assets")

@app.get("/{full_path:path}")
def serve_react_app(full_path: str) -> FileResponse:
    # If API call, don't handle here (should be caught by routers)
    if full_path.startswith("api"):
        pass
        
    index_file = WEB_DIR / "index.html"
    if index_file.exists():
        return FileResponse(index_file)
    
    return FileResponse(FRONTEND_DIR / "index.html")



@app.websocket("/api/realtime/ws")
async def realtime_ws(websocket: WebSocket) -> None:
    manager = get_realtime_manager()
    await manager.connect(websocket)
    try:
        while True:
            await websocket.receive_text()
    except WebSocketDisconnect:
        await manager.disconnect(websocket)
    except Exception:
        await manager.disconnect(websocket)
