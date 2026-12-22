import "@fontsource-variable/raleway";
import "./style.css";
import { cv, type Job, type Study } from "./cv";

type Child = Node | string;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<HTMLElementTagNameMap[K]> = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

const list = (items: string[], className = "") =>
  el("ul", { className }, ...items.map((item) => el("li", {}, item)));

const link = (href: string, text: string) => el("a", { href }, text);

function section(title: string, ...children: Child[]) {
  return el("section", {}, el("h2", {}, title), ...children);
}

function job(j: Job) {
  const where = [j.company, j.location].filter(Boolean).join(", ");
  return el(
    "article",
    {},
    el("h3", {}, j.title),
    el("p", { className: "meta" }, `${where} | ${j.period}`),
    el("p", {}, j.summary),
    list(j.highlights),
    ...(j.tech ? [list(j.tech, "tags")] : []),
  );
}

function study(s: Study) {
  return el(
    "article",
    {},
    el("h3", {}, s.degree),
    el("p", { className: "meta" }, `${s.school} | ${s.period}`),
    el("p", {}, s.note),
  );
}

const printButton = el("button", { type: "button", className: "print" }, "Print / save as PDF");
printButton.addEventListener("click", () => window.print());

const header = el(
  "header",
  {},
  el("h1", {}, cv.name),
  el("p", { className: "email" }, link(`mailto:${cv.email}`, cv.email)),
  el("p", { className: "role" }, cv.role),
  printButton,
);

const aside = el(
  "aside",
  {},
  section("Profile", ...cv.profile.map((p) => el("p", {}, p))),
  section(
    "Skills",
    ...cv.skills.flatMap((s) => [el("h3", {}, s.group), list(s.items, "tags")]),
  ),
  section("Education", ...cv.education.map(study)),
  section("Location", list(cv.location, "plain")),
  section(
    "Contact",
    el(
      "ul",
      { className: "plain" },
      el("li", {}, link(`mailto:${cv.email}`, cv.email)),
      el("li", {}, link(cv.portfolio.url, cv.portfolio.label)),
    ),
  ),
);

const main = el("main", {}, section("Professional Experience", ...cv.experience.map(job)));

document.querySelector("#app")!.append(header, el("div", { className: "columns" }, main, aside));
