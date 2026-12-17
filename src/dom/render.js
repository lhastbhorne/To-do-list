export function renderProjects(projects) {
  const projectsNav = document.querySelector("#projects-nav");

  projectsNav.textContent = "";

  projects.forEach((project) => {
    const projectItem = document.createElement("div");
    projectItem.classList.add("project-item");

    const selectButton = document.createElement("button");
    selectButton.textContent = project.name;
    selectButton.dataset.projectId = project.id;
    selectButton.classList.add("project-select");

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "×";
    deleteButton.dataset.action = "delete-project";
    deleteButton.dataset.projectId = project.id;
    deleteButton.classList.add("project-delete");

    if (projects.length === 1) {
      deleteButton.disabled = true;
      deleteButton.title = "You must keep at least one project";
    }

    projectItem.append(selectButton, deleteButton);
    projectsNav.append(projectItem);
  });
}

export function renderTodos(todos) {
  const mainContent = document.querySelector("#main-content");

  mainContent.textContent = "";

  if (todos.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = "No tasks yet. Add your first todo!";
    mainContent.append(emptyMessage);
    return;
  }

  todos.forEach((todo) => {
    const div = document.createElement("div");
    const todoTitle = document.createElement("h3");
    const todoDescription = document.createElement("p");
    const todoDueDate = document.createElement("p");
    const todoPriority = document.createElement("p");
    const todoNotes = document.createElement("p");

    const todoStatus = document.createElement("button");
    todoStatus.textContent = todo.completed ? "Completed" : "Mark Complete";
    todoStatus.dataset.action = "toggle";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.dataset.action = "delete";

    todoTitle.textContent = todo.title;
    todoDescription.textContent = todo.description || "No description";
    todoDueDate.textContent = todo.dueDate || "No due date";
    todoPriority.textContent = todo.priority;
    todoNotes.textContent = todo.notes || "No notes";

    div.classList.toggle("completed", todo.completed);
    div.dataset.todoId = todo.id;

    div.append(
      todoTitle,
      todoDescription,
      todoDueDate,
      todoPriority,
      todoNotes,
      todoStatus,
      deleteButton,
    );

    mainContent.append(div);
  });
}
