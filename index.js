#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const projectName = args[0] || 'my-site';

const projectDir = path.resolve(process.cwd(), projectName);

if (fs.existsSync(projectDir)) {
  console.error(`Error: Directory "${projectName}" already exists.`);
  process.exit(1);
}

console.log(`Creating sitemill project in ${projectDir}...`);

// Create directories
fs.mkdirSync(projectDir);
fs.mkdirSync(path.join(projectDir, 'pages'));
fs.mkdirSync(path.join(projectDir, 'pages', 'blog'));
fs.mkdirSync(path.join(projectDir, 'partials'));
fs.mkdirSync(path.join(projectDir, 'static'));
fs.mkdirSync(path.join(projectDir, 'static', 'css'));

// package.json
fs.writeFileSync(
  path.join(projectDir, 'package.json'),
  JSON.stringify(
    {
      name: projectName,
      version: '1.0.0',
      scripts: {
        build: 'sitemill build',
        start: 'sitemill serve',
        dev: 'sitemill serve & node --watch-path=pages --watch-path=partials --watch-path=static --watch-path=config.js -e \'require("sitemill").build(require("./config"))\'',
      },
      dependencies: {
        sitemill: '^0.1.0',
      },
    },
    null,
    2
  )
);

// config.js
fs.writeFileSync(
  path.join(projectDir, 'config.js'),
  `module.exports = {
  title: '${projectName}',
};
`
);

// .gitignore
fs.writeFileSync(
  path.join(projectDir, '.gitignore'),
  `node_modules/
dist/
.DS_Store
`
);

// partials/header.ejs
fs.writeFileSync(
  path.join(projectDir, 'partials', 'header.ejs'),
  `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="<%= pageConfig.description || config.title %>">
  <title><%= pageConfig.title %> | <%= config.title %></title>
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <header>
    <nav>
      <a href="/">Home</a>
      <a href="/about.html">About</a>
      <a href="/blog/">Blog</a>
    </nav>
  </header>
  <main>
`
);

// partials/footer.ejs
fs.writeFileSync(
  path.join(projectDir, 'partials', 'footer.ejs'),
  `  </main>
  <footer>
    <p>&copy; ${new Date().getFullYear()} <%= config.title %></p>
  </footer>
</body>
</html>
`
);

// pages/index.ejs
fs.writeFileSync(
  path.join(projectDir, 'pages', 'index.ejs'),
  `<%#
{
  "title": "Home",
  "description": "Welcome to my site"
}
%>
<%- include(partials + 'header.ejs', { config, pageConfig }) %>

<h1>Welcome to <%= config.title %></h1>
<p>This site was built with <a href="https://github.com/monteslu/sitemill">sitemill</a>.</p>

<% if (blogs.length > 0) { %>
<h2>Latest Posts</h2>
<ul>
  <% blogs.forEach(post => { %>
  <li>
    <a href="<%= post.config.link %>"><%= post.config.title %></a>
    <time><%= post.config.date %></time>
  </li>
  <% }) %>
</ul>
<% } %>

<%- include(partials + 'footer.ejs', { config }) %>
`
);

// pages/about.ejs
fs.writeFileSync(
  path.join(projectDir, 'pages', 'about.ejs'),
  `<%#
{
  "title": "About",
  "description": "About this site"
}
%>
<%- include(partials + 'header.ejs', { config, pageConfig }) %>

<h1>About</h1>
<p>This is a static site built with sitemill.</p>

<%- include(partials + 'footer.ejs', { config }) %>
`
);

// pages/blog/index.ejs
fs.writeFileSync(
  path.join(projectDir, 'pages', 'blog', 'index.ejs'),
  `<%#
{
  "title": "Blog",
  "description": "Blog posts"
}
%>
<%- include(partials + 'header.ejs', { config, pageConfig }) %>

<h1>Blog</h1>

<% if (blogs.length > 0) { %>
<ul>
  <% blogs.forEach(post => { %>
  <li>
    <a href="<%= post.config.link %>"><%= post.config.title %></a>
    <time><%= post.config.date %></time>
    <p><%= post.config.description %></p>
  </li>
  <% }) %>
</ul>
<% } else { %>
<p>No posts yet.</p>
<% } %>

<%- include(partials + 'footer.ejs', { config }) %>
`
);

// pages/blog/first-post.ejs
const today = new Date().toISOString().split('T')[0];
fs.writeFileSync(
  path.join(projectDir, 'pages', 'blog', 'first-post.ejs'),
  `<%#
{
  "type": "blog",
  "date": "${today}",
  "title": "First Post",
  "description": "My first blog post"
}
%>
<%- include(partials + 'header.ejs', { config, pageConfig }) %>

<article>
  <h1><%= pageConfig.title %></h1>
  <time><%= pageConfig.date %></time>

  <p>This is your first blog post. Edit this file or create new ones in the <code>pages/blog/</code> directory.</p>

  <p>Add frontmatter with <code>"type": "blog"</code> to have posts appear in the blog listing.</p>
</article>

<%- include(partials + 'footer.ejs', { config }) %>
`
);

// static/css/style.css
fs.writeFileSync(
  path.join(projectDir, 'static', 'css', 'style.css'),
  `* {
  box-sizing: border-box;
}

body {
  font-family: system-ui, -apple-system, sans-serif;
  line-height: 1.6;
  max-width: 800px;
  margin: 0 auto;
  padding: 1rem;
  color: #333;
}

header nav {
  display: flex;
  gap: 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid #eee;
  margin-bottom: 2rem;
}

header nav a {
  color: #0066cc;
  text-decoration: none;
}

header nav a:hover {
  text-decoration: underline;
}

main {
  min-height: calc(100vh - 200px);
}

footer {
  margin-top: 3rem;
  padding-top: 1rem;
  border-top: 1px solid #eee;
  color: #666;
  font-size: 0.9rem;
}

h1, h2, h3 {
  color: #111;
}

a {
  color: #0066cc;
}

time {
  color: #666;
  font-size: 0.9rem;
}

article time {
  display: block;
  margin-bottom: 1rem;
}

code {
  background: #f4f4f4;
  padding: 0.2em 0.4em;
  border-radius: 3px;
  font-size: 0.9em;
}

ul {
  padding-left: 1.5rem;
}

li {
  margin-bottom: 0.5rem;
}
`
);

console.log('');
console.log('Done! To get started:');
console.log('');
console.log(`  cd ${projectName}`);
console.log('  npm install');
console.log('  npm start');
console.log('');
