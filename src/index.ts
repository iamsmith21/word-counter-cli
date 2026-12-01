import * as fs from "fs";
import { analyzeText } from "./wordCounter";

//We will grab the file path from the command line arguments

const filePaths = process.argv.slice(2);

if (filePaths.length === 0) {
  console.error("Error: Please provide at least one file path");
  console.error("Usage: npm start <file1.txt> <file2.txt>");
  process.exit(1);
}

//Now we will loop through all the files provided

filePaths.forEach((fileP) => {
  try {
    const content = fs.readFileSync(fileP, "utf-8");
    const result = analyzeText(content);

    console.log(`\n --- Analysis for ${fileP} ---`);
    console.log(`Words:         ${result.words}`);
    console.log(`Lines:         ${result.lines}`);
    console.log(`Characters:    ${result.characters}`);
  } catch (error) {
    //We will show error if one of the file fails. And we will not crash the whole app. Simply we will log it.
    console.error(
      `\n[ERROR] Could not read file : ${fileP} : ${(error as Error).message}`,
    );
  }
});


