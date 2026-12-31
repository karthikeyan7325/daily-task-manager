import { useEffect, useState } from 'react';

const tasksUrl = '/api/tasks';

async function getErrorMessage(response) {
  const result = await response.json().catch(() => ({}));
  return result.message || 'Something went wrong. Please try again.';
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadTasks() {
      try {
        const response = await fetch(tasksUrl);
        if (!response.ok) {
          throw new Error(await getErrorMessage(response));
        }
        setTasks(await response.json());
      } catch (loadError) {
        setError(loadError.message || 'Could not load tasks. Is the server running?');
      } finally {
        setLoading(false);
      }
    }

    loadTasks();
  }, []);

  async function addTask(event) {
    event.preventDefault();
    const title = newTitle.trim();
    if (!title) {
      setError('Enter a task title before adding it.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      const response = await fetch(tasksUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
      if (!response.ok) {
        throw new Error(await getErrorMessage(response));
      }
      const task = await response.json();
      setTasks((currentTasks) => [task, ...currentTasks]);
      setNewTitle('');
    } catch (saveError) {
      setError(saveError.message || 'Could not add the task.');
    } finally {
      setSaving(false);
    }
  }

  function startEditing(task) {
    setEditingId(task._id);
    setEditingTitle(task.title);
    setError('');
  }

  async function saveTitle(taskId) {
    const title = editingTitle.trim();
    if (!title) {
      setError('Task titles cannot be empty.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      const response = await fetch(`${tasksUrl}/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
      if (!response.ok) {
        throw new Error(await getErrorMessage(response));
      }
      const updatedTask = await response.json();
      setTasks((currentTasks) =>
        currentTasks.map((task) => (task._id === taskId ? updatedTask : task)),
      );
      setEditingId(null);
      setEditingTitle('');
    } catch (saveError) {
      setError(saveError.message || 'Could not update the task.');
    } finally {
      setSaving(false);
    }
  }

  async function toggleTask(task) {
    setSaving(true);
    setError('');
    try {
      const response = await fetch(`${tasksUrl}/${task._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !task.completed }),
      });
      if (!response.ok) {
        throw new Error(await getErrorMessage(response));
      }
      const updatedTask = await response.json();
      setTasks((currentTasks) =>
        currentTasks.map((item) =>
          item._id === task._id ? updatedTask : item,
        ),
      );
    } catch (updateError) {
      setError(updateError.message || 'Could not update task status.');
    } finally {
      setSaving(false);
    }
  }

  async function deleteTask(taskId) {
    setSaving(true);
    setError('');
    try {
      const response = await fetch(`${tasksUrl}/${taskId}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(await getErrorMessage(response));
      }
      setTasks((currentTasks) =>
        currentTasks.filter((task) => task._id !== taskId),
      );
    } catch (deleteError) {
      setError(deleteError.message || 'Could not delete the task.');
    } finally {
      setSaving(false);
    }
  }

  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <main className="page">
      <section className="task-card" aria-labelledby="page-title">
        <header className="page-header">
          <div className="eyebrow">YOUR DAY, IN FOCUS</div>
          <h1 id="page-title">Daily tasks</h1>
          <p className="subtitle">A little progress adds up.</p>
        </header>

        <div className="task-summary">
          <span>{tasks.length} tasks</span>
          <span>{completedCount} completed</span>
        </div>

        <form className="add-form" onSubmit={addTask}>
          <label className="sr-only" htmlFor="new-task">
            New task
          </label>
          <input
            id="new-task"
            type="text"
            placeholder="What needs to get done?"
            value={newTitle}
            onChange={(event) => setNewTitle(event.target.value)}
            maxLength={200}
          />
          <button type="submit" disabled={saving}>
            Add task
          </button>
        </form>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <section className="task-list" aria-label="Your tasks" aria-live="polite">
          {loading ? (
            <p className="list-message">Loading your tasks...</p>
          ) : tasks.length === 0 ? (
            <p className="list-message">
              No tasks yet. Add one above to get started.
            </p>
          ) : (
            tasks.map((task) => (
              <article className="task-row" key={task._id}>
                <input
                  className="task-checkbox"
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task)}
                  disabled={saving}
                  aria-label={`Mark ${task.title} as ${
                    task.completed ? 'incomplete' : 'complete'
                  }`}
                />

                {editingId === task._id ? (
                  <form
                    className="edit-form"
                    onSubmit={(event) => {
                      event.preventDefault();
                      saveTitle(task._id);
                    }}
                  >
                    <label className="sr-only" htmlFor={`edit-${task._id}`}>
                      Edit task title
                    </label>
                    <input
                      id={`edit-${task._id}`}
                      value={editingTitle}
                      onChange={(event) => setEditingTitle(event.target.value)}
                      maxLength={200}
                      autoFocus
                    />
                    <button className="text-button" type="submit" disabled={saving}>
                      Save
                    </button>
                    <button
                      className="text-button muted-button"
                      type="button"
                      onClick={() => setEditingId(null)}
                      disabled={saving}
                    >
                      Cancel
                    </button>
                  </form>
                ) : (
                  <>
                    <span
                      className={`task-title${task.completed ? ' completed' : ''}`}
                    >
                      {task.title}
                    </span>
                    <div className="task-actions">
                      <button
                        className="text-button"
                        type="button"
                        onClick={() => startEditing(task)}
                        disabled={saving}
                        aria-label={`Edit ${task.title}`}
                      >
                        Edit
                      </button>
                      <button
                        className="text-button delete-button"
                        type="button"
                        onClick={() => deleteTask(task._id)}
                        disabled={saving}
                        aria-label={`Delete ${task.title}`}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </article>
            ))
          )}
        </section>

        <footer className="card-footer">
          <span>One thing at a time.</span>
          {saving && <span>Saving...</span>}
        </footer>
      </section>
      <p className="page-note">Simple plans. Steady progress.</p>
    </main>
  );
}

export default App;
