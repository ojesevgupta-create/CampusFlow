
import { useState, useEffect } from 'react';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL;

async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || data.error || 'Something went wrong');
  }

  return data;
}

function App() {
  const [activePage, setActivePage] = useState('Dashboard');

  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editedTaskTitle, setEditedTaskTitle] = useState('');

  const [timetable, setTimetable] = useState([]);
  const [newSubject, setNewSubject] = useState('');
  const [newDay, setNewDay] = useState('Monday');
  const [newTime, setNewTime] = useState('');
  const [editingTimetableId, setEditingTimetableId] = useState(null);
  const [editedSubject, setEditedSubject] = useState('');
  const [editedDay, setEditedDay] = useState('Monday');
  const [editedTime, setEditedTime] = useState('');

  const [notes, setNotes] = useState([]);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');

  const [editingNoteId, setEditingNoteId] = useState(null);
  const [editedNoteTitle, setEditedNoteTitle] = useState('');
  const [editedNoteContent, setEditedNoteContent] = useState('');
  const [error, setError] = useState('');

  // Load data from MongoDB
  useEffect(() => {
    async function loadData() {
      try {
        setError('');

        const [taskData, timetableData, noteData] = await Promise.all([
          apiRequest('/tasks'),
          apiRequest('/timetable'),
          apiRequest('/notes'),
        ]);

        setTasks(taskData.map(task => ({
          ...task,
          id: task._id,
          done: task.completed,
          category: 'Personal',
          time: 'Anytime',
        })));

        setTimetable(timetableData.map(entry => ({
          ...entry,
          id: entry._id,
        })));

        setNotes(noteData.map(note => ({
          ...note,
          id: note._id,
        })));
      } catch (err) {
        setError(err.message);
        console.error('Loading error:', err);
      }
    }

    loadData();
  }, []);

  const completed = tasks.filter(task => task.done).length;
  const pending = tasks.length - completed;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const navigation = [
    { name: 'Dashboard', icon: '▦' },
    { name: 'My Tasks', icon: '✓' },
    { name: 'Timetable', icon: '▤' },
    { name: 'My Notes', icon: '▧' },
  ];

  // Add task
  async function addTask(event) {
    event.preventDefault();

    if (!newTask.trim()) return;

    try {
      const savedTask = await apiRequest('/tasks', {
        method: 'POST',
        body: JSON.stringify({
          title: newTask.trim(),
          completed: false,
        }),
      });

      setTasks(prev => [
        ...prev,
        {
          ...savedTask,
          id: savedTask._id,
          done: savedTask.completed,
          category: 'Personal',
          time: 'Anytime',
        },
      ]);

      setNewTask('');
      setError('');
    } catch (err) {
      setError(err.message);
      console.error('Add task error:', err);
    }
  }

  // Start editing a task
  function startEditingTask(task) {
    setEditingTaskId(task.id);
    setEditedTaskTitle(task.title);
    setError('');
  }

  // Cancel editing
  function cancelEditingTask() {
    setEditingTaskId(null);
    setEditedTaskTitle('');
  }

  // Save edited task to MongoDB
  async function saveEditedTask(id) {
    if (!editedTaskTitle.trim()) {
      setError('Task title cannot be empty.');
      return;
    }

    try {
      const updatedTask = await apiRequest(`/tasks/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          title: editedTaskTitle.trim(),
        }),
      });

      setTasks(prev => prev.map(task =>
        task.id === id
          ? { ...task, title: updatedTask.title }
          : task
      ));

      cancelEditingTask();
      setError('');
    } catch (err) {
      setError(err.message);
      console.error('Edit task error:', err);
    }
  }

  // Complete or uncomplete task
  async function toggleTask(id) {
    const task = tasks.find(item => item.id === id);
    if (!task) return;

    try {
      const updatedTask = await apiRequest(`/tasks/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          completed: !task.done,
        }),
      });

      setTasks(prev => prev.map(item =>
        item.id === id
          ? { ...item, done: updatedTask.completed }
          : item
      ));

      setError('');
    } catch (err) {
      setError(err.message);
      console.error('Update task error:', err);
    }
  }

  // Delete task
  async function deleteTask(id) {
    try {
      await apiRequest(`/tasks/${id}`, {
        method: 'DELETE',
      });

      setTasks(prev => prev.filter(task => task.id !== id));

      if (editingTaskId === id) {
        cancelEditingTask();
      }

      setError('');
    } catch (err) {
      setError(err.message);
      console.error('Delete task error:', err);
    }
  }

  // Add timetable entry
  async function addTimetableEntry(event) {
    event.preventDefault();

    if (!newSubject.trim() || !newTime) return;

    try {
      const savedEntry = await apiRequest('/timetable', {
        method: 'POST',
        body: JSON.stringify({
          subject: newSubject.trim(),
          day: newDay,
          time: newTime,
        }),
      });

      setTimetable(prev => [
        ...prev,
        { ...savedEntry, id: savedEntry._id },
      ]);

      setNewSubject('');
      setNewTime('');
      setError('');
    } catch (err) {
      setError(err.message);
      console.error('Add timetable error:', err);
    }
  }

  // Delete timetable entry
  async function deleteTimetableEntry(id) {
    try {
      await apiRequest(`/timetable/${id}`, {
        method: 'DELETE',
      });

      setTimetable(prev => prev.filter(entry => entry.id !== id));
      setError('');
    } catch (err) {
      setError(err.message);
      console.error('Delete timetable error:', err);
    }
  }

