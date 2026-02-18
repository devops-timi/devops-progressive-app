const db = require("../config/db");

function getAllTasks() {
  return new Promise((resolve, reject) => {
    db.all("SELECT * FROM tasks ORDER BY created_at DESC", [], (err, rows) => {
      if (err) reject(err);
      resolve(rows);
    });
  });
}

function createTask(title) {
  return new Promise((resolve, reject) => {
    db.run(
      "INSERT INTO tasks (title) VALUES (?)",
      [title],
      function (err) {
        if (err) reject(err);
        resolve({ id: this.lastID, title, completed: 0 });
      }
    );
  });
}

function toggleTask(id) {
  return new Promise((resolve, reject) => {
    db.run(
      "UPDATE tasks SET completed = NOT completed WHERE id = ?",
      [id],
      function (err) {
        if (err) reject(err);
        resolve({ id, updated: true });
      }
    );
  });
}

function deleteTask(id) {
  return new Promise((resolve, reject) => {
    db.run("DELETE FROM tasks WHERE id = ?", [id], function (err) {
      if (err) reject(err);
      resolve();
    });
  });
}

module.exports = {
  getAllTasks,
  createTask,
  toggleTask,
  deleteTask
};
