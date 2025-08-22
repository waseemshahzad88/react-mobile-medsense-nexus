const fs = require('fs');

const contents = JSON.parse(fs.readFileSync('./package.json', 'utf-8'));
const newBuildNumber = contents.build + 1;

// Node and Android
contents.build = newBuildNumber;
const newContents = JSON.stringify(contents, null, 2);
fs.writeFileSync('./package.json', newContents);

// Log
console.log(`\nBuild version is: ${contents.version}`);
console.log(`Build number is now: ${contents.build}\n`);
