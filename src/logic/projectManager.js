import { createProject } from "../modules/project.js";
import { saveProjects, loadProjects } from "../modules/storage.js";

let projects = [];

function save() {
  saveProjects(projects);
}

export function createNewProject(name) {
  const newProject = createProject(name);
  projects.push(newProject);
  save();

  return newProject;
}

export function getProjects() {
  return [...projects];
}

export function addTodo(projectId, todo) {
  // Your implementation
  const project = projects.find((project) => {
    return project.id === projectId;
  });

  if (!project) {
    throw new Error("Can't find project");
  }

  project.todos.push(todo);
  save();
  return todo;
}

export function deleteTodo(projectId, todoId) {
  const project = projects.find((project) => project.id === projectId);

  if (!project) {
    return false;
  }

  const todo = project.todos.find((todo) => todo.id === todoId);

  if (!todo) {
    return false;
  }

  project.todos = project.todos.filter((todo) => todo.id !== todoId);
  save();
  return true;
}

export function editTodo(projectId, todoId, updates) {
  // Your implementation
  const project = projects.find((project) => project.id === projectId);

  if (!project) {
    return false;
  }

  const todo = project.todos.find((todo) => todo.id === todoId);

  if (!todo) {
    return false;
  }

  Object.assign(todo, updates, { id: todo.id });
  save();
  return todo;
}

export function toggleTodo(projectId, todoId) {
  // Your implementation
  const project = projects.find((project) => project.id === projectId);

  if (!project) {
    return false;
  }

  const todo = project.todos.find((todo) => todo.id === todoId);

  if (!todo) {
    return false;
  }

  todo.completed = !todo.completed;

  save();
  return todo;
}

export function moveTodo(sourceProjectId, destinationProjectId, todoId) {
  // Your implementation
  if (sourceProjectId === destinationProjectId) {
    return false;
  }

  const sourceProject = projects.find(
    (project) => project.id === sourceProjectId,
  );

  if (!sourceProject) {
    return false;
  }

  const destinationProject = projects.find(
    (project) => project.id === destinationProjectId,
  );

  if (!destinationProject) {
    return false;
  }

  const todo = sourceProject.todos.find((todo) => todo.id === todoId);

  if (!todo) {
    return false;
  }

  sourceProject.todos = sourceProject.todos.filter(
    (todo) => todo.id !== todoId,
  );
  destinationProject.todos.push(todo);
  save();
  return todo;
}

export function deleteProject(projectId) {
  const initialLength = projects.length;

  projects = projects.filter((project) => project.id !== projectId);

  if (projects.length === initialLength) {
    return false;
  }

  save();
  return true;
}

export function getProjectById(projectId) {
  return projects.find((project) => project.id === projectId) || null;
}

// Your implementation
export function initializeProjects() {
  projects = loadProjects();
  if (projects.length === 0) {
    createNewProject("General");
  }
  return projects;
}
