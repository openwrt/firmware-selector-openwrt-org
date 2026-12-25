export const $ = document.querySelector.bind(document);
export const $$ = document.querySelectorAll.bind(document);

export function show(query) {
  (typeof query === "string" ? $(query) : query).classList.remove("hide");
}

export function hide(query) {
  (typeof query === "string" ? $(query) : query).classList.add("hide");
}

export function split(str) {
  return str.match(/[^\s,]+/g) || [];
}

export function showAlert(message) {
  $("#alert").innerText = message;
  show("#alert");
}

export function hideAlert() {
  hide("#alert");
  $("#alert").innerText = "";
}

export function setValue(query, value) {
  const e = $(query);
  const p = e.closest(".row");
  if (value !== undefined && value.length > 0) {
    if (e.tagName === "A") {
      e.href = value;
    } else {
      e.innerText = value;
    }
    show(e);
    show(p);
  } else {
    hide(e);
    hide(p);
  }
}

export function formatDate(date) {
  if (date) {
    const d = Date.parse(date);
    return new Date(d).toLocaleString();
  }
  return date;
}

export function append(parent, tag) {
  const element = document.createElement(tag);
  parent.appendChild(element);
  return element;
}

export function snapshotWarning() {
  return new Promise((resolve) => {
    const modal = document.getElementById("snapshot-warning");
    const proceedBtn = document.getElementById("proceed-button");
    const cancelBtn = document.getElementById("cancel-button");

    modal.classList.add("active");
    proceedBtn.focus();

    function close(result) {
      modal.classList.remove("active");
      proceedBtn.removeEventListener("click", onOk);
      cancelBtn.removeEventListener("click", onCancel);
      modal.removeEventListener("click", onOverlay);
      resolve(result);
    }

    function onOk() {
      close("proceed");
    }
    function onCancel() {
      close("cancel");
    }
    function onOverlay(e) {
      if (e.target === modal) close("cancel");
    }

    proceedBtn.addEventListener("click", onOk);
    cancelBtn.addEventListener("click", onCancel);
    modal.addEventListener("click", onOverlay);
  });
}
