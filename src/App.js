import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [jobs, setJobs] = useState([]);
  const [taskName, setTaskName] = useState('');
  const [payload, setPayload] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [selectedJob, setSelectedJob] = useState(null);
  const [webhookLogs, setWebhookLogs] = useState([]);

  useEffect(() => {
    const savedJobs = localStorage.getItem('jobs');
    if (savedJobs) {
      setJobs(JSON.parse(savedJobs));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('jobs', JSON.stringify(jobs));
  }, [jobs]);

  const createJob = () => {
    if (!taskName.trim()) {
      alert('Task name is required');
      return;
    }

    const newJob = {
      id: Date.now().toString(),
      taskName: taskName.trim(),
      payload: payload.trim() || '{}',
      priority,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completedAt: null
    };

    setJobs([...jobs, newJob]);
    setTaskName('');
    setPayload('');
    setPriority('Medium');
  };

  const runJob = async (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    if (!job) return;

    setJobs(jobs.map(j => 
      j.id === jobId 
        ? { ...j, status: 'running', updatedAt: new Date().toISOString() }
        : j
    ));

    await new Promise(resolve => setTimeout(resolve, 3000));

    const updatedJob = {
      ...job,
      status: 'completed',
      updatedAt: new Date().toISOString(),
      completedAt: new Date().toISOString()
    };

    setJobs(jobs.map(j => j.id === jobId ? updatedJob : j));

    triggerWebhook(updatedJob);
  };

  const triggerWebhook = async (job) => {
    const webhookPayload = {
      jobId: job.id,
      taskName: job.taskName,
      priority: job.priority,
      payload: job.payload,
      completedAt: job.completedAt
    };

    const logEntry = {
      timestamp: new Date().toISOString(),
      jobId: job.id,
      taskName: job.taskName,
      payload: webhookPayload,
      status: 'sent'
    };

    setWebhookLogs([logEntry, ...webhookLogs]);
    
    console.log('Webhook triggered:', webhookPayload);
  };

  const deleteJob = (jobId) => {
    setJobs(jobs.filter(j => j.id !== jobId));
    if (selectedJob?.id === jobId) {
      setSelectedJob(null);
    }
  };

  const getFilteredJobs = () => {
    return jobs.filter(job => {
      const statusMatch = filterStatus === 'all' || job.status === filterStatus;
      const priorityMatch = filterPriority === 'all' || job.priority === filterPriority;
      return statusMatch && priorityMatch;
    });
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'status-pending';
      case 'running': return 'status-running';
      case 'completed': return 'status-completed';
      default: return '';
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'Low': return 'priority-low';
      case 'Medium': return 'priority-medium';
      case 'High': return 'priority-high';
      default: return '';
    }
  };

  const filteredJobs = getFilteredJobs();

  return (
    <div className="app">
      <header className="header">
        <h1>📋 Job Scheduler & Automation System</h1>
        <p>Create, track, and manage background tasks</p>
      </header>

      <div className="container">
        <div className="main-content">
          <section className="create-job-section">
            <h2>🎯 Create New Job</h2>
            <div className="job-form">
              <div className="form-group">
                <label htmlFor="taskName">Task Name *</label>
                <input
                  id="taskName"
                  type="text"
                  value={taskName}
                  onChange={(e) => setTaskName(e.target.value)}
                  placeholder="Enter task name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="payload">Payload (JSON)</label>
                <textarea
                  id="payload"
                  value={payload}
                  onChange={(e) => setPayload(e.target.value)}
                  placeholder='{"key": "value"}'
                  rows="3"
                />
              </div>

              <div className="form-group">
                <label htmlFor="priority">Priority</label>
                <select
                  id="priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <button onClick={createJob} className="btn-primary">
                Create Job
              </button>
            </div>
          </section>

          <section className="dashboard-section">
            <h2>📊 Jobs Dashboard</h2>
            
            <div className="filters">
              <div className="filter-group">
                <label>Status:</label>
                <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                  <option value="all">All</option>
                  <option value="pending">Pending</option>
                  <option value="running">Running</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Priority:</label>
                <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
                  <option value="all">All</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>

            <div className="jobs-table-container">
              {filteredJobs.length === 0 ? (
                <div className="empty-state">
                  <p>No jobs found. Create your first job above!</p>
                </div>
              ) : (
                <table className="jobs-table">
                  <thead>
                    <tr>
                      <th>Task Name</th>
                      <th>Status</th>
                      <th>Priority</th>
                      <th>Created</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredJobs.map(job => (
                      <tr key={job.id}>
                        <td>{job.taskName}</td>
                        <td>
                          <span className={`status-badge ${getStatusColor(job.status)}`}>
                            {job.status}
                          </span>
                        </td>
                        <td>
                          <span className={`priority-badge ${getPriorityColor(job.priority)}`}>
                            {job.priority}
                          </span>
                        </td>
                        <td>{new Date(job.createdAt).toLocaleString()}</td>
                        <td>
                          <div className="action-buttons">
                            <button
                              onClick={() => setSelectedJob(job)}
                              className="btn-view"
                              title="View details"
                            >
                              👁️
                            </button>
                            {job.status === 'pending' && (
                              <button
                                onClick={() => runJob(job.id)}
                                className="btn-run"
                                title="Run job"
                              >
                                ▶️
                              </button>
                            )}
                            <button
                              onClick={() => deleteJob(job.id)}
                              className="btn-delete"
                              title="Delete job"
                            >
                              🗑️
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>

          {selectedJob && (
            <section className="job-detail-section">
              <div className="detail-header">
                <h2>📄 Job Details</h2>
                <button onClick={() => setSelectedJob(null)} className="btn-close">✕</button>
              </div>
              <div className="detail-content">
                <div className="detail-row">
                  <strong>ID:</strong>
                  <span>{selectedJob.id}</span>
                </div>
                <div className="detail-row">
                  <strong>Task Name:</strong>
                  <span>{selectedJob.taskName}</span>
                </div>
                <div className="detail-row">
                  <strong>Status:</strong>
                  <span className={`status-badge ${getStatusColor(selectedJob.status)}`}>
                    {selectedJob.status}
                  </span>
                </div>
                <div className="detail-row">
                  <strong>Priority:</strong>
                  <span className={`priority-badge ${getPriorityColor(selectedJob.priority)}`}>
                    {selectedJob.priority}
                  </span>
                </div>
                <div className="detail-row">
                  <strong>Payload:</strong>
                  <pre className="payload-display">{selectedJob.payload}</pre>
                </div>
                <div className="detail-row">
                  <strong>Created:</strong>
                  <span>{new Date(selectedJob.createdAt).toLocaleString()}</span>
                </div>
                <div className="detail-row">
                  <strong>Updated:</strong>
                  <span>{new Date(selectedJob.updatedAt).toLocaleString()}</span>
                </div>
                {selectedJob.completedAt && (
                  <div className="detail-row">
                    <strong>Completed:</strong>
                    <span>{new Date(selectedJob.completedAt).toLocaleString()}</span>
                  </div>
                )}
              </div>
            </section>
          )}

          {webhookLogs.length > 0 && (
            <section className="webhook-logs-section">
              <h2>🔔 Webhook Logs</h2>
              <div className="logs-container">
                {webhookLogs.slice(0, 10).map((log, index) => (
                  <div key={index} className="log-entry">
                    <div className="log-header">
                      <strong>{log.taskName}</strong>
                      <span className="log-timestamp">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <pre className="log-payload">
                      {JSON.stringify(log.payload, null, 2)}
                    </pre>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;