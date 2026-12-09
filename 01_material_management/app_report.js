"use strict";
const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname+"/puvlic"));
app.use(express.urlencoded({extended:true}));
//-----

//Default-----
app.get("/hello", (req, res) => {
    res.write('Hello, World\n');
});
app.use((req, res, next) => {
    res.status(404).send('ページが見つかりません');
});
//-----

//Material Manager-----
//-----

//Management of Self-Published Titles-----
//-----

//ArcTheLad2 GamePlay Log-----
//-----

//Port-----
app.listen(8080, () => console.log("Example app listening on port 8080!"));