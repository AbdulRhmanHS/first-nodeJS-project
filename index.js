// DONE: Know how to create a server
// DONE: Know how to make the server host the index.html
// DONE: Know how to send back the other pages when we have a GET request from the client

import http from "node:http";
import fs from "node:fs";

function goTo(page, res) {
  fs.readFile(page, "utf8", (err, data) => {
    if (err) {
      console.log(err);
      res.end();
      return;
    }

    if (data) {
      res.writeHead(200, {
        "content-type": "text/html",
      });
    } else {
      res.writeHead(404, {
        "content-type": "text/html",
      });
    }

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

    switch (req.url) {
      case "/":
        goTo("./index.html", res);
        break;
      case "/about":
        goTo("./about.html", res);
        break;
      case "/contact-me":
        goTo("./contact-me.html", res);
        break;
      default:
        goTo("./404.html", res);
        break;
    }
  })
  .listen(8080);