// Start editing a timetable entry
function startEditingTimetable(entry) {
  setEditingTimetableId(entry.id);
  setEditedSubject(entry.subject);
  setEditedDay(entry.day);
  setEditedTime(entry.time);
  setError('');
}

// Cancel timetable editing
function cancelEditingTimetable() {
  setEditingTimetableId(null);
  setEditedSubject('');
  setEditedDay('Monday');
  setEditedTime('');
}

// Save edited timetable entry to MongoDB
async function saveEditedTimetable(id) {
  if (!editedSubject.trim() || !editedDay.trim() || !editedTime.trim()) {
    setError('Subject, day and time cannot be empty.');
    return;
  }

  try {
    const updatedEntry = await apiRequest(`/timetable/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({
        subject: editedSubject.trim(),
        day: editedDay.trim(),
        time: editedTime.trim(),
      }),
    });

    setTimetable(prev =>
      prev.map(entry =>
        entry.id === id
          ? {
              ...entry,
              subject: updatedEntry.subject,
              day: updatedEntry.day,
              time: updatedEntry.time,
            }
          : entry
      )
    );

    cancelEditingTimetable();
    setError('');
  } catch (err) {
    setError(err.message);
    console.error('Edit timetable error:', err);
  }
}


  // Add note
  async function addNote(event) {
    event.preventDefault();

    if (!noteTitle.trim() || !noteContent.trim()) return;

    try {
      const savedNote = await apiRequest('/notes', {
        method: 'POST',
        body: JSON.stringify({
          title: noteTitle.trim(),
          content: noteContent.trim(),
        }),
      });

      setNotes(prev => [
        ...prev,
        { ...savedNote, id: savedNote._id },
      ]);

      setNoteTitle('');
      setNoteContent('');
      setError('');
    } catch (err) {
      setError(err.message);
      console.error('Add note error:', err);
    }
  }

  // Delete note
  async function deleteNote(id) {
    try {
      await apiRequest(`/notes/${id}`, {
        method: 'DELETE',
      });

      setNotes(prev => prev.filter(note => note.id !== id));
      setError('');
    } catch (err) {
      setError(err.message);
      console.error('Delete note error:', err);
    }
  }
  function startEditingNote(note) {
  setEditingNoteId(note.id);
  setEditedNoteTitle(note.title);
  setEditedNoteContent(note.content);
  setError('');
}

// Cancel editing a note
function cancelEditingNote() {
  setEditingNoteId(null);
  setEditedNoteTitle('');
  setEditedNoteContent('');
}

// Save edited note to MongoDB
async function saveEditedNote(id) {
  if (!editedNoteTitle.trim() || !editedNoteContent.trim()) {
    setError('Note title and content cannot be empty.');
    return;
  }

  try {
    const updatedNote = await apiRequest(`/notes/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({
        title: editedNoteTitle.trim(),
        content: editedNoteContent.trim(),
      }),
    });

    setNotes(prev => prev.map(note =>
      note.id === id
        ? {
            ...note,
            title: updatedNote.title,
            content: updatedNote.content,
          }
        : note
    ));

    cancelEditingNote();
    setError('');
  } catch (err) {
    setError(err.message);
    console.error('Edit note error:', err);
  }
}

  // Display individual task
  function renderTask(task) {
    const isEditing = editingTaskId === task.id;

    return (
      <div className="task-item" key={task.id}>
        <button
          className={`task-check ${task.done ? 'checked' : ''}`}
          onClick={() => toggleTask(task.id)}
          aria-label={task.done ? 'Mark as pending' : 'Mark as completed'}
        >
          {task.done ? '✓' : ''}
        </button>

        <div className="task-details">
          {isEditing ? (
            <input
              value={editedTaskTitle}
              onChange={event => setEditedTaskTitle(event.target.value)}
              onKeyDown={event => {
                if (event.key === 'Enter') saveEditedTask(task.id);
                if (event.key === 'Escape') cancelEditingTask();
              }}
              autoFocus
              aria-label="Edit task title"
            />
          ) : (
            <>
              <span className={task.done ? 'task-done' : ''}>
                {task.title}
              </span>
              <small>{task.category} · {task.time}</small>
            </>
          )}
        </div>

        <span className={`task-status ${task.done ? 'status-done' : 'status-pending'}`}>
          {task.done ? 'Completed' : 'Pending'}
        </span>

        {isEditing ? (
          <>
            <button
              className="text-button"
              onClick={() => saveEditedTask(task.id)}
            >
              Save
            </button>

            <button
              className="delete-button"
              onClick={cancelEditingTask}
              aria-label="Cancel editing"
            >
              ×
            </button>
          </>
        ) : (
          <>
            <button
              className="text-button"
              onClick={() => startEditingTask(task)}
            >
              Edit
            </button>

            <button
              className="delete-button"
              onClick={() => deleteTask(task.id)}
              aria-label={`Delete ${task.title}`}
            >
              ×
            </button>
          </>
        )}
      </div>
    );
  }

  // Dashboard
  function renderDashboard() {
    return (
      <>
        <section className="welcome-section">
          <div>
            <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>
            <h1 className="welcome-text">Hey, Student! 👋</h1>
            <p>Let's make today productive. One task at a time.</p>
          </div>
          <div className="welcome-art">✦</div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">
              <span>Total Tasks</span>
              <span className="stat-icon purple">▦</span>
            </div>
            <h2>{tasks.length}</h2>
            <p>Tasks in your list</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Completed</span>
              <span className="stat-icon green">✓</span>
            </div>
            <h2>{completed}</h2>
            <p>Tasks finished</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Pending</span>
              <span className="stat-icon orange">◷</span>
            </div>
            <h2>{pending}</h2>
            <p>Tasks left to do</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>My Notes</span>
              <span className="stat-icon blue">▧</span>
            </div>
            <h2>{notes.length}</h2>
            <p>Notes saved</p>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Today's Tasks</h3>
                <p>Keep track of what needs to be done.</p>
              </div>
              <button
                className="text-button"
                onClick={() => setActivePage('My Tasks')}
              >
                View all →
              </button>
            </div>

            <form className="add-task-form" onSubmit={addTask}>
              <input
                value={newTask}
                onChange={event => setNewTask(event.target.value)}
                placeholder="Add a new task..."
              />
              <button type="submit">+ Add</button>
            </form>

            {tasks.length ? tasks.slice(0, 5).map(renderTask) : (
              <p className="empty-state">
                No tasks yet. Add your first task!
              </p>
            )}
          </div>

          <div className="right-column">
            <div className="panel progress-panel">
              <div className="panel-heading">
                <div>
                  <h3>Daily Progress</h3>
                  <p>Your productivity overview</p>
                </div>
              </div>

              <div
                className="progress-circle"
                style={{ '--progress': `${progress}%` }}
              >
                <div className="progress-inner">
                  <strong>{progress}%</strong>
                  <span>Completed</span>
                </div>
              </div>

              <p className="progress-caption">
                {completed} out of {tasks.length} tasks completed
              </p>
            </div>

            <div className="motivation-panel">
              <div className="motivation-icon">✦</div>
              <h3>Keep going!</h3>
              <p>Small steps every day lead to big achievements.</p>
              <span className="motivation-author">— CampusFlow</span>
            </div>
          </div>
        </section>
      </>
    );
  }

  // Notes page
  function renderNotesPage() {
    return (
      <section className="page-section">
        <div className="page-intro">
          <h2>My Notes</h2>
          <p>Save your important ideas, reminders and study notes.</p>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Create a New Note</h3>
              <p>Write down anything you want to remember.</p>
            </div>
          </div>

          <form className="entry-form" onSubmit={addNote}>
            <input
              type="text"
              value={noteTitle}
              onChange={event => setNoteTitle(event.target.value)}
              placeholder="Note title"
            />

            <textarea
              value={noteContent}
              onChange={event => setNoteContent(event.target.value)}
              placeholder="Write your note here..."
              rows="4"
            />

            <button type="submit">+ Add Note</button>
          </form>
        </div>

        <div className="notes-grid">
          {notes.length ? (
            notes.map(note => {
              const isEditing = editingNoteId === note.id;

              return (
                <div className="panel note-card" key={note.id}>
                  {isEditing ? (
                    <>
                      <input
                        value={editedNoteTitle}
                        onChange={event =>
                          setEditedNoteTitle(event.target.value)
                        }
                        placeholder="Note title"
                      />

                      <textarea
                        value={editedNoteContent}
                        onChange={event =>
                          setEditedNoteContent(event.target.value)
                        }
                        placeholder="Note content"
                        rows="5"
                      />

                      <div className="note-card-heading">
                        <button
                          type="button"
                          className="text-button"
                          onClick={() => saveEditedNote(note.id)}
                        >
                          Save
                        </button>

                        <button
                          type="button"
                          className="text-button"
                          onClick={cancelEditingNote}
                        >
                          Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="note-card-heading">
                        <h3>{note.title}</h3>

                        <div>
                          <button
                            type="button"
                            className="text-button"
                            onClick={() => startEditingNote(note)}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="delete-button"
                            onClick={() => deleteNote(note.id)}
                            aria-label={`Delete ${note.title}`}
                          >
                            ×
                          </button>
                        </div>
                      </div>

                      <p>{note.content}</p>
                    </>
                  )}
                </div>
              );
            })
          ) : (
            <p className="empty-state">
              No notes yet. Create your first note!
            </p>
          )}
        </div>
      </section>
    );
  }


  

  // Tasks page
  function renderTasksPage() {
    return (
      <section className="page-section">
        <div className="page-intro">
          <h2>Manage Your Tasks</h2>
          <p>Add tasks, track your progress and stay organised.</p>
        </div>

        <div className="task-summary">
          <div className="summary-box">
            <strong>{tasks.length}</strong>
            <span>Total Tasks</span>
          </div>
          <div className="summary-box">
            <strong>{pending}</strong>
            <span>Pending</span>
          </div>
          <div className="summary-box">
            <strong>{completed}</strong>
            <span>Completed</span>
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>My Task List</h3>
              <p>Check a task when you finish it.</p>
            </div>
          </div>

          <form className="add-task-form" onSubmit={addTask}>
            <input
              value={newTask}
              onChange={event => setNewTask(event.target.value)}
              placeholder="What do you need to do?"
            />
            <button type="submit">+ Add Task</button>
          </form>

          {tasks.length ? tasks.map(renderTask) : (
            <p className="empty-state">
              Your task list is empty. Add a task to get started!
            </p>
          )}
        </div>
      </section>
    );
  }

  // Timetable page
  
