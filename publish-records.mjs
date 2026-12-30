
import { spawnSync } from "node:child_process";

function run(command, args) {
  const result = spawnSync(command, args, {
    stdio: "inherit",
    shell: process.platform === "win32"
  });

  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }

  if (result.status !== 0) {
    console.error(`Command failed: ${command}`);
    process.exit(result.status || 1);
  }
}

// Step 1: Excel se JSON update
run("node", ["excel-to-json.mjs"]);

const file = "public/data/certificates.json";

// Step 2: Check whether certificate records changed
const check = spawnSync(
  "git",
  ["diff", "--quiet", "HEAD", "--", file]
);

if (check.status === 0) {
  console.log("Koi naya record change nahi hai.");
  process.exit(0);
}

if (check.status !== 1) {
  console.error("Git status check failed.");
  process.exit(1);
}

// Step 3: Commit only certificates.json
run("git", [
  "commit",
  "--only",
  "-m",
  "Update certificate records",
  "--",
  file
]);

// Step 4: Push to GitHub
run("git", ["push"]);

console.log("Records successfully uploaded to GitHub!");
