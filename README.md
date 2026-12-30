# first-nodeJS-project

A basic informational site for practicing Node.js and backend stuff

## What This Project does

The `index.js` file creates a server in which:

- <a href="http://localhost:8080">localhost:8080</a> should take users to `index.html`;
- <a href="http://localhost:8080/about">localhost:8080/about</a> should take users to `about.html`;
- <a href="http://localhost:8080/contact-me">localhost:8080/contact-me</a> should take users to `contact-me.html`;
- `404.html` should display any time the user tries to go to a page not listed above.

## Lessons Learned

- Understanding how to create a local server on my machine.
- Error handling.
- Separation of concerns.

You can host this server via node:

```bash
node ./index.js
```

Or for testing (auto reload):

```bash
node --watch ./index.js
```
