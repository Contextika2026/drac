document.documentElement.classList.add("js");
document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.CONTEXTIKA || {};
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  const closeMenu = () => {
    if (!menu || !nav) return;
    menu.setAttribute("aria-expanded", "false");
    menu.textContent = "Menu";
    nav.classList.remove("is-open");
  };
  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = menu.getAttribute("aria-expanded") !== "true";
      if (open) { menu.setAttribute("aria-expanded","true"); menu.textContent="Close"; nav.classList.add("is-open"); }
      else closeMenu();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
        closeMenu(); menu.focus();
      }
    });
    nav.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
    window.matchMedia("(min-width: 851px)").addEventListener("change", e => { if(e.matches) closeMenu(); });
  }
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  const email = typeof cfg.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.email) ? cfg.email : "";
  const emailLink = document.querySelector("[data-contact-email]");
  if (emailLink) {
    if(email){ emailLink.textContent=email; emailLink.href="mailto:"+email; }
    else { emailLink.textContent="Email address to be confirmed"; emailLink.removeAttribute("href"); }
  }
  ["phone","address","linkedIn"].forEach(key=>{
    const entry=document.querySelector("[data-contact-"+key.toLowerCase()+"]");
    if (!entry || !cfg[key]) return;
    entry.hidden=false;
    const value=entry.querySelector("[data-value]");
    value.textContent=cfg[key];
    if(key==="phone") value.href="tel:"+String(cfg[key]).replace(/[^+\d]/g,"");
    if(key==="linkedIn") {
      try { const url=new URL(cfg[key]); if(url.protocol==="https:") { value.href=url.href; value.textContent="LinkedIn"; } else entry.hidden=true; }
      catch { entry.hidden=true; }
    }
  });
  const form = document.querySelector("#brief-form");
  if (!form) return;
  const send = document.querySelector("#open-email");
  const copy = document.querySelector("#copy-brief");
  const status = document.querySelector("#form-status");
  const getBrief = () => {
    const fields = new FormData(form);
    return "Hello CONTEXTIKA,\n\nI'd like to discuss a potential project.\n\nName: "+fields.get("name")+"\nEmail: "+fields.get("email")+"\nOrganisation: "+(fields.get("organisation")||"Not provided")+"\nArea of interest: "+fields.get("interest")+"\n\nProject brief:\n"+fields.get("message");
  };
  const displayDraft = () => {
    const area = document.querySelector("#brief-draft");
    area.hidden=false;
    const text=area.querySelector("textarea");
    text.value=getBrief(); text.focus(); text.select();
  };
  send.hidden=!email;
  if (!email) status.textContent="Email delivery is not configured. You can still copy your brief.";
  form.addEventListener("submit",e=>{
    e.preventDefault();
    if(!form.reportValidity())return;
    if(!email){displayDraft(); status.textContent="Your brief is ready to copy.";return;}
    const params = "?subject="+encodeURIComponent("Project enquiry — CONTEXTIKA")+"&body="+encodeURIComponent(getBrief());
    window.location.href="mailto:"+email+params;
    status.textContent="Your email draft should open in your email app. Review it and send it when ready.";
  });
  copy.addEventListener("click", async ()=>{
    if(!form.reportValidity()) return;
    try {
      if(!navigator.clipboard)throw Error("No clipboard");
      await navigator.clipboard.writeText(getBrief()); status.textContent="Brief copied. Paste it into an email or document.";
    } catch {
      displayDraft(); status.textContent="Select and copy the brief below.";
    }
  });
});
