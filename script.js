// IS GAME RECHAJ - SUPABASE

const SUPABASE_URL = "https://ijjlxpzvjlxvrosujubf.supabase.co";

const SUPABASE_KEY = "sb_publishable_ysav7AmN1czzhrqUCADRzQ_Cg7cbMB-";

const supabaseClient = window.supabase.createClient(

  SUPABASE_URL,

  SUPABASE_KEY

);

// NAVIGATION

const nav = document.getElementById("nav");

const hamburger = document.getElementById("hamb");

hamburger.addEventListener("click", () => {

  const open = nav.classList.toggle("open");

  hamburger.setAttribute("aria-expanded", open ? "true" : "false");

});

document.getElementById("year").textContent = new Date().getFullYear();

// MODAL

const overlay = document.getElementById("overlay");

const registerForm = document.getElementById("registerForm");

const loginForm = document.getElementById("loginForm");

const formMessage = document.getElementById("formMessage");

function showModal(type) {

  registerForm.hidden = type !== "register";

  loginForm.hidden = type !== "login";

  formMessage.textContent = "";

  document.getElementById("dialogTitle").textContent =

    type === "register" ? "Kreye kont ou" : "Konekte sou kont ou";

  document.getElementById("dialogDesc").textContent =

    type === "register"

      ? "Ranpli enfòmasyon sa yo pou kreye kont ou."

      : "Antre imel ak modpas ou pou konekte.";

  overlay.classList.add("show");

}

document.querySelectorAll("[data-modal]").forEach(button => {

  button.addEventListener("click", () => showModal(button.dataset.modal));

});

document.querySelectorAll("[data-service]").forEach(button => {

  button.addEventListener("click", () => showModal("register"));

});

function closeModal() {

  overlay.classList.remove("show");

}

document.getElementById("close").addEventListener("click", closeModal);

document.getElementById("ok").addEventListener("click", closeModal);

overlay.addEventListener("click", event => {

  if (event.target === overlay) closeModal();

});

document.querySelectorAll("#nav a").forEach(link => {

  link.addEventListener("click", () => nav.classList.remove("open"));

});

// ENSKRIPSYON

registerForm.addEventListener("submit", async event => {

  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();

  const email = document.getElementById("registerEmail").value.trim();

  const password = document.getElementById("registerPassword").value;

  formMessage.textContent = "Tanpri tann...";

  const { error } = await supabaseClient.auth.signUp({

    email,

    password,

    options: {

      data: { full_name: fullName }

    }

  });

  if (error) {

    formMessage.textContent = error.message;

    return;

  }

  formMessage.textContent =

    "Enskripsyon reyisi! Verifye imel ou pou konfime kont lan.";

});

// KONEKSYON

loginForm.addEventListener("submit", async event => {

  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();

  const password = document.getElementById("loginPassword").value;

  formMessage.textContent = "Tanpri tann...";

  const { error } = await supabaseClient.auth.signInWithPassword({

    email,

    password

  });

  if (error) {

    formMessage.textContent = error.message;

    return;

  }

  formMessage.textContent = "Ou konekte avèk siksè!";

setTimeout(() => {

  window.location.href = "dashboard.html";

}, 1000);});



    
