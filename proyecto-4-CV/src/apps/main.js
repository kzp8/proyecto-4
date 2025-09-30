import data from "../data/data.js";
import { initDarkMode } from "../apps/darkmode.js";

initDarkMode();

const app = document.getElementById("app");

function createHeader(data) {
  const header = document.createElement("div");
  header.classList.add("header");

  const avatar = document.createElement("img");
  avatar.src = data.avatar;
  avatar.alt = "Avatar";
  avatar.classList.add("avatar");

  const name = document.createElement("h1");
  name.textContent = data.name;

  const email = document.createElement("p");
  email.textContent = data.email;

  const address = document.createElement("p");
  address.textContent = data.address;

  const aboutMe = document.createElement("p");
  aboutMe.textContent = data.aboutMe;

  header.append(avatar, name, email, address, aboutMe);
  return header;
}

function createEducationSection(education) {
  const section = document.createElement("section");
  section.innerHTML = `
    <h2>Educación</h2>
    <p><strong>Grado:</strong> ${education.degree}</p>
    <p><strong>Universidad:</strong> ${education.university}</p>
    <p><strong>Año de graduación:</strong> ${education.graduationYear}</p>
    <p><strong>Honores:</strong> ${education.honors}</p>
    <p><strong>Cursos relevantes:</strong> ${education.relevantCourses.join(", ")}</p>
  `;
  return section;
}

function createWorkSection(workExperience) {
  const section = document.createElement("section");
  section.innerHTML = "<h2>Experiencia Laboral</h2>";

  workExperience.forEach(job => {
    const jobDiv = document.createElement("div");
    jobDiv.innerHTML = `
      <p><strong>Puesto:</strong> ${job.position}</p>
      <p><strong>Empresa:</strong> ${job.company}</p>
      <p><strong>Periodo:</strong> ${job.startDate} - ${job.endDate}</p>
      <p>${job.description}</p>
    `;
    section.appendChild(jobDiv);
  });

  return section;
}

function createSkillsSection(skills) {
  const section = document.createElement("section");
  const ul = document.createElement("ul");
  skills.forEach(skill => {
    const li = document.createElement("li");
    li.textContent = skill;
    ul.appendChild(li);
  });

  const h2 = document.createElement("h2");
  h2.textContent = "Habilidades";

  section.append(h2, ul);
  return section;
}

function createProjectsSection(projects) {
  const section = document.createElement("section");
  const h2 = document.createElement("h2");
  h2.textContent = "Proyectos";
  section.appendChild(h2);

  projects.forEach(project => {
    const projectDiv = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const link = document.createElement("a");
    link.href = project.link;
    link.target = "_blank";
    link.textContent = "Ver proyecto";

    const img = document.createElement("img");
    img.src = project.preview;
    img.alt = project.title;
    img.style.maxWidth = "100%";
    img.style.marginTop = "10px";

    projectDiv.append(title, description, link, img);
    section.appendChild(projectDiv);
  });

  return section;
}

app.appendChild(createHeader(data));
app.appendChild(createEducationSection(data.education));
app.appendChild(createWorkSection(data.workExperience));
app.appendChild(createSkillsSection(data.skills));
app.appendChild(createProjectsSection(data.projects));