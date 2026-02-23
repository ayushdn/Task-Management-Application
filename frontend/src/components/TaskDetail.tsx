import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Task } from '../types/task';
import { taskService } from '../services/taskService';
import './TaskDetail.css';

const TaskDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      loadTask(parseInt(id));
    }
  }, [id]);

  const loadTask = async (taskId: number) => {
    try {
      setLoading(true);
      const data = await taskService.getTaskById(taskId);
      setTask(data);
    } catch (err) {
      setError('Failed to load task. Please try again.');
      console.error('Error loading task:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleComplete = async () => {
    if (!task?.id) return;

    try {
      const updatedTask = await taskService.toggleTaskCompletion(task.id);
      setTask(updatedTask);
    } catch (err) {
      setError('Failed to update task. Please try again.');
      console.error('Error toggling task:', err);
    }
  };

  const handleDelete = async () => {
    if (!task?.id) return;

    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await taskService.deleteTask(task.id);
      navigate('/');
    } catch (err) {
      setError('Failed to delete task. Please try again.');
      console.error('Error deleting task:', err);
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'No due date set';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return <div className="loading">Loading task...</div>;
  }

  if (error && !task) {
    return (
      <div className="error-container">
        <div className="error-message">{error}</div>
        <Link to="/" className="btn btn-primary">
          Back to Tasks
        </Link>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="error-container">
        <div className="error-message">Task not found</div>
        <Link to="/" className="btn btn-primary">
          Back to Tasks
        </Link>
      </div>
    );
  }

  return (
    <div className="task-detail-container">
      <div className="task-detail-header">
        <Link to="/" className="back-link">
          ← Back to Tasks
        </Link>
        <div className="task-detail-actions">
          <Link to={`/tasks/${task.id}/edit`} className="btn btn-secondary">
            Edit
          </Link>
          <button onClick={handleDelete} className="btn btn-danger">
            Delete
          </button>
        </div>
      </div>

      {error && (
        <div className="error-message" onClick={() => setError(null)}>
          {error} (Click to dismiss)
        </div>
      )}

      <div className="task-detail-card">
        <div className="task-detail-content">
          <div className="task-detail-title-section">
            <input
              type="checkbox"
              checked={task.isCompleted}
              onChange={handleToggleComplete}
              className="task-detail-checkbox"
            />
            <h1 className={`task-detail-title ${task.isCompleted ? 'completed' : ''}`}>
              {task.title}
            </h1>
          </div>

          {task.description && (
            <div className="task-detail-description">
              <h3>Description</h3>
              <p>{task.description}</p>
            </div>
          )}

          <div className="task-detail-meta">
            <div className="meta-item">
              <strong>Status:</strong>
              <span className={`status-badge ${task.isCompleted ? 'completed' : 'pending'}`}>
                {task.isCompleted ? 'Completed' : 'Pending'}
              </span>
            </div>
            <div className="meta-item">
              <strong>Due Date:</strong>
              <span>{formatDate(task.dueDate)}</span>
            </div>
            {task.id && (
              <div className="meta-item">
                <strong>Task ID:</strong>
                <span>#{task.id}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;
