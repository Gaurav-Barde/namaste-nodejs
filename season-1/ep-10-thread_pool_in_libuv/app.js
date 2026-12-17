const fs = require("fs");
const crypto = require("crypto");

const time = Date.now();

for (let i of [1, 2, 3, 4, 5, 6, 7]) {
  crypto.pbkdf2(
    "My Secret Password",
    "salt",
    10000000,
    64,
    "sha-512",
    (err, derivedKey) => {
      console.log("Time taken for: " + i + "---" + (Date.now() - time));
    },
  );
}

fs.readFile(
  "../ep-06-sync-asyn-setTimeoutZero/file.txt",
  "utf-8",
  (err, data) => {
    console.log("File read successfully");
  },
);

console.log("Sync code");
