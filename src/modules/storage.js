export function saveProjects(projects) {
  localStorage.setItem("todoProjects", JSON.stringify(projects));
}

export function loadProjects() {
  const savedProjects = localStorage.getItem("todoProjects");

  if (!savedProjects) {
    return [];
  }

  return JSON.parse(savedProjects);
}
