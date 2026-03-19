import React, { useState } from 'react';
import './App.css'; 

const INITIAL_EVENTS = [
  { id: 1, name: "Tech Summit 2026", capacity: 50, registered: 42 },
  { id: 2, name: "React Bootcamp", capacity: 15, registered: 14 },
  { id: 3, name: "AI Seminar", capacity: 100, registered: 85 },
];

export default function App() {
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [participants, setParticipants] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [msg, setMsg] = useState("");

  
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  
  const handleRegister = (e) => {
    e.preventDefault();
    if (!selectedEventId) return alert("Please select an event from the list!");

    const event = events.find(ev => ev.id === selectedEventId);
    if (event.registered < event.capacity) {
      
      setEvents(events.map(ev => 
        ev.id === event.id ? { ...ev, registered: ev.registered + 1 } : ev
      ));

      
      setParticipants([{
        id: Date.now(),
        ...formData,
        eventName: event.name,
        eventId: event.id
      }, ...participants]);

      setMsg("Registration Successful!");
      setFormData({ name: '', email: '' });
      setTimeout(() => setMsg(""), 3000);
    } else {
      alert("This event is at full capacity!");
    }
  };

  
  const handleCancel = (pId, eId) => {
    setParticipants(participants.filter(p => p.id !== pId));
    setEvents(events.map(ev => 
      ev.id === eId ? { ...ev, registered: ev.registered - 1 } : ev
    ));
  };

  return (
    <div className="container">
      
      <header className="header">
        <div>
          <h3 style={{margin: 0}}>Event Registration System</h3>
        </div>
        {msg && <div style={{color: 'green', fontWeight: 'bold'}}>{msg}</div>}
      </header>

      <div className="dashboard-grid">
        <div className="main-content">
          {/* Component 2: Event Cards */}
          <h2 style={{fontSize: '1.2rem'}}>Available Events</h2>
          <div className="event-grid">
            {events.map(ev => (
              <div 
                key={ev.id} 
                className={`card ${selectedEventId === ev.id ? 'selected' : ''}`}
                onClick={() => setSelectedEventId(ev.id)}
              >
                <div style={{display:'flex', justifyContent:'space-between', fontSize:'0.7rem'}}>
                  <span>STATUS: {ev.registered >= ev.capacity ? 'FULL' : 'OPEN'}</span>
                  <span>ID: {ev.id}</span>
                </div>
                <h3 style={{margin: '10px 0'}}>{ev.name}</h3>
                
                {/* Capacity Counter logic */}
                <div className="progress-container">
                  <div className="progress-bar" style={{ width: `${(ev.registered/ev.capacity)*100}%` }}></div>
                </div>
                <small>{ev.registered} / {ev.capacity} registered</small>
              </div>
            ))}
          </div>

          {/* Component 3: Participant Table */}
          <div className="table-container">
            <h4 style={{padding: '1rem', margin: 0}}>Participant List</h4>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Event</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {participants.length === 0 ? (
                  <tr><td colSpan="3" style={{textAlign:'center', color:'#94a3b8'}}>No participants yet.</td></tr>
                ) : (
                  participants.map(p => (
                    <tr key={p.id}>
                      <td>
                        <strong>{p.name}</strong><br/>
                        <small>{p.email}</small>
                      </td>
                      <td>{p.eventName}</td>
                      <td>
                        <button className="btn-cancel" onClick={() => handleCancel(p.id, p.eventId)}>Cancel</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <aside>
          <div className="form-container">
            <h3>Register</h3>
            <form onSubmit={handleRegister}>
              <div className="form-group">
                <label>Full Name</label>
                <input name="name" value={formData.name} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} required />
              </div>
              <button type="submit" className="btn-submit">Register Now</button>
            </form>
          </div>
          
          {/* Component 5: Summary Stats */}
          <div className="card" style={{marginTop: '1rem', cursor: 'default'}}>
            <p style={{color:'#64748b', margin: 0, fontSize: '0.8rem'}}>TOTAL SYSTEM ENTRIES</p>
            <h2 style={{margin: '5px 0'}}>{participants.length}</h2>
          </div>
        </aside>
      </div>
    </div>
  );
}