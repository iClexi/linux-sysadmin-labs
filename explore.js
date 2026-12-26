"use strict";
const $ = (id) => document.getElementById(id);
let es = Number(new URLSearchParams(location.search).get("lang") === "es");
let current = labs.find((x) => x.id === location.hash.slice(1)) || labs[1];
const tr = (en, spanish) => (es ? spanish : en);
const all = labs.reduce((a, x) => a + x.tasks.length, 0);
const key = "linux-sysadmin-labs:progress:v1";
let done = new Set();
try {
  done = new Set(JSON.parse(localStorage.getItem(key) || "[]"));
} catch {}
function node(tag, text, cls) {
  const el = document.createElement(tag);
  if (text != null) el.textContent = text;
  if (cls) el.className = cls;
  return el;
}
function progress() {
  const count = labs.reduce(
    (a, x) => a + x.tasks.filter((_, i) => done.has(x.id + "-" + i)).length,
    0,
  );
  $("progress").textContent =
    count + tr(" of ", " de ") + all + tr(" complete", " completados");
  const p = document.querySelector("progress");
  p.max = all;
  p.value = count;
  p.setAttribute("aria-label", $("progress").textContent);
}
const normalized = (t) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
function render() {
  document.documentElement.lang = tr("en", "es");
  $("language").textContent = tr("Español", "English");
  $("language").lang = tr("es", "en");
  $("eyebrow").textContent = tr(
    "Michael Robles   /   Systems",
    "Michael Robles   /   Sistemas",
  );
  $("intro").textContent = tr(
    "Ten labs and a command reference. Pick a problem, run the checks in your test VM and record what you find.",
    "Diez laboratorios y una referencia de comandos. Elige un problema, haz las pruebas en tu máquina virtual y anota los resultados.",
  );
  $("search").placeholder = tr(
    "Find a topic or command",
    "Buscar un tema o comando",
  );
  $("search").setAttribute("aria-label", $("search").placeholder);
  progress();
  const q = normalized($("search").value.trim());
  const found = labs.filter((x) =>
    normalized(JSON.stringify([x.id, x.tags, x.title, x.tasks])).includes(q),
  );
  $("list").replaceChildren();
  $("content").replaceChildren();
  if (!found.length) {
    $("content").append(
      node("h2", tr("No matches", "Sin resultados")),
      node(
        "p",
        tr("Try SSH, docker or storage.", "Prueba con SSH, docker o discos."),
      ),
    );
    return;
  }
  if (!found.includes(current)) current = found[0];
  for (const x of found) {
    const b = node("button");
    b.setAttribute("aria-current", String(current === x));
    b.append(node("span", x.id, "number"), node("span", x.title[es]));
    b.onclick = () => {
      current = x;
      try {
        history.replaceState(null, "", "#" + x.id);
      } catch {}
      render();
      const title = $("content").querySelector("h2");
      title.focus({ preventScroll: true });
      if (innerWidth <= 820 || $("content").getBoundingClientRect().top < 0)
        $("content").scrollIntoView();
    };
    $("list").append(b);
  }
  const c = $("content"),
    sub = node("div", null, "subhead"),
    a = node("a", tr("Source notes", "Apuntes originales"));
  a.href = "https://github.com/iClexi/" + current.n;
  sub.append(node("div", tr("Module ", "Módulo ") + current.id, "kicker"), a);
  const title = node("h2", current.title[es]);
  title.tabIndex = -1;
  c.append(sub, title, node("p", current.case[es], "case"));
  current.tasks.forEach((t, i) => {
    const box = node("section", null, "exercise");
    const terminal = node("div", null, "shell"),
      head = node("div", null, "code-head"),
      pre = node("pre");
    const copy = node("button", tr("Copy", "Copiar"), "copy");
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(t.code);
        copy.textContent = tr("Copied", "Copiado");
      } catch {
        const range = document.createRange();
        range.selectNodeContents(pre);
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        copy.textContent = tr("Press Ctrl+C", "Pulsa Ctrl+C");
      }
      setTimeout(() => (copy.textContent = tr("Copy", "Copiar")), 1800);
    };
    head.append(node("span", "Bash"), copy);
    pre.textContent = t.code;
    terminal.append(head, pre);
    const status = node("label", null, "state"),
      check = node("input"),
      id = current.id + "-" + i;
    check.type = "checkbox";
    check.checked = done.has(id);
    check.onchange = () => {
      check.checked ? done.add(id) : done.delete(id);
      try {
        localStorage.setItem(key, JSON.stringify([...done]));
      } catch {}
      progress();
    };
    status.append(
      check,
      node("span", tr("Checked in my lab", "Comprobado en mi laboratorio")),
    );
    box.append(
      node("h3", i + 1 + ". " + t.title[es]),
      node("p", t.ex[es]),
      terminal,
      status,
    );
    c.append(box);
  });
  const note = node("section", null, "note");
  note.append(
    node("strong", tr("What to record", "Qué registrar")),
    node("p", current.note[es]),
  );
  c.append(note);
}
$("language").onclick = () => {
  es = 1 - es;
  try {
    history.replaceState(
      null,
      "",
      "?lang=" + tr("en", "es") + "#" + current.id,
    );
  } catch {}
  render();
};
$("search").oninput = render;
render();
