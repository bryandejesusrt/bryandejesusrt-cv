import "./App.css";
import { cv } from "./data/cv";

const sectionIconClass = "w-4 h-6 text-gray-800 shrink-0";

const UserIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={sectionIconClass}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z"
      clipRule="evenodd"
    />
  </svg>
);

const BriefcaseIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={sectionIconClass}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M7.5 5.25a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v.205c.933.085 1.857.197 2.774.334 1.454.218 2.476 1.483 2.476 2.917v3.033c0 1.211-.734 2.352-1.936 2.752A24.726 24.726 0 0 1 12 15.75c-2.73 0-5.357-.442-7.814-1.259-1.202-.4-1.936-1.541-1.936-2.752V8.706c0-1.434 1.022-2.7 2.476-2.917A48.814 48.814 0 0 1 7.5 5.455V5.25Zm7.5 0v.09a49.488 49.488 0 0 0-6 0v-.09a1.5 1.5 0 0 1 1.5-1.5h3a1.5 1.5 0 0 1 1.5 1.5Zm-3 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z"
      clipRule="evenodd"
    />
    <path d="M3 18.4v-2.796a4.3 4.3 0 0 0 .713.31A26.226 26.226 0 0 0 12 17.25c2.892 0 5.68-.468 8.287-1.335.252-.084.49-.189.713-.311V18.4c0 1.452-1.047 2.728-2.523 2.923-2.12.282-4.282.427-6.477.427a49.19 49.19 0 0 1-6.477-.427C4.047 21.128 3 19.852 3 18.4Z" />
  </svg>
);

const FolderIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={sectionIconClass}
    aria-hidden="true"
  >
    <path d="M19.5 21a3 3 0 0 0 3-3v-4.5a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3V18a3 3 0 0 0 3 3h15ZM1.5 10.146V6a3 3 0 0 1 3-3h5.379a2.25 2.25 0 0 1 1.59.659l2.122 2.121c.14.141.331.22.53.22H19.5a3 3 0 0 1 3 3v1.146A4.483 4.483 0 0 0 19.5 9h-15a4.483 4.483 0 0 0-3 1.146Z" />
  </svg>
);

const SquaresIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={sectionIconClass}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M3 6a3 3 0 0 1 3-3h2.25a3 3 0 0 1 3 3v2.25a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6Zm9.75 0a3 3 0 0 1 3-3H18a3 3 0 0 1 3 3v2.25a3 3 0 0 1-3 3h-2.25a3 3 0 0 1-3-3V6ZM3 15.75a3 3 0 0 1 3-3h2.25a3 3 0 0 1 3 3V18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-2.25Zm9.75 0a3 3 0 0 1 3-3H18a3 3 0 0 1 3 3V18a3 3 0 0 1-3 3h-2.25a3 3 0 0 1-3-3v-2.25Z"
      clipRule="evenodd"
    />
  </svg>
);

const sectionTitleClass = "text-xl font-bold text-gray-800";
const sidebarTitleClass = "text-md font-semibold pb-2 text-gray-800";
const sidebarTextClass = "text-sm leading-6 text-gray-700";
const chipClass =
  "rounded border border-gray-200 px-1.5 py-0.5 text-xs text-gray-600";
const linkClass = "text-sky-600 hover:underline";

