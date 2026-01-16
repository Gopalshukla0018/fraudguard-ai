import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


export function callPythonModel(args, callback) {
  try {
    const pythonScriptPath = path.join(
      __dirname,
      "..",
      "..",
      "ai_engine",
      "model.py"
    );

    // Combine script path with arguments
    const processArgs = [pythonScriptPath, ...args];

    // Spawn Python process
    let pythonProcess = spawn("python", processArgs);

    let dataOutput = "";
    let errorOutput = "";

    pythonProcess.stdout.on("data", (data) => {
      dataOutput += data.toString();
    });

    pythonProcess.stderr.on("data", (data) => {
      errorOutput += data.toString();
    });

    pythonProcess.on("close", (code) => {
      if (code !== 0) {
        // Fallback
        if (pythonProcess.spawnargs[0] === "python") {
            const python3Process = spawn("python3", processArgs);
          
        }
        callback(`Process exited with code ${code}: ${errorOutput}`, null);
        return;
      }

      try {
        const result = JSON.parse(dataOutput);
        callback(null, result);
      } catch (parseError) {
        callback(`Failed to parse Python output: ${parseError.message} | Raw: ${dataOutput}`, null);
      }
    });

  } catch (error) {
    callback(error.message, null);
  }
}