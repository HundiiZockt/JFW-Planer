from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime
from database import Base
from sqlalchemy import Column, Integer, String, DateTime, Text, ForeignKey, Date
from sqlalchemy.orm import relationship, declarative_base
from datetime import datetime
from enum import Enum
from sqlalchemy import Enum as SqlEnum

Base = declarative_base()
class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    location = Column(String)
    created_by = Column(String)
    start = Column(DateTime, nullable=False)   # neu: start statt date
    end = Column(DateTime, nullable=False)
    location = Column(String, nullable=True)
    created_by = Column(String, nullable=True)
    theme = Column(String, nullable=True)
    note = Column(Text, nullable=True)  # Optional, falls nicht immer vorhanden

    media = relationship("Image", back_populates="event", cascade="all, delete-orphan")

class Image(Base):
    __tablename__ = "images"

    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String, nullable=False)

    event_id = Column(Integer, ForeignKey("events.id"))
    event = relationship("Event", back_populates="media")

class Person(Base):
    __tablename__ = "persons"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    birthdate = Column(Date, nullable=False)
    role = Column(String, nullable=False)  # "Mitglied" oder "Ausbilder"
    joined_at = Column(Date, nullable=False)

class Injury(Base):
    __tablename__ = "injuries"
    id = Column(Integer, primary_key=True, index=True)
    person_id = Column(Integer, ForeignKey("persons.id"))
    event_id = Column(Integer, ForeignKey("events.id"))
    description = Column(String)

    person = relationship("Person")
    event = relationship("Event")

class AttendanceStatus(str, Enum):
    anwesend = "Anwesend"
    entschuldigt = "Entschuldigt"
    unentschuldigt = "Unentschuldigt"

class Attendance(Base):
    __tablename__ = "attendances"
    id = Column(Integer, primary_key=True, index=True)
    event_id = Column(Integer, ForeignKey("events.id"))
    person_id = Column(Integer, ForeignKey("persons.id"))
    status = Column(SqlEnum(AttendanceStatus), default=AttendanceStatus.unentschuldigt)

    event = relationship("Event", back_populates="attendances")
    person = relationship("Person")

Event.attendances = relationship("Attendance", back_populates="event", cascade="all, delete-orphan")

class InventoryItem(Base):
    __tablename__ = "inventory"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    category = Column(String, nullable=False)  # Kleidung, Gerät, Verbrauchsmaterial
    serial_number = Column(String, unique=True, nullable=True)
    assigned_to = Column(Integer, ForeignKey("persons.id"), nullable=True)
    status = Column(String, default="Einsatzbereit")  # Einsatzbereit, Wartung, Defekt
    next_check = Column(DateTime, nullable=True)
    notes = Column(Text, nullable=True)