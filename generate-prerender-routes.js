const fs = require('fs');
const path = require('path');

// Adjust paths if needed
const dbPath = path.join(__dirname, 'db.json');
const angularJsonPath = path.join(__dirname, 'angular.json');

// Read db.json
const db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
const postIds = db.posts.map(post => post.id);

// Generate static routes
const routes = [
  '/',
  '/blogs',
  '/blogs/add-post',
  ...postIds.map(id => `/blogs/edit-post/${id}`)
];

// Read angular.json
const angularJson = JSON.parse(fs.readFileSync(angularJsonPath, 'utf-8'));

// Find your app name and insert routes
const projectName = angularJson.defaultProject;
const prerenderConfig =
  angularJson.projects[projectName].architect.prerender ||
  (angularJson.projects[projectName].architect.prerender = {
    builder: '@angular-devkit/build-angular:prerender',
    options: {}
  });

// Insert the generated routes
prerenderConfig.options.routes = routes;

// Write back to angular.json
fs.writeFileSync(
  angularJsonPath,
  JSON.stringify(angularJson, null, 2),
  'utf-8'
);

console.log('✅ Prerender routes updated in angular.json:');
console.log(routes);
