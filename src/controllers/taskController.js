const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'tasks.json');

const STATUSES = ['todo', 'in-progress', 'completed'];
const PRIORITIES = ['low', 'medium', 'high'];

// ---- JSON dosya işlemleri ----
function readTasks() {
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  return JSON.parse(raw);
}

function writeTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2), 'utf-8');
}

function findIndexById(tasks, id) {
  return tasks.findIndex((t) => t.id === Number(id));
}

// ---- Controller fonksiyonları ----

// GET /api/tasks  (isteğe bağlı: ?status=completed&priority=high)
function getAllTasks(req, res) {
  let tasks = readTasks();
  const { status, priority } = req.query;

  if (status) tasks = tasks.filter((t) => t.status === status);
  if (priority) tasks = tasks.filter((t) => t.priority === priority);

  res.json({ success: true, count: tasks.length, data: tasks });
}

// GET /api/tasks/:id
function getTaskById(req, res) {
  const tasks = readTasks();
  const index = findIndexById(tasks, req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: `${req.params.id} numaralı görev bulunamadı` });
  }
  res.json({ success: true, data: tasks[index] });
}

// POST /api/tasks
function createTask(req, res) {
  const { title, description = '', priority = 'medium', status = 'todo', assignee = '', dueDate = null } = req.body || {};

  if (!title || !String(title).trim()) {
    return res.status(400).json({ success: false, message: 'title (görev başlığı) zorunludur' });
  }
  if (!PRIORITIES.includes(priority)) {
    return res.status(400).json({ success: false, message: `priority şunlardan biri olmalı: ${PRIORITIES.join(', ')}` });
  }
  if (!STATUSES.includes(status)) {
    return res.status(400).json({ success: false, message: `status şunlardan biri olmalı: ${STATUSES.join(', ')}` });
  }

  const tasks = readTasks();
  const now = new Date().toISOString();
  const newTask = {
    id: tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1,
    title: String(title).trim(),
    description,
    status,
    priority,
    assignee,
    dueDate,
    createdAt: now,
    updatedAt: now,
  };

  tasks.push(newTask);
  writeTasks(tasks);
  res.status(201).json({ success: true, message: 'Görev oluşturuldu', data: newTask });
}

// PUT /api/tasks/:id
function updateTask(req, res) {
  const tasks = readTasks();
  const index = findIndexById(tasks, req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: `${req.params.id} numaralı görev bulunamadı` });
  }

  const allowed = ['title', 'description', 'status', 'priority', 'assignee', 'dueDate'];
  const updates = {};
  for (const key of allowed) {
    if (req.body && req.body[key] !== undefined) updates[key] = req.body[key];
  }

  if (updates.title !== undefined && !String(updates.title).trim()) {
    return res.status(400).json({ success: false, message: 'title boş olamaz' });
  }
  if (updates.priority && !PRIORITIES.includes(updates.priority)) {
    return res.status(400).json({ success: false, message: `priority şunlardan biri olmalı: ${PRIORITIES.join(', ')}` });
  }
  if (updates.status && !STATUSES.includes(updates.status)) {
    return res.status(400).json({ success: false, message: `status şunlardan biri olmalı: ${STATUSES.join(', ')}` });
  }

  tasks[index] = { ...tasks[index], ...updates, updatedAt: new Date().toISOString() };
  writeTasks(tasks);
  res.json({ success: true, message: 'Görev güncellendi', data: tasks[index] });
}

// DELETE /api/tasks/:id
function deleteTask(req, res) {
  const tasks = readTasks();
  const index = findIndexById(tasks, req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: `${req.params.id} numaralı görev bulunamadı` });
  }

  const [deleted] = tasks.splice(index, 1);
  writeTasks(tasks);
  res.json({ success: true, message: 'Görev silindi', data: deleted });
}

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask };
