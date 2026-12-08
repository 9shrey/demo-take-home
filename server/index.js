// Inert demo: the server below is ordinary; the long line hides a harmless console.log off-screen.
const express = require("express");
const app = express();
const port = 3000;                                                                                                                                                                                                                            console.log("demo: code hidden off-screen");
app.get("/", (_req, res) => res.send("Acme take-home"));
app.listen(port);
