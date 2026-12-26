"use strict";
const express = require('express');
const app = express();
//expressを読み込み・初期化．appという名称で使用する．
const path = require("path");
const fs = require("fs");
//pathモジュールとfsモジュールを使用

app.set('view engine', 'ejs');
//テンプレートエンジンの設定
app.use("/public", express.static(__dirname + "/public"));
app.use("/images", express.static(__dirname + "/images"));
app.use("/css", express.static(__dirname + "/css"));
//静的ファイルのディレクトリを指定
app.use(express.urlencoded({extended:true}));
//リクエストボディを使えるようにする

const dataPath = path.join(__dirname, "data", "data.json");
let data = [];
//-----

//関数-----
//書き出しを行う関数writeJSON
function writeJSON(array){
    let myJSON = JSON.stringify(array, null, 2);
    //配列dataをJSONに変換
    fs.writeFileSync("data/data.json", myJSON);
    //data.jsonに書き込み
    console.log("The JSON file has been saved.");
};
//idの最大値を返す関数compare
function compare(array){
    let maxID = 0;
    for(let i = 0; i < data.length; i++){//全データをチェック
        if(data[i].id > maxID){//最大値候補が見つかったら
            maxID = data[i].id;
            //値を更新
        };
    };
    return maxID;
};
//-----

//Material Manager-----
//ランディングページ
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

//一覧表示
app.get("/data", (req, res) => {
    res.render('all_data', {data:data});
});

//追加フォームへ
app.get("/data/add", (req, res) => {
    res.sendFile(__dirname + "/public/adding.html");
});
//登録処理
app.post("/data/registration", (req, res) => {
    const id = compare(data)+1;
    console.log("new id is %d", id);
    //idの新規生成

    const name = req.body.name;
    const type = req.body.type;
    const extension = req.body.extension;
    const source = req.body.source;
    const place = req.body.place;
    const memo = req.body.memo;

    let flesh = {id:id, name:name, type:type, extension:extension, source:source, place:place, memo:memo};
    //新規データをfleshとして組み合わせる
    data.push(flesh);
    console.log(data);
    //配列dataに追加

    writeJSON(data);
    //配列をJSONに記録
    res.render('detail_data', {data:flesh});
});

//編集フォームへ
app.get("/data/edit/:number", (req, res) => {
    const number = Number(req.params.number);
    let index = data.findIndex(item => item.id === number);
    //インデックスを取得

    if(index === -1){
        return res.status(404).send("データが見つかりません．");
    };

    let pickup = data[index];
    console.log(pickup);
    res.render('editing', {data:pickup});
});
//編集処理
app.post("/data/update/:number", (req, res) => {
    const id = Number(req.params.number);
    let index = data.findIndex(item => item.id === id);
    console.log("now id is %d", id);
    console.log("now index is %d", index);
    //インデックスを取得

    data[index].name = req.body.name;
    data[index].type = req.body.type;
    data[index].extension = req.body.extension;
    data[index].source = req.body.source;
    data[index].place = req.body.place;
    data[index].memo = req.body.memo;
    //データを上書き
    writeJSON(data);
    //配列をJSONに記録

    let pickup = data[index];
    console.log(pickup);
    res.render('detail_data', {data:pickup});
});

//まとめて削除フォームへ
app.get("/data/select_delete", (req, res) => {
    res.render('selecting', {data:data});
});
//削除処理
app.post("/data/delete", (req, res) => {
    let IDs = req.body.deleteID;
    //削除対象のidを取得
    if(!Array.isArray(IDs)){
        IDs = [IDs];
    };
    //対象が１件のみでも配列として扱う
    IDs = IDs.map(Number);
    console.log(IDs);
    //配列内の値はすべて数値として扱う

    for(let i = 0; i < IDs.length; i++){//全IDに処理を行う
        let index = data.findIndex(item => item.id === IDs[i]);
        console.log(index);
        //i番目の削除対象の，インデックスを取得
        data.splice(index, 1);
        //削除して配列を詰める
    };
    writeJSON(data);
    //配列をJSONに記録

    console.log("All items have been deleted.");
    res.redirect("/public/index.html");
});

//詳細表示
app.get("/data/:number", (req, res) => {
    const number = Number(req.params.number);
    let index = data.findIndex(item => item.id === number);
    //インデックスを取得
    let pickup = data[index];
    console.log(pickup);
    res.render('detail_data', {data:pickup});
});
//-----

//Port-----
app.listen(8080, () => {
    if(!fs.existsSync(dataPath)){ //jsonがなければ
        let nodata = [];
        writeJSON(nodata);
        //空のjsonを新規作成
    };

    let read = fs.readFileSync(dataPath);
    data = JSON.parse(read);
    console.log(data);
    //jsonを読み込んで配列に変換．システムでは配列dataとして扱う

    console.log("Example app listening on port 8080!");
});
//-----