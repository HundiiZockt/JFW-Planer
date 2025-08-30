from pydantic import BaseModel
from datetime import datetime
from pydantic import BaseModel, validator
from typing import List, Optional
from datetime import datetime, date
from models import AttendanceStatus


# --------- Notes ---------
class NoteBase(BaseModel):
    content: str
    created_at: Optional[datetime]
    created_by: Optional[str]

    class Config:
        orm_mode = True

class NoteCreate(NoteBase):
    pass

class NoteRead(NoteBase):
    id: int


# --------- Images ---------
class ImageBase(BaseModel):
    filename: str

class ImageCreate(ImageBase):
    pass

class ImageRead(ImageBase):
    id: int

    class Config:
        orm_mode = True


# --------- Persons ---------
class PersonBase(BaseModel):
    name: str
    birthdate: date
    role: str
    joined_at: date

class PersonCreate(PersonBase):
    pass

class PersonUpdate(BaseModel):
    name: Optional[str]
    birthdate: Optional[date]
    role: Optional[str]
    joined_at: Optional[date]

class PersonRead(PersonBase):
    id: int

    class Config:
        orm_mode = True


# --------- Events ---------
class EventBase(BaseModel):
    title: str
    start: datetime
    end: datetime
    location: Optional[str]
    created_by: Optional[str]
    theme: Optional[str]
    note: Optional[str]  # Bleibt als Textfeld im Event

class EventCreate(EventBase):
    pass

class EventRead(EventBase):
    id: int
    media: List[ImageRead] = []

    class Config:
        orm_mode = True

class Event(EventBase):
    id: int

    class Config:
        orm_mode = True

class EventUpdate(BaseModel):
    title: Optional[str] = None
    theme: Optional[str] = None
    date: Optional[datetime] = None
    note: Optional[str] = None

# --------- Attendance ---------
class AttendanceBase(BaseModel):
    person_id: int
    event_id: int
    status: AttendanceStatus

class AttendanceCreate(AttendanceBase):
    event_id: int
    person_id: int
    status: AttendanceStatus

class AttendanceRead(AttendanceBase):
    id: int
    person: PersonRead

    class Config:
        orm_mode = True


# --------- EventDetail ---------
class EventDetail(EventRead):
    attendances: List[AttendanceRead] = []


# --------- Injuries ---------
class InjuryCreate(BaseModel):
    person_id: int
    event_id: int
    description: str

class InjuryRead(BaseModel):
    id: int
    person_id: int
    event_id: int
    description: str

    class Config:
        orm_mode = True

# --------- Inventory ---------
class InventoryItemBase(BaseModel):
    name: str
    category: str
    serial_number: Optional[str] = None
    assigned_to: Optional[int] = None
    status: str = "Einsatzbereit"
    next_check: Optional[datetime] = None
    notes: Optional[str] = None

class InventoryItemCreate(InventoryItemBase):
    pass

class InventoryItemRead(InventoryItemBase):
    id: int

    class Config:
        orm_mode = True
