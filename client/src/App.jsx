
import { useState } from 'react';
import './App.css';

const initialTasks = [
  { id: 1, title: 'Complete Data Structures assignment', category: 'Assignment', time: '10:00 AM', done: false },
  { id: 2, title: 'Prepare for OOPs viva', category: 'Study', time: '12:30 PM', done: false },
  { id: 3, title: 'Revise Operating Systems notes', category: 'Revision', time: '03:00 PM', done: true },
  { id: 4, title: 'Practice JavaScript basics', category: 'Learning', time: '05:00 PM', done: false },
];

const initialTimetable = [
  { id: 1, day: 'Monday', subject: 'Data Structures', time: '09:00 AM' },
  { id: 2, day: 'Monday', subject: 'Object Oriented Programming', time: '11:00 AM' },
  { id: 3, day: 'Tuesday', subject: 'Operating Systems', time: '10:00 AM' },
  { id: 4, day: 'Wednesday', subject: 'Mathematics', time: '09:00 AM' },
  { id: 5, day: 'Thursday', subject: 'Database Management', time: '12:00 PM' },
  { id: 6, day: 'Friday', subject: 'Computer Networks', time: '10:00 AM' },
];

function App() {
  const [activePage, setActivePage] = useState('Dashboard');

  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState('');

  const [timetable, setTimetable] = useState(initialTimetable);
  const [newSubject, setNewSubject] = useState('');
  const [newDay, setNewDay] = useState('Monday');
  const [newTime, setNewTime] = useState('');

  const [notes, setNotes] = useState([]);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');

  const completed = tasks.filter((task) => task.done).length;
  const pending = tasks.length - completed;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  const navigation = [
    { name: 'Dashboard', icon: '▦' },
    { name: 'My Tasks', icon: '✓' },
    { name: 'Timetable', icon: '▤' },
    { name: 'My Notes', icon: '▧' },
  ];

  function addTask(event) {
    event.preventDefault();
    if (!newTask.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title: newTask.trim(),
        category: 'Personal',
        time: 'Anytime',
        done: false,
      },
    ]);
    setNewTask('');
  }

  function toggleTask(id) {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function addTimetableEntry(event) {
    event.preventDefault();
    if (!newSubject.trim() || !newTime) return;

    setTimetable([
      ...timetable,
      {
        id: Date.now(),
        day: newDay,
        subject: newSubject.trim(),
        time: newTime,
      },
    ]);

    setNewSubject('');
    setNewTime('');
  }

  function deleteTimetableEntry(id) {
    setTimetable(timetable.filter((entry) => entry.id !== id));
  }

  function addNote(event) {
    event.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) return;

    setNotes([
      ...notes,
      {
        id: Date.now(),
        title: noteTitle.trim(),
        content: noteContent.trim(),
      },
    ]);

    setNoteTitle('');
    setNoteContent('');
  }

  function deleteNote(id) {
    setNotes(notes.filter((note) => note.id !== id));
  }

  function renderTask(task) {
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
          <span className={task.done ? 'task-done' : ''}>{task.title}</span>
          <small>{task.category} · {task.time}</small>
        </div>

        <span className={`task-status ${task.done ? 'status-done' : 'status-pending'}`}>
          {task.done ? 'Completed' : 'Pending'}
        </span>

        <button className="delete-button" onClick={() => deleteTask(task.id)}>
          ×
        </button>
      </div>
    );
  }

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
            <p>Notes saved this session</p>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Today's Tasks</h3>
                <p>Keep track of what needs to be done.</p>
              </div>
              <button className="text-button" onClick={() => setActivePage('My Tasks')}>
                View all →
              </button>
            </div>

            <form className="add-task-form" onSubmit={addTask}>
              <input
                value={newTask}
                onChange={(event) => setNewTask(event.target.value)}
                placeholder="Add a new task..."
              />
              <button type="submit">+ Add</button>
            </form>

            {tasks.length ? tasks.slice(0, 5).map(renderTask) : (
              <p className="empty-state">No tasks yet. Add your first task!</p>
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
              onChange={(event) => setNewTask(event.target.value)}
              placeholder="What do you need to do?"
            />
            <button type="submit">+ Add Task</button>
          </form>

          {tasks.length ? tasks.map(renderTask) : (
            <p className="empty-state">Your task list is empty. Add a task to get started!</p>
          )}
        </div>
      </section>
    );
  }

  function renderTimetablePage() {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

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
              onChange={(event) => setNewSubject(event.target.value)}
              placeholder="Subject name"
            />

            <select value={newDay} onChange={(event) => setNewDay(event.target.value)}>
              {days.map((day) => <option key={day}>{day}</option>)}
            </select>

            <input
              type="time"
              value={newTime}
              onChange={(event) => setNewTime(event.target.value)}
            />

            <button type="submit">+ Add Class</button>
          </form>
        </div>

        <div className="timetable-grid">
          {days.map((day) => {
            const dayEntries = timetable
              .filter((entry) => entry.day === day)
              .sort((a, b) => a.time.localeCompare(b.time));

            return (
              <div className="panel day-panel" key={day}>
                <h3>{day}</h3>

                {dayEntries.length ? dayEntries.map((entry) => (
                  <div className="class-entry" key={entry.id}>
                    <div>
                      <strong>{entry.subject}</strong>
                      <span>{entry.time}</span>
                    </div>
                    <button
                      className="delete-button"
                      onClick={() => deleteTimetableEntry(entry.id)}
                      aria-label={`Delete ${entry.subject}`}
                    >
                      ×
                    </button>
                  </div>
                )) : (
                  <p className="empty-state">No classes planned.</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  function renderNotesPage() {
    return (
      <section className="page-section">
        <div className="page-intro">
          <h2>My Notes</h2>
          <p>Keep your important ideas and study notes in one place.</p>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Create a Note</h3>
              <p>Write down something you want to remember.</p>
            </div>
          </div>

          <form className="notes-form" onSubmit={addNote}>
            <input
              value={noteTitle}
              onChange={(event) => setNoteTitle(event.target.value)}
              placeholder="Note title"
            />

            <textarea
              value={noteContent}
              onChange={(event) => setNoteContent(event.target.value)}
              placeholder="Write your note here..."
              rows="4"
            />

            <button type="submit">+ Save Note</button>
          </form>
        </div>

        <div className="notes-grid">
          {notes.length ? notes.map((note) => (
            <div className="panel note-card" key={note.id}>
              <div className="note-card-heading">
                <h3>{note.title}</h3>
                <button
                  className="delete-button"
                  onClick={() => deleteNote(note.id)}
                  aria-label={`Delete ${note.title}`}
                >
                  ×
                </button>
              </div>
              <p>{note.content}</p>
            </div>
          )) : (
            <div className="panel empty-notes">
              <span>▧</span>
              <h3>No notes yet</h3>
              <p>Your saved notes will appear here.</p>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">C</div>
          <span>Campus<span className="brand-light">Flow</span></span>
        </div>

        <p className="nav-label">MENU</p>

        <nav>
          {navigation.map((item) => (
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
