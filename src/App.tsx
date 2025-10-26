import { useRef, useState, type FormEvent } from "react";
import "./App.css";

interface Iprojects {
  name: string;
  description: string;
  author: string;
  dateC: string;
  dateM: string;
}

function App() {
  const [projects, setProjects] = useState<Iprojects[]>([]);
  const [addProjectClick, setAddProjectClick] = useState<boolean>(false);
  const cpref = useRef<HTMLFormElement>(null);
  const epref = useRef<HTMLFormElement>(null);
  const vpref = useRef<HTMLFormElement>(null);
  const svgref = useRef<SVGSVGElement>(null);

  const addProject = () => {
    if (!addProjectClick) {
      cpref.current!.style.display = "flex";
      svgref.current!.style.transform = "rotate(45deg)";
      setAddProjectClick(true);
    } else {
      cpref.current!.style.display = "none";
      svgref.current!.style.transform = "rotate(0)";
      setAddProjectClick(false);
    }
  };

  const namep = useRef<HTMLInputElement>(null);
  const namepe = useRef<HTMLInputElement>(null);
  const namepv = useRef<HTMLHeadingElement>(null);
  const descriptionp = useRef<HTMLTextAreaElement>(null);
  const descriptionpe = useRef<HTMLTextAreaElement>(null);
  const descriptionpv = useRef<HTMLParagraphElement>(null);
  const authorp = useRef<HTMLInputElement>(null);
  const authorpe = useRef<HTMLInputElement>(null);
  const authorpv = useRef<HTMLParagraphElement>(null);

  const createProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!namep.current!.value || !authorp.current!.value) return;
    const wait = async () => {
      const date = new Date();
      setProjects((prevState) => [
        ...prevState,
        {
          name: namep.current!.value,
          dateC: `${date.getMonth()}/${date.getDay()}/${date.getFullYear()}`,
          dateM: `${date.getMonth()}/${date.getDay()}/${date.getFullYear()}`,
          description: descriptionp.current!.value,
          author: authorp.current!.value,
        },
      ]);
    };
    await wait();
    cpref.current!.style.display = "none";
    svgref.current!.style.transform = "rotate(0)";
    setAddProjectClick(false);
    namep.current!.value = "";
    descriptionp.current!.value = "";
    authorp.current!.value = "";
  };

  const editProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!namepe.current!.value) return;
    const wait = async () => {
      const date = new Date();
      const projectsUptade = projects.map((project) => {
        if (project.name === namepe.current!.placeholder) {
          return {
            ...project,
            name: namepe.current!.value,
            dateM: `${date.getMonth()}/${date.getDay()}/${date.getFullYear()}`,
            description: descriptionpe.current!.value,
          };
        }
        return project;
      });
      setProjects(projectsUptade);
    };
    await wait();
    epref.current!.style.display = "none";
    namepe.current!.value = "";
    descriptionpe.current!.value = "";
    authorpe.current!.value = "";
  };

  return (
    <>
      <header>
        <h1>Projects Hub</h1>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          height="24px"
          viewBox="0 -960 960 960"
          width="24px"
          fill="#fff"
          ref={svgref}
          onClick={addProject}
        >
          <path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"></path>
        </svg>
      </header>
      <main>
        <h1>List of projects</h1>
        {projects.length <= 0 ? (
          <p>No projects found</p>
        ) : (
          <section>
            {projects.map((project, index) => (
              <div
                key={index}
                onClick={() => {
                  namepv.current!.innerText = project.name;
                  descriptionpv.current!.innerText =
                    project.description || "No Description...";
                  authorpv.current!.innerText = project.author;
                  vpref.current!.style.display = "flex";
                }}
              >
                <p id="project-name">
                  <strong>{project.name}</strong>
                </p>
                <p id="project-date">Date created: {project.dateC}</p>
                <p>Date modified: {project.dateM}</p>
                <p>Author: {project.author}</p>
                <section>
                  <button
                    className="edit"
                    onClick={(e) => {
                      e.stopPropagation();
                      namepe.current!.placeholder = project.name;
                      descriptionpe.current!.placeholder =
                        project.description || "No Description...";
                      authorpe.current!.value = project.author;
                      epref.current!.style.display = "flex";
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      height="24px"
                      viewBox="0 -960 960 960"
                      width="24px"
                      fill="#fff"
                    >
                      <path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"></path>
                    </svg>
                  </button>
                  <button
                    className="delete"
                    onClick={(e) => {
                      e.stopPropagation();
                      setProjects(
                        projects.filter((value) => value.name !== project.name)
                      );
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      height="24px"
                      viewBox="0 -960 960 960"
                      width="24px"
                      fill="#fff"
                    >
                      <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"></path>
                    </svg>
                  </button>
                </section>
              </div>
            ))}
          </section>
        )}
        <form className="panel-project" ref={cpref}>
          <h2>Create a new Project</h2>
          <div>
            <label htmlFor="namep">Project name</label>
            <input
              type="text"
              id="namep"
              placeholder="First project"
              ref={namep}
            />
          </div>
          <div>
            <label htmlFor="descriptionp">Project description</label>
            <textarea
              id="descriptionp"
              maxLength={168}
              placeholder="First project is example."
              ref={descriptionp}
            ></textarea>
            <p>168 characters</p>
          </div>
          <div>
            <label htmlFor="authorp">Project author</label>
            <input
              type="text"
              id="authorp"
              placeholder="Example"
              ref={authorp}
            />
          </div>
          <button onClick={createProject}>Create</button>
        </form>
        <form className="panel-project" ref={epref}>
          <h2>Edit Project</h2>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
            fill="#000"
            onClick={() => {
              epref.current!.style.display = "none";
              namepe.current!.value = "";
              descriptionpe.current!.value = "";
              authorpe.current!.value = "";
            }}
          >
            <path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z" />
          </svg>
          <div>
            <label htmlFor="namep">Project name</label>
            <input
              type="text"
              id="namep"
              placeholder="First project"
              ref={namepe}
            />
          </div>
          <div>
            <label htmlFor="descriptionp">Project description</label>
            <textarea
              id="descriptionp"
              maxLength={168}
              placeholder="First project is example."
              ref={descriptionpe}
            ></textarea>
            <p>168 characters</p>
          </div>
          <div>
            <input type="text" id="authorp" ref={authorpe} readOnly />
            <label htmlFor="authorp">Project author</label>
          </div>
          <button onClick={editProject}>Confirm</button>
        </form>
        <section id="panel-view" ref={vpref}>
          <h2 ref={namepv}>Project Name</h2>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
            fill="#000"
            onClick={() => {
              vpref.current!.style.display = "none";
              namepv.current!.innerText = "Project Name";
              descriptionpv.current!.innerText = "Project Description";
              authorpv.current!.innerText = "Project Author";
            }}
          >
            <path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z" />
          </svg>
          <section>
            <p>
              <strong>Description:</strong>
            </p>
            <p ref={descriptionpv}>Project Description</p>
          </section>
          <section>
            <p>
              <strong>Author:</strong>
            </p>
            <p ref={authorpv}>Project Author</p>
          </section>
          <button
            onClick={() => {
              namepe.current!.placeholder = namepv.current!.innerText;
              descriptionpe.current!.placeholder = namepv.current!.innerText;
              authorpe.current!.value = authorpv.current!.innerText;
              epref.current!.style.display = "flex";
              vpref.current!.style.display = "none";
              namepv.current!.innerText = "Project Name";
              descriptionpv.current!.innerText = "Project Description";
              authorpv.current!.innerText = "Project Author";
            }}
          >
            Edit Project
          </button>
          <button
            onClick={() => {
              setProjects(
                projects.filter(
                  (value) => value.name !== namepv.current!.innerText
                )
              );
              vpref.current!.style.display = "none";
              namepv.current!.innerText = "Project Name";
              descriptionpv.current!.innerText = "Project Description";
              authorpv.current!.innerText = "Project Author";
            }}
          >
            Delete Project
          </button>
        </section>
      </main>
      <footer>
        <p>Developed by Athumjs</p>
      </footer>
    </>
  );
}

export default App;
