import { NodeCounter } from "tick-counter";
import { Worker } from "node:worker_threads";
import { resolve } from "node:path";

// Pfad zu deinem Worker-Skript
const workerPath = resolve(
    new URL("../../01-lib/dist/worker/node.worker.js", import.meta.url).pathname
);

// NodeCounter mit echtem Worker
const counter = new NodeCounter(new Worker(workerPath));

// Ausgabe auf der Konsole
counter.onTick((v) => {
    console.log("Tick:", v);
});

// Starten
counter.start();

// Optional: nach 10 Sekunden stoppen
setTimeout(() => {
    counter.stop();
    console.log("Stopped");
}, 10000);
