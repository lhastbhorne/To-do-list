export function renderProjectForm(){
    const projectsNav = document.querySelector("#projects-nav")
    const projectForm = document.createElement("form")
    const projectName = document.createElement("input")
    projectName.type = "text"
    projectName.placeholder = "Project name"
    const btn = document.createElement("button")
    btn.type = "submit"
    btn.textContent = "Add Project";
    projectName.name = "projectName";
    projectName.required = true;

    projectForm.append(projectName, btn)
    projectsNav.append(projectForm)
}