from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
import models, schemas
from database import SessionLocal, engine, Base

# Datenbanktabellen erstellen, falls noch nicht vorhanden
Base.metadata.create_all(bind=engine)

app = FastAPI(title="JF-Planer")

# DB-Session-Dependency

from typing import List
from datetime import datetime
from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from database import SessionLocal, engine

import models
import schemas
from models import Person
from schemas import PersonCreate, PersonRead
from models import AttendanceStatus

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

DATABASE_URL = "sqlite:///./test.db"  # Beispiel SQLite, ersetze ggf.

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Tabellen erstellen (einmalig beim Start)
models.Base.metadata.create_all(bind=engine)

app = FastAPI()

origins = [
    "http://localhost:5173",  # Dein Frontend
    "http://localhost:8000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# DB-Session Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Dienst erstellen
@app.post("/events/", response_model=schemas.Event)
def create_event(event: schemas.EventCreate, db: Session = Depends(get_db)):
    db_event = models.Event(**event.dict())

@app.post("/events/", response_model=schemas.EventRead)
def create_event(event: schemas.EventCreate, db: Session = Depends(get_db)):
    db_event = models.Event(
        title=event.title,
        start=event.start,
        end=event.end,
        location=event.location,
        created_by=event.created_by,
        theme=event.theme,
        note=event.note
    )
    db.add(db_event)
    db.commit()
    db.refresh(db_event)
    return db_event

# Alle Dienste abrufen
@app.get("/events/", response_model=list[schemas.Event])
def read_events(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return db.query(models.Event).offset(skip).limit(limit).all()

# Einzelnen Dienst abrufen
@app.get("/events/{event_id}", response_model=schemas.Event)
def read_event(event_id: int, db: Session = Depends(get_db)):
    event = db.query(models.Event).filter(models.Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    return event

@app.post("/persons/", response_model=schemas.PersonRead)
def create_person(person: schemas.PersonCreate, db: Session = Depends(get_db)):
    db_person = models.Person(**person.dict())
    db.add(db_person)
    db.commit()
    db.refresh(db_person)
    return db_person

@app.post("/injuries/", response_model=schemas.InjuryRead)
def create_injury(injury: schemas.InjuryCreate, db: Session = Depends(get_db)):
    db_injury = models.Injury(**injury.dict())
    db.add(db_injury)
    db.commit()
    db.refresh(db_injury)
    return db_injury

@app.post("/attendances/", response_model=schemas.AttendanceRead)
def create_attendance(attendance: schemas.AttendanceCreate, db: Session = Depends(get_db)):
    db_attendance = models.Attendance(
        event_id=attendance.event_id,  # <- hinzufügen
        person_id=attendance.person_id,
        status=attendance.status
    )
    db.add(db_attendance)
    db.commit()
    db.refresh(db_attendance)
    return db_attendance


@app.get("/injuries/", response_model=list[schemas.InjuryRead])
def list_injuries(db: Session = Depends(get_db)):
    return db.query(models.Injury).all()

@app.get("/persons/", response_model=list[schemas.PersonRead])
def get_all_persons(db: Session = Depends(get_db)):
    return db.query(models.Person).all()

@app.get("/events/", response_model=List[schemas.EventRead])
def read_events(db: Session = Depends(get_db)):
    events = db.query(models.Event).order_by(models.Event.start.desc()).all()
    return events

@app.get("/events/{event_id}", response_model=schemas.EventRead)
def get_event(event_id: int, db: Session = Depends(get_db)):
    event = db.query(models.Event).filter(models.Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    return event

@app.get("/events/{event_id}/attendances", response_model=list[schemas.AttendanceRead])
def get_event_attendances(event_id: int, db: Session = Depends(get_db)):
    return db.query(models.Attendance).filter(models.Attendance.event_id == event_id).all()

@app.put("/persons/{person_id}", response_model=schemas.PersonRead)
def update_person(person_id: int, person: schemas.PersonUpdate, db: Session = Depends(get_db)):
    db_person = db.query(models.Person).get(person_id)
    if not db_person:
        raise HTTPException(status_code=404, detail="Person not found")
    for key, value in person.dict(exclude_unset=True).items():
        setattr(db_person, key, value)
    db.commit()
    db.refresh(db_person)
    return db_person

@app.put("/attendances/{attendance_id}", response_model=schemas.AttendanceRead)
def update_attendance(attendance_id: int, updated: schemas.AttendanceCreate, db: Session = Depends(get_db)):
    db_attendance = db.query(models.Attendance).filter(models.Attendance.id == attendance_id).first()
    if not db_attendance:
        raise HTTPException(status_code=404, detail="Eintrag nicht gefunden.")
    for key, value in updated.dict().items():
        setattr(db_attendance, key, value)
    db.commit()
    db.refresh(db_attendance)
    return db_attendance

@app.delete("/persons/{person_id}")
def delete_person(person_id: int, db: Session = Depends(get_db)):
    db_person = db.query(models.Person).get(person_id)
    if not db_person:
        raise HTTPException(status_code=404, detail="Person not found")
    db.delete(db_person)
    db.commit()
    return {"detail": "Person deleted"}

@app.put("/events/{event_id}", response_model=schemas.EventRead)
def update_event(event_id: int, updated_event: schemas.EventUpdate, db: Session = Depends(get_db)):
    db_event = db.query(models.Event).filter(models.Event.id == event_id).first()
    if not db_event:
        raise HTTPException(status_code=404, detail="Event not found")

    update_data = updated_event.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_event, key, value)

    db.commit()
    db.refresh(db_event)
    return db_event