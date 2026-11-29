import fs from 'fs';

const readDatabase = (filePath) => new Promise((resolve, reject) => {
  fs.readFile(filePath, 'utf-8', (err, data) => {
    if (err) {
      reject(new Error('Cannot load the database'));
      return;
    }

    const lines = data.trim().split('\n');
    const students = {};

    for (let i = 1; i < lines.length; i += 1) {
      const line = lines[i].trim();
      if (line) {
        const parts = line.split(',');
        const firstName = parts[0].trim();
        const field = parts[parts.length - 1].trim();

        if (!students[field]) {
          students[field] = [];
        }
        students[field].push(firstName);
      }
    }

    resolve(students);
  });
});

export default readDatabase;
