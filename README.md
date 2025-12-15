# create-sitemill

Scaffold a new [sitemill](https://github.com/monteslu/sitemill) project.

## Usage

```bash
npm create sitemill my-site
```

Or with npx:

```bash
npx create-sitemill my-site
```

Then:

```bash
cd my-site
npm install
npm start
```

## What you get

```
my-site/
├── config.js           # Site configuration
├── package.json        # Dependencies and scripts
├── .gitignore
├── pages/
│   ├── index.ejs       # Home page with blog listing
│   ├── about.ejs       # About page
│   └── blog/
│       ├── index.ejs   # Blog index
│       └── first-post.ejs
├── partials/
│   ├── header.ejs      # Site header and nav
│   └── footer.ejs      # Site footer
└── static/
    └── css/
        └── style.css   # Basic styles
```

A minimal, working site ready to customize.

## License

MIT