function App() {
  const { contact } = cv;
  const visibleLinks = cv.links.filter((link) => link.url);

  return (
    <>
      <div className="max-w-4xl shadow-container-shadow rounded-md pb-16 my-12 bg-white mx-auto max-md:h-full max-sm:min-w-60 print:shadow-none print:my-0 print:pb-0">
        <div className="container grid grid-flow-row mx-auto pt-12 px-6 sm:px-14 relative">
          <h1 className="font-sans font-medium text-4xl leading-10 text-black-text pr-28 sm:pr-0">
            {cv.name.first} <span className="md:block">{cv.name.last}</span>
          </h1>
          <p className="mt-1 text-sm font-normal text-neutral-800">
            {cv.headline}
          </p>

          <div className="absolute top-10 right-4 sm:right-12 mt-4 mr-4 flex flex-row gap-5 items-end print:hidden">
            <svg
              className="p-1 cursor-pointer text-gray-400"
              width="25"
              height="25"
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
            >
              <path
                className="c40us "
                d="M7 0h2v2H7zM12.88 1.637l1.414 1.415-1.415 1.413-1.413-1.414zM14 7h2v2h-2zM12.95 14.433l-1.414-1.413 1.413-1.415 1.415 1.414zM7 14h2v2H7zM2.98 14.364l-1.413-1.415 1.414-1.414 1.414 1.415zM0 7h2v2H0zM3.05 1.706 4.463 3.12 3.05 4.535 1.636 3.12z"
              ></path>
              <path
                className="cwnoo"
                d="M8 4C5.8 4 4 5.8 4 8s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4Z"
              ></path>
            </svg>
            <svg
              className="p-1 cursor-pointer text-gray-400"
              width="25"
              height="25"
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
            >
              <path
                className="cwnoo"
                d="M6.2 1C3.2 1.8 1 4.6 1 7.9 1 11.8 4.2 15 8.1 15c3.3 0 6-2.2 6.9-5.2C9.7 11.2 4.8 6.3 6.2 1Z"
              ></path>
              <path
                className="c4foe"
                d="M12.5 5a.625.625 0 0 1-.625-.625 1.252 1.252 0 0 0-1.25-1.25.625.625 0 1 1 0-1.25 1.252 1.252 0 0 0 1.25-1.25.625.625 0 1 1 1.25 0c.001.69.56 1.249 1.25 1.25a.625.625 0 1 1 0 1.25c-.69.001-1.249.56-1.25 1.25A.625.625 0 0 1 12.5 5Z"
              ></path>
            </svg>
            <button
              type="button"
              onClick={() => window.print()}
              title="Descargar CV en PDF"
              aria-label="Descargar CV en PDF"
              className="text-gray-400 hover:text-gray-600"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="p-1"
                width="27"
                height="27"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                />
              </svg>
            </button>
          </div>
        </div>

        <main>
          {/* Logros destacados */}
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8 px-6 sm:px-14">
            {cv.highlights.map((highlight) => (
              <li
                key={highlight.label}
                className="rounded-md bg-neutral-10 px-4 py-3 break-inside-avoid"
              >
                <p className="text-lg font-bold text-gray-800">
                  {highlight.value}
                </p>
                <p className="text-sm font-medium text-gray-700">
                  {highlight.label}
                </p>
                <p className="mt-1 text-xs text-gray-600">{highlight.detail}</p>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mt-10 px-6 sm:px-14">
            <div className="md:col-span-2 space-y-10 min-w-0">
              {/* Perfil profesional */}
              <section className="flex">
                <div className="mt-1">{UserIcon}</div>
                <div className="ml-2">
                  <h3 className={sectionTitleClass}>Perfil profesional</h3>
                  <p className="text-md text-left mt-2 text-gray-700 font-normal">
                    {cv.summary}
                  </p>
                </div>
              </section>

              {/* Experiencia */}
              <section className="flex">
                <div className="mt-1">{BriefcaseIcon}</div>
                <div className="ml-2 w-full min-w-0">
                  <h3 className={sectionTitleClass}>Experiencia</h3>
                  <ol className="mt-3 space-y-6 border-l border-gray-200 pl-4">
                    {cv.experience.map((job) => (
                      <li
                        key={`${job.company}-${job.period}`}
                        className="relative break-inside-avoid"
                      >
                        <span
                          className="absolute -left-[21px] top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-gray-400"
                          aria-hidden="true"
                        />
                        <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                          {job.period}
                          {job.place && ` · ${job.place}`}
                        </p>
                        <h4 className="text-md font-semibold text-gray-800">
                          {job.company}
                        </h4>
                        <p className="text-sm text-gray-600">{job.role}</p>
                        <p className="mt-1 text-sm text-gray-700">{job.text}</p>
                        <ul className="mt-2 flex flex-wrap gap-1.5">
                          {job.tags.map((tag) => (
                            <li key={tag} className={chipClass}>
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>
            </div>

            <aside className="md:col-span-1 pt-1 md:pl-8 space-y-6">
              <div>
                <h2 className={sidebarTitleClass}>Datos Personales</h2>
                <a href={contact.mapsUrl} target="_blank" rel="noreferrer">
                  {contact.location.map((line) => (
                    <p key={line} className={sidebarTextClass}>
                      {line}
                    </p>
                  ))}
                </a>
                <p className={sidebarTextClass}>
                  <a href={contact.phone.href}>{contact.phone.label}</a>
                </p>
                <p className="text-sm leading-6 text-sky-600 print:text-xs">
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </p>
              </div>

              <div>
                <h2 className={sidebarTitleClass}>Educación</h2>
                <div className="space-y-3">
                  {cv.education.map((item) => (
                    <div key={item.school}>
                      <p className="text-sm font-medium text-gray-800">
                        {item.school}
                      </p>
                      <p className="text-sm text-gray-700">{item.title}</p>
                      <p className="text-xs text-gray-500">{item.period}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className={sidebarTitleClass}>Competencias</h2>
                <div className="space-y-2">
                  {cv.skills.map((skill) => (
                    <div key={skill.group}>
                      <p className="text-sm font-medium text-gray-800">
                        {skill.group}
                      </p>
                      <p className={sidebarTextClass}>
                        {skill.items.join(", ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className={sidebarTitleClass}>Idiomas</h2>
                {cv.languages.map((language) => (
                  <p key={language.name} className={sidebarTextClass}>
                    {language.name} : {language.level}
                  </p>
                ))}
              </div>

              {visibleLinks.length > 0 && (
                <div>
                  <h2 className={sidebarTitleClass}>Links</h2>
                  {visibleLinks.map((link) => (
                    <p
                      key={link.label}
                      className="text-sm leading-6 text-sky-600"
                    >
                      <a href={link.url} target="_blank" rel="noreferrer">
                        {link.label}
                      </a>
                    </p>
                  ))}
                </div>
              )}

              <div>
                <h2 className={sidebarTitleClass}>Hobbies</h2>
                <p className={sidebarTextClass}>{cv.hobbies}</p>
              </div>
            </aside>
          </div>

          <div className="mt-12 px-6 sm:px-14 space-y-12">
            {/* Proyectos */}
            <section className="flex">
              <div className="mt-1">{FolderIcon}</div>
              <div className="ml-2 w-full min-w-0">
                <h3 className={sectionTitleClass}>Proyectos destacados</h3>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                  {cv.projects.map((project) => (
                    <article key={project.name} className="break-inside-avoid">
                      {project.image && (
                        <a
                          href={project.image}
                          target="_blank"
                          rel="noreferrer"
                          className="mb-3 block overflow-hidden rounded-md border border-gray-200 print:hidden"
                        >
                          <img
                            src={project.image}
                            alt={`Captura de ${project.name}`}
                            loading="lazy"
                            className="aspect-video w-full object-cover object-top"
                          />
                        </a>
                      )}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <h4 className="text-md font-semibold text-gray-800">
                          {project.name}
                        </h4>
                        {project.status && (
                          <span className="rounded-full bg-neutral-10 px-2 py-0.5 text-xs text-gray-600">
                            {project.status}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500">{project.kind}</p>
                      <p className="mt-1 text-sm text-gray-700">
                        {project.text}
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <li key={tech} className={chipClass}>
                            {tech}
                          </li>
                        ))}
                      </ul>
                      {project.url && (
                        <p className="mt-2 text-sm">
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noreferrer"
                            className={linkClass}
                          >
                            Ver proyecto ↗
                          </a>
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Más trabajo */}
            <section className="flex">
              <div className="mt-1">{SquaresIcon}</div>
              <div className="ml-2 w-full min-w-0">
                <h3 className={sectionTitleClass}>Más trabajo</h3>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                  {cv.moreWork.map((work) => (
                    <div key={work.title} className="break-inside-avoid">
                      <h4 className="text-md font-semibold text-gray-800">
                        {work.title}
                      </h4>
                      <p className="mt-1 text-sm text-gray-700">{work.text}</p>
                      {work.images && (
                        <div
                          className={`mt-3 grid gap-2 print:hidden ${
                            work.images.length > 1
                              ? "grid-cols-2"
                              : "grid-cols-1"
                          }`}
                        >
                          {work.images.map((image) => (
                            <a
                              key={image.src}
                              href={image.src}
                              target="_blank"
                              rel="noreferrer"
                              className="block overflow-hidden rounded-md border border-gray-200"
                            >
                              <img
                                src={image.src}
                                alt={image.alt}
                                loading="lazy"
                                className="aspect-video w-full object-cover object-left-top"
                              />
                            </a>
                          ))}
                        </div>
                      )}
                      {work.links && (
                        <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                          {work.links.map((link) => (
                            <li key={link.url}>
                              <a
                                href={link.url}
                                target="_blank"
                                rel="noreferrer"
                                className={linkClass}
                              >
                                {link.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}

export default App;
