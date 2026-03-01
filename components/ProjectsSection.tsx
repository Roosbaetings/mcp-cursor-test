import { ProjectCard } from "./ProjectCard";
import type { ProjectItem } from "./ProjectCard";

const projects: Omit<ProjectItem, "index" | "total">[] = [
  {
    title: "Cue2walk app",
    year: "2023/2024",
    bullets: [
      "Flutter app voor iOS en Android",
      "Bluetooth koppeling met een hardware apparaat",
      "Koppeling met een API",
    ],
    description:
      "Samen met een fullstack-developer heb ik de volledige Cue2Walk-applicatie ontwikkeld, vanaf de initiële opzet van de basisstructuur tot het verfijnen van de animaties. Gedurende deze periode heb ik veel bijgeleerd over Flutter en het concept van het Minimum Viable Product (MVP). Het hanteren van een scherpe focus op essentiële functionaliteiten en consequent prioriteren heeft geresulteerd in een gelanceerde app die daadwerkelijk van toegevoegde waarde is voor Parkinsonpatiënten.",
    ctaText: "Download de Cue2Walk app",
    buttons: [
      { label: "Android", href: "#" },
      { label: "iOS", href: "#" },
    ],
  },
  {
    title: "Waar blijft mijn tijd?",
    year: "2024",
    bullets: [
      "Nextjs - React framework website",
      "Animaties op basis van user input",
      "Logica opslaan in de localstorage",
    ],
    description:
      "Met beperkte tijd tot mijn beschikking, heb ik als een solo project een Next.js website ontwikkeld voor MantelzorgNL. Deze website stelt mantelzorgers in staat om inzicht te krijgen in de besteding van hun tijd. Door het beantwoorden van verschillende categorieën met vragen, krijgt de gebruiker aan de hand van dynamische animaties een visuele weergave van hun weekindeling. Tijdens dit traject ben ik diep onder de indruk geraakt van de eenvoud en impact van animaties in React, en voor de snelheid waarmee een React-applicatie kan worden opgezet.",
    buttons: [{ label: "Bekijk de MantelzorgNL website", href: "#" }],
  },
  {
    title: "Fondo app",
    year: "2021/2022",
    bullets: [
      "Ionic app",
      "100.000 download in beide app stores",
      "Animaties op basis van dynamische content",
    ],
    description:
      "Met Fondo maakte ik mijn entree in de app-wereld. Gebouwd met Ionic, een cross-platform UI-toolkit voor mobiele apps. Mijn focus? Het creëren van modulaire UI-componenten: van knoppen tot formulieren, en dynamische cards met reactieve animaties. Het mooiste aan deze app is het bereik dat we ermee hebben gehad, namelijk 100.000 downloads!",
    buttons: [{ label: "Website", href: "#" }],
  },
];

export function ProjectsSection() {
  const total = projects.length;
  return (
    <section
      id="projecten"
      className="relative py-[var(--space-section)]"
      aria-labelledby="projecten-heading"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-12">
        <div className="flex items-center gap-3">
          <span
            className="size-3 shrink-0 rounded-full bg-[var(--color-accent-red)]"
            aria-hidden
          />
          <h2
            id="projecten-heading"
            className="font-display text-fluid-section font-normal text-foreground"
          >
            Projecten
          </h2>
        </div>
        <p className="mt-4 max-w-2xl text-[var(--text-body)] leading-relaxed text-muted sm:mt-6 sm:text-lg">
          Welkom op mijn projectenplein! Hier deel ik mijn ervaring met impactvolle
          projecten die ik heb gedaan bij Todaytomorrow. Door mijn ervaring met
          verschillende frameworks en doelgroepen, ben ik een echte frontend-duizendpoot
          geworden. Ontdek hieronder mijn creaties die de wereld een beetje mooier
          maken!
        </p>
      </div>

      <div className="mt-12">
        {projects.map((project, index) => (
          <ProjectCard
            key={`${project.title}-${index}`}
            {...project}
            index={index + 1}
            total={total}
          />
        ))}
      </div>
    </section>
  );
}
