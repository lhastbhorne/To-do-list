import "./style.css";

import {
  createNewProject,
  initializeProjects,
  getProjects,
  getProjectById,
  addTodo,
  toggleTodo,
  deleteTodo,
  deleteProject,
} from "./logic/projectManager.js";

import { createTodo } from "./modules/todo.js";
import { renderProjects, renderTodos } from "./dom/render.js";
import { renderProjectForm } from "./dom/projectForm.js";
import { renderTodoForm } from "./dom/todoForm.js";

let selectedProjectId = null;

initializeProjects();

const projectsNav = document.querySelector("#projects-nav");
const mainContent = document.querySelector("#main-content");

function renderApp() {
  const projects = getProjects();

  renderProjects(projects);
  renderProjectForm();

  if (!selectedProjectId || !getProjectById(selectedProjectId)) {
    selectedProjectId = projects[0].id;
  }

  const selectedProject = getProjectById(selectedProjectId);

  renderTodos(selectedProject.todos);
  renderTodoForm();
}

// Project selection and deletion
projectsNav.addEventListener("click", (event) => {
  // Delete project
  const deleteButton = event.target.closest(
    'button[data-action="delete-project"]',
  );

  if (deleteButton) {
    const projectId = deleteButton.dataset.projectId;

    const confirmed = confirm(
      "Are you sure you want to delete this project and all its todos?",
    );

    if (!confirmed) return;

    const wasSelected = projectId === selectedProjectId;

    const deleted = deleteProject(projectId);

    if (!deleted) return;

    if (wasSelected) {
      selectedProjectId = getProjects()[0].id;
    }

    renderApp();
    return;
  }

  // Select project
  const selectButton = event.target.closest("button.project-select");

  if (!selectButton) return;

  selectedProjectId = selectButton.dataset.projectId;

  renderApp();
});

// Create projects
projectsNav.addEventListener("submit", (event) => {
  if (!event.target.matches("form")) return;

  event.preventDefault();

  const input = event.target.querySelector('[name="projectName"]');
  const name = input.value.trim();

  if (!name) return;

  const project = createNewProject(name);

  selectedProjectId = project.id;

  renderApp();
});

// Create todos
mainContent.addEventListener("submit", (event) => {
  if (event.target.id !== "todo-form") return;

  event.preventDefault();

  const formData = new FormData(event.target);

  const todo = createTodo(
    formData.get("title").trim(),
    formData.get("description").trim(),
    formData.get("dueDate"),
    formData.get("priority"),
    formData.get("notes").trim(),
  );

  addTodo(selectedProjectId, todo);

  renderApp();
});

// Complete or delete todos
mainContent.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");

  if (!button) return;

  const todoElement = button.closest("[data-todo-id]");

  if (!todoElement) return;

  const todoId = todoElement.dataset.todoId;

  if (button.dataset.action === "toggle") {
    toggleTodo(selectedProjectId, todoId);
  }

  if (button.dataset.action === "delete") {
    deleteTodo(selectedProjectId, todoId);
  }

  renderApp();
});

renderApp();
