export function renderTodoForm() {
  const mainContent = document.querySelector("#main-content");

  const form = document.createElement("form");
  form.id = "todo-form";

  const title = document.createElement("input");
  title.name = "title";
  title.placeholder = "Todo title";
  title.required = true;

  const description = document.createElement("textarea");
  description.name = "description";
  description.placeholder = "Description";

  const dueDate = document.createElement("input");
  dueDate.type = "date";
  dueDate.name = "dueDate";

  const priority = document.createElement("select");
  priority.name = "priority";

  ["Low", "Medium", "High"].forEach((level) => {
    const option = document.createElement("option");
    option.value = level;
    option.textContent = level;
    priority.append(option);
  });

  const notes = document.createElement("textarea");
  notes.name = "notes";
  notes.placeholder = "Additional notes";

  const button = document.createElement("button");
  button.type = "submit";
  button.textContent = "Add Todo";

  form.append(title, description, dueDate, priority, notes, button);
  mainContent.append(form);
}
