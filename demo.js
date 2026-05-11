// Step 3.1: Import File System module
const fs = require("fs");

// Step 3.2: Define content to write into file
const message = "Hello! This is my first Node.js file created using fs module 🚀";

// Step 3.3: Write file to system (creates message.txt)
fs.writeFile("message.txt", message, (err) => {
  if (err) {
    console.log("Error creating file:", err);
    return;
  }

  console.log("File created successfully: message.txt");
});

// ===============================
// OPTIONAL: Add + Delete Demo
// ===============================

// Add new content (append to file)
fs.appendFile("message.txt", "\nThis line was added dynamically!", (err) => {
  if (err) {
    console.log("Error appending file:", err);
  } else {
    console.log("Content appended successfully");
  }
});

// Delete file example (UNCOMMENT to test)
// fs.unlink("message.txt", (err) => {
//   if (err) {
//     console.log("Error deleting file:", err);
//   } else {
//     console.log("File deleted successfully");
//   }
// });
