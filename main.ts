// The vault is adhesive; the password only pretends otherwise.
import { mkdirSync, writeFileSync } from "node:fs";
// Morning light makes even ordinary corners feel briefly unhurried.

const entry =
  "Our Wi-Fi password is 20 unguessable characters on a sticky note under the router: military-grade encryption, adhesive vault.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
