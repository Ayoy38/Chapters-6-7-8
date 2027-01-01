"use strict";

(async function boot() {
  const loader = document.getElementById("loader");
  const bar = loader.querySelector("i");
  const txt = loader.querySelector(".lp");
  const keep = [];
  let loaded = 0;
  let finished = false;

  try {
    const res = await fetch("config.json", { cache: "no-store" });
    if (!res.ok) throw new Error("config.json");
    window.CFG = await res.json();
  } catch (err) {
    txt.textContent =
      "Could not load config.json. Serve this folder with a local web server.";
    return;
  }

  const CFG = window.CFG;
  document.documentElement.lang = CFG.app.lang || "en";
  document.title = CFG.app.title;
  loader.querySelector(".lt").textContent = CFG.app.title;

  try {
    for (const src of CFG.app.scripts) {
      await new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = src;
        script.onload = resolve;
        script.onerror = () => reject(new Error(src));
        document.body.appendChild(script);
      });
    }
  } catch (err) {
    txt.textContent = "Could not load " + err.message;
    return;
  }

  const finish = () => {
    if (finished) return;
    finished = true;
    loader.remove();
    go(CFG.app.startScene);
    loadRest();
  };

  const tick = () => {
    const percent = Math.round((100 * loaded) / FIRST.length);
    bar.style.width = percent + "%";
    txt.textContent = CFG.loader.label + " " + percent + "%";
  };

  const get = (file, done) => {
    const image = new Image();
    keep.push(image);
    image.onload = image.onerror = done;
    image.src = file;
  };

  function loadRest() {
    let index = 0;
    const next = () => {
      if (index < REST.length) get(REST[index++], next);
    };
    for (let i = 0; i < CFG.loader.restConcurrency; i++) next();
  }

  FIRST.forEach((file) =>
    get(file, () => {
      loaded++;
      tick();
      if (loaded >= FIRST.length) finish();
    }),
  );

  setTimeout(finish, CFG.loader.timeoutMs);

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
