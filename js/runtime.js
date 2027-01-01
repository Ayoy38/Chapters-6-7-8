"use strict";

function asset(name) {
  if (name == null || name === "") return name;
  const file = String(name).endsWith(".webp")
    ? String(name)
    : String(name) + ".webp";
  const dir = (window.CFG && CFG.app && CFG.app.assetPath) || "assets/";
  return file.startsWith(dir) ? file : dir + file.replace(/^\.\//, "");
}

function toneList(list) {
  (list || []).forEach((n) =>
    tone(
      n.freq,
      n.duration,
      n.delay || 0,
      n.type || "triangle",
      n.volume == null ? 0.18 : n.volume,
    ),
  );
}

function lessonFromCfg(src) {
  return {
    d: src.doneKey,
    o: src.openKey,
    end: src.end,
    pill: src.pill,
    stages: src.stages,
  };
}

function allStagesOpen() {
  return !!(window.CFG && CFG.progress && CFG.progress.openAllStages);
}

function stageIsOpen(index, stages, done, open) {
  if (allStagesOpen() || index === 0) return true;
  const stage = stages[index];
  const previous = stages[index - 1];
  return (
    done.includes(previous.id) ||
    done.includes(stage.id) ||
    open.includes(stage.id)
  );
}

function canAdvance(stageId, done) {
  return allStagesOpen() || done.includes(stageId);
}
