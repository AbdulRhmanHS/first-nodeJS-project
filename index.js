// DONE: Know how to create a server
// DONE: Know how to make the server host the index.html
// DONE: Know how to send back the other pages when we have a GET request from the client

import http from "node:http";
import fs from "node:fs";

function goTo(page, res, statusCode = 200) {
  fs.readFile(page, "utf8", (err, data) => {
    if (err) {
      console.log(err);
      res.statusCode = 500;
      res.end();
      return;
    }

    res.writeHead(statusCode, {
      "content-type": "text/html; charset=utf-8",
    });
    res.end(data);
  });
}

http
  .createServer((req, res) => {
    req.on("error", (err) => {
      console.log(err);
      res.end();
    });

    res.on("error", (err) => {
      console.log(err);
    });

    const cwd = ".";
    switch (req.url) {
      case "/":
        goTo(cwd + "/index.html", res);
        break;
      case "/about":
        goTo(cwd + "/about.html", res);
        break;
      case "/contact-me":
        goTo(cwd + "/contact-me.html", res);
        break;
      default:
        goTo(cwd + "/404.html", res, 404);
        break;
    }
  })
  .listen(8080);
