function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function anchor(label, href) {
  const a = el("a", "", label);
  a.href = href;
  if (href.startsWith("http")) {
    a.target = "_blank";
    a.rel = "noopener";
  }
  return a;
}

function resolveItem(item) {
  const url = (item.url || item.file || "").trim();
  if (!url) return { kind: "soon" };
  if (item.type === "link") return { kind: "link", open: url };
  let m = url.match(/docs\.google\.com\/presentation\/d\/(e\/)?([\w-]+)/);
  if (m) {
    return { kind: "embed", open: url, src: "https://docs.google.com/presentation/d/" + (m[1] || "") + m[2] + "/embed?start=false&loop=false" };
  }
  m = url.match(/docs\.google\.com\/document\/d\/(e\/)?([\w-]+)/);
  if (m) {
    const base = "https://docs.google.com/document/d/" + (m[1] || "") + m[2];
    return { kind: "embed", open: url, src: m[1] ? base + "/pub?embedded=true" : base + "/preview" };
  }
  m = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (m) return { kind: "embed", open: url, src: "https://drive.google.com/file/d/" + m[1] + "/preview" };
  if (/\.(png|jpe?g|gif|webp|svg)(\?|#|$)/i.test(url)) return { kind: "image", open: url, src: url };
  if (/\.pdf(\?|#|$)/i.test(url)) return { kind: "embed", open: url, src: url };
  return { kind: "link", open: url };
}

function buildViewer(item, info) {
  const box = el("div", "viewer");
  if (info.kind === "image") {
    const img = el("img");
    img.src = info.src;
    img.alt = item.label;
    box.appendChild(img);
  } else {
    const frame = el("iframe");
    frame.src = info.src;
    frame.title = item.label;
    frame.loading = "lazy";
    frame.allowFullscreen = true;
    box.appendChild(frame);
  }
  box.appendChild(anchor("Open in a new tab", info.open));
  return box;
}

function buildMaterials(project) {
  const wrap = el("div", "materials");
  const viewerSlot = el("div", "viewer-slot");
  let openButton = null;

  project.items.forEach(function (item) {
    const info = resolveItem(item);
    if (info.kind === "soon") {
      const pending = el("button", "", item.label + " (coming soon)");
      pending.type = "button";
      pending.disabled = true;
      wrap.appendChild(pending);
      return;
    }
    if (info.kind === "link") {
      wrap.appendChild(anchor(item.label, info.open));
      return;
    }
    const button = el("button", "", item.label);
    button.type = "button";
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", function () {
      const wasOpen = openButton === button;
      viewerSlot.replaceChildren();
      if (openButton) openButton.setAttribute("aria-expanded", "false");
      openButton = null;
      if (!wasOpen) {
        viewerSlot.appendChild(buildViewer(item, info));
        button.setAttribute("aria-expanded", "true");
        openButton = button;
      }
    });
    wrap.appendChild(button);
  });

  const fragment = document.createDocumentFragment();
  fragment.appendChild(wrap);
  fragment.appendChild(viewerSlot);
  return fragment;
}

function renderProjects() {
  const list = document.getElementById("project-list");
  PROJECTS.forEach(function (project) {
    const article = el("article", "project");
    article.appendChild(el("h3", "", project.title));
    article.appendChild(el("p", "meta", project.dates + (project.status ? " | " + project.status : "")));
    article.appendChild(el("p", "", project.summary));
    if (project.tags) {
      const tags = el("div", "tags");
      project.tags.forEach(function (tag) {
        tags.appendChild(el("span", "", tag));
      });
      article.appendChild(tags);
    }
    article.appendChild(buildMaterials(project));
    list.appendChild(article);
  });
}

function renderExperience() {
  const list = document.getElementById("experience-list");
  RESUME.experience.forEach(function (job) {
    const row = el("article", "entry");
    row.appendChild(el("p", "meta", job.dates));
    const body = el("div");
    body.appendChild(el("h3", "", job.title));
    body.appendChild(el("p", "org", job.org));
    const ul = el("ul");
    job.bullets.forEach(function (text) {
      ul.appendChild(el("li", "", text));
    });
    body.appendChild(ul);
    row.appendChild(body);
    list.appendChild(row);
  });
}

function renderEducation() {
  const list = document.getElementById("education-list");
  RESUME.education.forEach(function (entry) {
    const row = el("article", "entry");
    row.appendChild(el("p", "meta", entry.dates));
    const body = el("div");
    body.appendChild(el("h3", "", entry.degree));
    body.appendChild(el("p", "org", entry.school));
    if (entry.note) body.appendChild(el("p", "", entry.note));
    row.appendChild(body);
    list.appendChild(row);
  });
}

function renderSkills() {
  const list = document.getElementById("skills-list");
  RESUME.skills.forEach(function (group) {
    list.appendChild(el("dt", "", group.label));
    list.appendChild(el("dd", "", group.items));
  });
}

function renderHeader() {
  document.getElementById("name").textContent = RESUME.name;
  document.getElementById("tagline").textContent = RESUME.tagline;
  const about = document.getElementById("about");
  RESUME.about.forEach(function (text) {
    about.appendChild(el("p", "", text));
  });
  if (RESUME.photo) {
    const photo = document.getElementById("photo");
    photo.src = RESUME.photo;
    photo.hidden = false;
  }
  const nav = document.getElementById("links");
  RESUME.links.forEach(function (item) {
    nav.appendChild(anchor(item.label, item.href));
  });
}

renderHeader();
renderProjects();
renderExperience();
renderEducation();
renderSkills();

const SCROLL_FADE = false;

function setupReveal() {
  if (!SCROLL_FADE || !("IntersectionObserver" in window)) return;
  const targets = document.querySelectorAll("#about, h2, .project, .entry, #skills-list");
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle("visible", entry.isIntersecting);
      });
    },
    { threshold: 0.15 }
  );
  targets.forEach(function (target) {
    target.classList.add("reveal");
    observer.observe(target);
  });
}

setupReveal();
