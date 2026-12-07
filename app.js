(() => {
  "use strict";
  const data = window.PORTFOLIO;
  if (!data) return;
  const profile = data.profile;
  const $ = (selector) => document.querySelector(selector);
  const escape = (text = "") => String(text).replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const icons = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.4 11.4 0 0 0-3.6 22.2c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.9 2.8 1.4 3.5 1.1.1-.8.4-1.4.8-1.7-2.7-.3-5.5-1.3-5.5-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.1 1.2a10.8 10.8 0 0 1 5.7 0c2.2-1.5 3.1-1.2 3.1-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.8 5.4-5.5 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.4 11.4 0 0 0 12 .8Z"/></svg>',
    blog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 3h13a2 2 0 0 1 2 2v16H6a2 2 0 0 1-2-2V3Z"/><path d="M4 17h15M8 7h7M8 11h5"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M15 8V4H4v11h4"/></svg>'
  };

  // 외부 링크는 http(s), 자산은 상대 경로만 허용합니다.
  function safeUrl(value, { asset = false, mail = false } = {}) {
    if (typeof value !== "string" || !value.trim()) return "";
    const url = value.trim();
    if (/^https?:\/\//i.test(url)) return url;
    if (mail && /^mailto:[^\s<>]+$/i.test(url)) return url;
    if (asset && !/^[a-z][a-z\d+.-]*:|^[/\\]|[\x00-\x1f]/i.test(url)) return url;
    return "";
  }
  function link(url, label, className = "", icon = "") {
    const valid = safeUrl(url, { asset: true, mail: true });
    if (!valid) return "";
    const external = /^https?:/i.test(valid);
    return `<a class="${escape(className)}" href="${escape(valid)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${icons[icon] || ""}${escape(label)}${external ? '<span class="sr-only">(새 탭에서 열림)</span>' : ""}</a>`;
  }
  const tagList = (tags = []) => tags.length ? `<ul class="tags">${tags.map((tag) => `<li>${escape(tag)}</li>`).join("")}</ul>` : "";
  let toastTimer;
  function toast(message) {
    const box = $("#toast");
    box.textContent = message;
    box.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.classList.remove("visible"), 3500);
  }

  document.querySelectorAll("[data-bind]").forEach((element) => {
    const value = profile[element.dataset.bind];
    if (value !== undefined) element.textContent = value;
  });
  document.title = `${profile.name} | Portfolio`;
  $("meta[name='description']").content = `${profile.name}의 개발자 포트폴리오. ${profile.intro}`;
  if (safeUrl(profile.siteUrl)) {
    const canonical = document.createElement("link");
    canonical.rel = "canonical";
    canonical.href = profile.siteUrl;
    document.head.appendChild(canonical);
  }
  const photo = $("#profile-photo");
  photo.addEventListener("error", () => {
    if (!photo.src.endsWith("/assets/profile-placeholder.svg")) {
      photo.src = "assets/profile-placeholder.svg";
      photo.alt = "프로필 사진을 넣을 자리";
    }
  });
  photo.src = safeUrl(profile.photo, { asset: true }) || "assets/profile-placeholder.svg";
  photo.alt = profile.photoAlt || `${profile.name} 프로필 사진`;
  $("#terminal-lines").innerHTML = (profile.terminal || []).map(({key, value}) => `<p><span class="terminal-key">${escape(key)}</span><span class="terminal-value">${escape(value)}</span></p>`).join("");
  $("#intro-keywords").innerHTML = (profile.keywords || []).map((keyword) => `<span>${escape(keyword)}</span>`).join("");
  $("#intro-keywords").parentElement.hidden = !profile.keywords?.length;

  const socialLinks = () => link(profile.github, "GitHub", "", "github") + link(profile.blog, "Blog", "", "blog") + (profile.email ? link(`mailto:${profile.email}`, "Email", "", "email") : "");
  $("#hero-links").innerHTML = socialLinks();
  $("#contact-links").innerHTML = socialLinks();
  const resume = safeUrl(profile.resume, { asset: true });
  if (resume) {
    const resumeLink = document.createElement("a");
    resumeLink.className = "button button-outline";
    resumeLink.href = resume;
    resumeLink.target = "_blank";
    resumeLink.rel = "noopener noreferrer";
    resumeLink.textContent = "이력서 보기";
    $("#resume-button").replaceWith(resumeLink);
  } else $("#resume-button").addEventListener("click", () => window.print());

  function proofTrigger(item, label) {
    const image = safeUrl(item.proof?.image, { asset: true });
    const pdf = safeUrl(item.proof?.pdf, { asset: true });
    if (!image) return escape(label);
    return `<button type="button" class="proof-trigger" aria-haspopup="dialog" data-proof-image="${escape(image)}" data-proof-pdf="${escape(pdf)}" data-proof-title="${escape(item.title)}">${escape(label)} <span class="proof-label">증빙 보기</span></button>`;
  }

  function renderTimeline(items, target, section, { titleFirst = false } = {}) {
    $(section).hidden = !items?.length;
    $(target).innerHTML = (items || []).map((item, index) => {
      const [heading, subtitle] = titleFirst && item.title ? [item.title, item.organization] : [item.organization, item.title];
      const headingText = titleFirst ? proofTrigger(item, heading) : escape(heading);
      const galleryTrigger = item.gallery?.length ? `<button type="button" class="proof-trigger" aria-haspopup="dialog" data-gallery-index="${index}">${escape(heading)} <span class="proof-label">${escape(item.galleryLabel || "제작물 보기")}</span></button>` : "";
      const subtitleText = titleFirst ? escape(subtitle) : proofTrigger(item, subtitle);
      return `<article class="timeline-item">
      <div class="timeline-top"><span class="timeline-period">${escape(item.period)}</span>${item.type ? `<span class="type-badge">${escape(item.type)}</span>` : ""}</div>
      <h3>${galleryTrigger || headingText}${link(item.instagram, item.instagramHandle, "proof-label")}</h3>${subtitle ? `<p class="timeline-role">${subtitleText}</p>` : ""}
      ${item.description ? `<p class="timeline-description">${escape(item.description)}</p>` : ""}
      ${item.highlights?.length ? `<ul class="highlights">${item.highlights.map((text) => `<li>${escape(text)}</li>`).join("")}</ul>` : ""}${tagList(item.tags)}</article>`;
    }).join("");
  }
  renderTimeline(data.experience, "#experience-list", "#experience", { titleFirst: true });
  renderTimeline(data.education, "#education-list", "#education");
  renderTimeline(data.training, "#training-list", "#training");

  const projects = data.projects || [];
  const coverClass = (item) => ["ai", "app", "data"].includes(item.cover) ? item.cover : "ai";
  function art() {
    return '<div class="cover-art" aria-hidden="true"><div class="art-top"><i></i><i></i><i></i></div><div class="art-layout"><div class="art-sidebar"></div><div class="art-lines"><i></i><i></i><i></i><i class="art-block"></i></div></div></div>';
  }
  function cover(item, extraClass = "") {
    const image = safeUrl(item.image, { asset: true });
    return `<div class="project-cover ${coverClass(item)} ${extraClass}">${image ? `<img src="${escape(image)}" alt="${escape(item.imageAlt || item.title)}" loading="lazy" width="640" height="400">` : art() + '<span class="cover-label">PROJECT PREVIEW</span>'}</div>`;
  }
  // 이미지 주소가 잘못되어도 깨진 이미지 아이콘 대신 기본 도형을 보여줍니다.
  function attachImageFallbacks(root) {
    root.querySelectorAll(".project-cover img").forEach((image) => image.addEventListener("error", () => {
      image.parentElement.innerHTML = art() + '<span class="cover-label">PROJECT PREVIEW</span>';
    }, { once: true }));
  }
  $("#projects").hidden = !projects.length;
  const categories = ["전체", ...new Set(projects.map((project) => project.category).filter(Boolean))];
  $("#project-filters").innerHTML = categories.map((category, index) => `<button class="filter" type="button" data-filter-index="${index}" aria-pressed="${index === 0}">${escape(category)}</button>`).join("");
  $("#project-grid").innerHTML = projects.map((project, index) => `<article class="project-card" data-project-index="${index}">${cover(project)}<div class="project-body"><div class="project-meta"><span>${escape(project.category)}</span><span>${escape(project.period)}</span></div><h3>${escape(project.title)}</h3>${project.subtitle ? `<p class="project-subtitle">${escape(project.subtitle)}</p>` : ""}${tagList(project.tags)}<div class="project-bottom"><span>${escape(project.role)}</span><button class="detail-button" type="button" data-detail-index="${index}" aria-label="${escape(project.title)} 상세 보기">자세히 보기 <span aria-hidden="true">+</span></button></div></div></article>`).join("");
  attachImageFallbacks($("#project-grid"));
  $("#project-filters").addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter-index]");
    if (!button) return;
    const selected = Number(button.dataset.filterIndex);
    let count = 0;
    document.querySelectorAll("[data-project-index]").forEach((card) => {
      card.hidden = selected !== 0 && projects[Number(card.dataset.projectIndex)].category !== categories[selected];
      if (!card.hidden) count++;
    });
    document.querySelectorAll("[data-filter-index]").forEach((filter) => filter.setAttribute("aria-pressed", String(filter === button)));
    $("#filter-status").textContent = `${categories[selected]} 프로젝트 ${count}개`;
    $("#empty-projects").hidden = count > 0;
  });

  const dialog = $("#project-dialog");
  let detailTrigger;
  function youtubePlayer(video) {
    if (!video || !/^[\w-]{11}$/.test(video.youtubeId)) return "";
    return `<iframe class="youtube-player" src="https://www.youtube-nocookie.com/embed/${video.youtubeId}" title="${escape(video.title)}" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>${link(`https://youtu.be/${video.youtubeId}`, "YouTube에서 열기", "button button-outline activity-link")}`;
  }
  function projectDetail(detail) {
    const image = safeUrl(detail.image, { asset: true });
    const figure = image ? `<figure class="dialog-figure"><a href="${escape(image)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(detail.caption || detail.title)} (새 탭에서 크게 보기)"><img src="${escape(image)}" alt="${escape(detail.imageAlt || detail.title)}" loading="lazy"></a>${detail.caption ? `<figcaption>${escape(detail.caption)}</figcaption>` : ""}</figure>` : "";
    return `<section class="dialog-section"><h3>${escape(detail.title)}</h3><p>${escape(detail.body)}</p>${figure}</section>`;
  }
  function openProject(index, trigger) {
    const project = projects[index];
    if (!project) return;
    detailTrigger = trigger;
    const metadata = [project.period, project.role && `역할 · ${project.role}`, project.team].filter(Boolean);
    const video = project.demoVideo;
    const videoSrc = safeUrl(video?.src, { asset: true });
    const player = videoSrc
      ? `<video class="demo-player" src="${escape(videoSrc)}" aria-label="${escape(video.title)}" controls playsinline preload="metadata"></video>`
      : youtubePlayer(video);
    const videoSection = player ? `<section class="dialog-section dialog-demo" aria-labelledby="dialog-demo-title"><h3 id="dialog-demo-title">시연 영상</h3><p>서비스 배포는 중단되어 시연 영상으로 기능을 소개합니다.</p>${player}</section>` : "";
    $("#dialog-content").innerHTML = `${cover(project, "dialog-cover")}<p class="dialog-category">${escape(project.category)}</p><h2 class="dialog-title" id="dialog-title">${escape(project.title)}</h2>${project.summary ? `<p class="dialog-summary">${escape(project.summary)}</p>` : ""}${metadata.length ? `<div class="dialog-metadata">${metadata.map((value) => `<span>${escape(value)}</span>`).join("")}</div>` : ""}${tagList(project.tags)}${(project.details || []).map(projectDetail).join("")}<div class="dialog-links">${link(project.links?.github, "GitHub", "button button-outline")}${link(project.links?.demo, "서비스 보기", "button")}${link(project.links?.document, "문서 보기", "button button-outline")}</div>`;
    const dialogContent = $("#dialog-content");
    if (videoSection) dialogContent.insertAdjacentHTML("beforeend", videoSection);
    attachImageFallbacks(dialogContent);
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add("modal-open");
    $("#dialog-close").focus();
  }
  $("#project-grid").addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-detail-index]");
    if (trigger) openProject(Number(trigger.dataset.detailIndex), trigger);
  });
  $("#dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (!dialog.open) dialog.querySelector(".demo-player, .youtube-player")?.remove();
    document.body.classList.remove("modal-open");
    detailTrigger?.focus();
  });

  $("#skills").hidden = !data.skills?.length;
  $("#skill-grid").innerHTML = (data.skills || []).map((skill) => {
    const groups = (skill.groups || []).map(({ label, items }) => `<p>${escape(label)}</p>${tagList(items)}`).join("");
    return `<article class="skill-card"><h3>${escape(skill.category)}</h3>${skill.description ? `<p>${escape(skill.description)}</p>` : ""}${tagList(skill.items)}${groups}</article>`;
  }).join("");
  $("#awards").hidden = !data.awards?.length;
  $("#awards-list").innerHTML = (data.awards || []).map((award) => `<article class="award-row"><span class="award-year">${escape(award.year)}</span><div><h3>${proofTrigger(award, award.title)}</h3><p class="award-org">${escape(award.organization)}</p><p class="award-description">${escape(award.description)}</p></div>${award.badge ? `<span class="type-badge">${escape(award.badge)}</span>` : ""}</article>`).join("");

  const proofDialog = $("#proof-dialog");
  function gallerySections(gallery) {
    return gallery.map(({ title, images, layout }) => `<section class="activity-gallery-section"><h3>${escape(title)}</h3><div class="activity-gallery-grid${layout === "pages" ? " activity-gallery-pages" : ""}">${images.map(({ src, caption }) => {
      const image = safeUrl(src, { asset: true });
      return `<figure><a href="${escape(image)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(caption)} (새 탭에서 크게 보기)"><img src="${escape(image)}" alt="${escape(caption)}" loading="lazy"></a><figcaption>${escape(caption)}</figcaption></figure>`;
    }).join("")}</div></section>`).join("");
  }
  $("#main").addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-proof-image]");
    if (!trigger) return;
    const { proofTitle, proofImage, proofPdf } = trigger.dataset;
    $("#proof-title").textContent = proofTitle;
    const project = data.awards?.find((award) => award.title === proofTitle)?.proof?.project;
    const projectContent = project ? `<div class="activity-gallery">${project.details.map(projectDetail).join("")}${gallerySections(project.gallery)}</div>` : "";
    const evidence = `<img src="${escape(proofImage)}" alt="${escape(proofTitle)} 증빙 자료">${link(proofPdf, "PDF 원본 보기", "button button-outline activity-link")}`;
    $("#proof-content").innerHTML = projectContent ? `${projectContent}<section class="activity-gallery-section"><h3>참가확인서</h3>${evidence}</section>` : evidence;
    proofDialog.showModal();
    proofDialog.scrollTop = 0;
  });
  $("#experience-list").addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-gallery-index]");
    if (!trigger) return;
    const item = data.experience[Number(trigger.dataset.galleryIndex)];
    $("#proof-title").textContent = item.title;
    const sections = gallerySections(item.gallery);
    const video = item.galleryVideo;
    const player = youtubePlayer(video);
    const videoSection = player ? `<section class="activity-gallery-section"><h3>${escape(video.title)}</h3>${player}</section>` : "";
    $("#proof-content").innerHTML = `<div class="activity-gallery"><p>${escape(item.description)}</p>${videoSection}${sections}</div>`;
    proofDialog.showModal();
    proofDialog.scrollTop = 0;
  });
  proofDialog.addEventListener("close", () => {
    if (!proofDialog.open) $("#proof-content").replaceChildren();
  });
  const emailLink = profile.email ? link(`mailto:${profile.email}`, profile.email, "button") : "";
  $("#contact-email").innerHTML = emailLink ? emailLink + `<button class="copy-button" id="copy-email" aria-label="이메일 주소 복사">${icons.copy}</button>` : '<span class="email-empty">이메일을 추가할 공간입니다.</span>';
  $("#copy-email")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast("이메일 주소를 복사했어요.");
    } catch {
      toast("주소 복사를 사용할 수 없어요. 이메일 주소를 직접 선택해 복사해주세요.");
    }
  });
  $("#year").textContent = new Date().getFullYear();

  // 비어 있는 섹션은 메뉴에서도 숨깁니다.
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    const section = document.getElementById(anchor.getAttribute("href").slice(1));
    if (section?.hidden) anchor.hidden = true;
  });
  const navigation = $("#navigation");
  const menuButton = $(".menu-toggle");
  function closeMenu(restoreFocus = false) {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "메뉴 열기");
    if (restoreFocus) menuButton.focus();
  }
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    navigation.classList.toggle("open", open);
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-header") || event.target.closest('a[href^="#"]')) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation.classList.contains("open")) closeMenu(true);
  });
  window.matchMedia("(min-width: 701px)").addEventListener("change", () => closeMenu());

  const navLinks = [...navigation.querySelectorAll("a:not([hidden])")];
  const sections = [...document.querySelectorAll("main > section:not([hidden])")];
  let scheduled = false;
  function updateNavigation() {
    const active = sections.filter((section) => section.getBoundingClientRect().top <= 150).at(-1)?.id || "about";
    navLinks.forEach((anchor) => {
      const current = anchor.getAttribute("href") === `#${active}`;
      anchor.classList.toggle("active", current);
      if (current) anchor.setAttribute("aria-current", "location");
      else anchor.removeAttribute("aria-current");
    });
    scheduled = false;
  }
  window.addEventListener("scroll", () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateNavigation); }
  }, { passive: true });
  updateNavigation();
})();