function renderTimetablePage() {
  const days = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];

  return (
    <section className="page-section">
      <div className="page-intro">
        <h2>My Timetable</h2>
        <p>Plan your classes and organise your college week.</p>
      </div>

      <div className="panel">
        <div className="panel-heading">
          <div>
            <h3>Add a Class</h3>
            <p>Enter your subject, day and class time.</p>
          </div>
        </div>

        <form className="entry-form" onSubmit={addTimetableEntry}>
          <input
            value={newSubject}
            onChange={event => setNewSubject(event.target.value)}
            placeholder="Subject name"
          />

          <select
            value={newDay}
            onChange={event => setNewDay(event.target.value)}
          >
            {days.map(day => (
              <option key={day} value={day}>{day}</option>
            ))}
          </select>

          <input
            type="time"
            value={newTime}
            onChange={event => setNewTime(event.target.value)}
          />

          <button type="submit">+ Add Class</button>
        </form>
      </div>

      <div className="timetable-grid">
        {days.map(day => {
          const dayEntries = timetable
            .filter(entry => entry.day === day)
            .sort((a, b) => a.time.localeCompare(b.time));

          return (
            <div className="panel day-panel" key={day}>
              <h3>{day}</h3>

              {dayEntries.length ? dayEntries.map(entry => {
                const isEditing = editingTimetableId === entry.id;

                return (
                  <div className="class-entry" key={entry.id}>
                    {isEditing ? (
                      <div style={{ width: '100%' }}>
                        <input
                          value={editedSubject}
                          onChange={event =>
                            setEditedSubject(event.target.value)
                          }
                          placeholder="Subject name"
                        />

                        <select
                          value={editedDay}
                          onChange={event =>
                            setEditedDay(event.target.value)
                          }
                        >
                          {days.map(item => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>

                        <input
                          type="time"
                          value={editedTime}
                          onChange={event =>
                            setEditedTime(event.target.value)
                          }
                        />

                        <div className="note-card-heading">
                          <button
                            type="button"
                            className="text-button"
                            onClick={() => saveEditedTimetable(entry.id)}
                          >
                            Save
                          </button>

                          <button
                            type="button"
                            className="text-button"
                            onClick={cancelEditingTimetable}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div>
                          <strong>{entry.subject}</strong>
                          <span>{entry.time}</span>
                        </div>

                        <div>
                          <button
                            className="text-button"
                            onClick={() => startEditingTimetable(entry)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-button"
                            onClick={() => deleteTimetableEntry(entry.id)}
                            aria-label={`Delete ${entry.subject}`}
                          >
                            ×
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                );
              }) : (
                <p className="empty-state">No classes planned.</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}




  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">C</div>
          <span>
            Campus<span className="brand-light">Flow</span>
          </span>
        </div>

        <p className="nav-label">MENU</p>

        <nav>
          {navigation.map(item => (
            <button
              key={item.name}
              className={`nav-item ${activePage === item.name ? 'active' : ''}`}
              onClick={() => setActivePage(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <strong>Stay organised!</strong>
            <p>Your goals are just a few tasks away.</p>
          </div>

          <div className="profile">
            <div className="avatar">S</div>
            <div>
              <strong>Student</strong>
              <span>My Workspace</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> <strong>{activePage}</strong>
          </div>

          <div className="topbar-right">
            <span className="date-label">
              {new Date().toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </span>
            <div className="avatar">S</div>
          </div>
        </header>

        {error && (
          <p style={{ color: 'red', padding: '10px' }}>
            API Error: {error}
          </p>
        )}

        {activePage === 'Dashboard' && renderDashboard()}
        {activePage === 'My Tasks' && renderTasksPage()}
        {activePage === 'Timetable' && renderTimetablePage()}
        {activePage === 'My Notes' && renderNotesPage()}

        <footer className="footer">
          Made for students, with ♥ · CampusFlow
        </footer>
      </main>
    </div>
  );
}

export default App;
