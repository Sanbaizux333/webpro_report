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
    fs.writeFileSync(dataPath, myJSON);
    //data.jsonに書き込み
    console.log("The JSON file has been saved.");
};
//idの最大値を返す関数compare
function compare(array){
    let maxID = 0;
    for(let i = 0; i < array.length; i++){//全データをチェック
        if(array[i].id > maxID){//最大値候補が見つかったら
            maxID = array[i].id;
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
    if(!fs.existsSync(dataPath)){ //もしjsonがなければ
        let title = "Data File not found.";
        let line1 = "data.jsonが見つかりません．サーバの再起動が必要です．";
        let line2 = "再起動が完了しましたら，再度アプリケーションにアクセスしてください．";
        let place = "/public/index.html";
        let Pname = "入口";
        //エラーメッセージの内容

        let message = {title:title, line1:line1, line2:line2, place:place, Pname:Pname};
        res.render('error', {message:message});
    }
    

    else{
        res.render('all_data', {data:data});
    };
});

//追加フォームへ
app.get("/data/add", (req, res) => {
    if(!fs.existsSync(path.join(__dirname, "public", "adding.html"))){ //もし遷移先がなければ
        let title = "Form not found.";
        let line1 = "遷移先が見つかりません．";
        let line2 = "追加フォーム「adding.html」を削除していないかご確認ください．";
        let place = "/data";
        let Pname = "一覧表示";
        //エラーメッセージの内容

        let message = {title:title, line1:line1, line2:line2, place:place, Pname:Pname};
        res.render('error', {message:message});
    }
    

    else{
        res.sendFile(__dirname + "/public/adding.html");
    };
});
//登録処理
app.post("/data/registration", (req, res) => {
    const id = compare(data)+1;
    console.log("new id is %d", id);
    //idの新規生成

    const title = req.body.title;
    const name = req.body.name;
    const type = req.body.type;
    const overview = req.body.overview;

    const arc = req.body.arc;
    const kukuru = req.body.kukuru;
    const poco = req.body.poco;
    const tosh = req.body.tosh;
    const gogen = req.body.gogen;
    const iga = req.body.iga;
    const chongala = req.body.chongala;
    const choco = req.body.choco;

    const elc = req.body.elc;
    const lieza = req.body.lieza;
    const shu = req.body.shu;
    const shante = req.body.shante;
    const gruga = req.body.gruga;
    const sania = req.body.sania;

    const kelack = req.body.kelack;
    const mofly = req.body.mofly;
    const fujin = req.body.fujin;
    const raijin = req.body.raijin;
    const hemoji = req.body.hemoji;
    const odon = req.body.odon;
    const paundit = req.body.paundit;
    const diekbeck = req.body.diekbeck;

    const memo = req.body.memo;

    if (!title || !name || !type || !overview ) {
        //入力不備がある場合
        let title = "Incomplete input.";
        let line1 = "必須項目が入力されていません．";
        let line2 = "フォームに戻り，再度入力を行ってください．";
        let place = "/data/add";
        let Pname = "追加フォーム";
        //エラーメッセージの内容

        let message = {title:title, line1:line1, line2:line2, place:place, Pname:Pname};
        res.render('error', {message:message});
    }

    else{
        let flesh = {id:id, title:title, name:name, type:type, overview:overview, arc:arc, kukuru:kukuru, poco:poco, tosh:tosh, gogen:gogen, iga:iga, chongala:chongala, choco:choco, elc:elc, lieza:lieza, shu:shu, shante:shante, gruga:gruga, sania:sania, kelack:kelack, mofly:mofly, fujin:fujin, raijin:raijin, hemoji:hemoji, odon:odon, paundit:paundit, diekbeck:diekbeck, memo:memo};
        //新規データをfleshとして組み合わせる
        data.push(flesh);
        console.log(data);
        //配列dataに追加

        try{
            writeJSON(data);
            //データを保存
        } catch (error) {//保存に失敗した場合
            let title = "Registration error.";
            let line1 = "保存に失敗しました．";
            let line2 = "ファイルへの書込権限がない，あるいはディレクトリが存在しないなどの問題が発生しています．";
            let place = "/data/add";
            let Pname = "追加フォーム";
            //エラーメッセージの内容

            let message = {title:title, line1:line1, line2:line2, place:place, Pname:Pname};
            return res.render('error', {message:message});
        };

        res.render('detail_data', {data:flesh});
    };
});

//編集フォームへ
app.get("/data/edit/:number", (req, res) => {
    const number = Number(req.params.number);
    let index = data.findIndex(item => item.id === number);
    //インデックスを取得

    if(index === -1){
        let title = "Data not found.";
        let line1 = "指定されたデータが見つかりません．";
        let line2 = "システムエラー又は，削除済み・存在しないデータを指定している可能性があります．";
        let place = "/data";
        let Pname = "一覧表示";
        //エラーメッセージの内容

        let message = {title:title, line1:line1, line2:line2, place:place, Pname:Pname};
        return res.render('error', {message:message});
    }
    else if(!fs.existsSync(path.join(__dirname, "views", "editing.ejs"))){ //もし遷移先がなければ
        let title = "Form not found.";
        let line1 = "遷移先が見つかりません．";
        let line2 = "追加フォーム「editing.html」を削除していないかご確認ください．";
        let place = `/data/${number}`;
        let Pname = "詳細表示";
        //エラーメッセージの内容

        let message = {title:title, line1:line1, line2:line2, place:place, Pname:Pname};
        return res.render('error', {message:message});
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

    const title = req.body.title;
    const name = req.body.name;
    const type = req.body.type;
    const overview = req.body.overview;

    const arc = req.body.arc;
    const kukuru = req.body.kukuru;
    const poco = req.body.poco;
    const tosh = req.body.tosh;
    const gogen = req.body.gogen;
    const iga = req.body.iga;
    const chongala = req.body.chongala;
    const choco = req.body.choco;

    const elc = req.body.elc;
    const lieza = req.body.lieza;
    const shu = req.body.shu;
    const shante = req.body.shante;
    const gruga = req.body.gruga;
    const sania = req.body.sania;

    const kelack = req.body.kelack;
    const mofly = req.body.mofly;
    const fujin = req.body.fujin;
    const raijin = req.body.raijin;
    const hemoji = req.body.hemoji;
    const odon = req.body.odon;
    const paundit = req.body.paundit;
    const diekbeck = req.body.diekbeck;

    const memo = req.body.memo;

    if(index === -1){
        let title = "Data not found.";
        let line1 = "指定されたデータが見つかりません．";
        let line2 = "システムエラー又は，削除済み・存在しないデータを指定している可能性があります．";
        let place = "/data";
        let Pname = "一覧表示";
        //エラーメッセージの内容

        let message = {title:title, line1:line1, line2:line2, place:place, Pname:Pname};
        return res.render('error', {message:message});
    }
    else if (!title || !name || !type || !overview ) {
        //入力不備がある場合
        let title = "Incomplete input.";
        let line1 = "必須項目が入力されていません．";
        let line2 = "フォームに戻り，再度入力を行ってください．";
        let place = `/data/edit/${id}`;
        let Pname = "編集フォーム";
        //エラーメッセージの内容

        let message = {title:title, line1:line1, line2:line2, place:place, Pname:Pname};
        res.render('error', {message:message});
    }

    else{
        data[index].title = title;
        data[index].name = name;
        data[index].type = type;
        data[index].overview = overview;

        data[index].arc = arc;
        data[index].kukuru = kukuru;
        data[index].poco = poco;
        data[index].tosh = tosh;
        data[index].gogen = gogen;
        data[index].iga = iga;
        data[index].chongala = chongala;
        data[index].choco = choco;

        data[index].elc = elc;
        data[index].lieza = lieza;
        data[index].shu = shu;
        data[index].shante = shante;
        data[index].gruga = gruga;
        data[index].sania = sania;

        data[index].kelack = kelack;
        data[index].mofly = mofly;
        data[index].fujin = fujin;
        data[index].raijin = raijin;
        data[index].hemoji = hemoji;
        data[index].odon = odon;
        data[index].paundit = paundit;
        data[index].diekbeck = diekbeck;

        data[index].memo = memo;
        //配列を上書き

        try{
            writeJSON(data);
            //データを保存
        } catch (error) {//保存に失敗した場合
            let title = "Update error.";
            let line1 = "保存に失敗しました．";
            let line2 = "ファイルへの書込権限がない，あるいはディレクトリが存在しないなどの問題が発生しています．";
            let place = `/data/edit/${id}`;
            let Pname = "編集フォーム";
            //エラーメッセージの内容

            let message = {title:title, line1:line1, line2:line2, place:place, Pname:Pname};
            return res.render('error', {message:message});
        };

        let pickup = data[index];
        console.log(pickup);
        res.render('detail_data', {data:pickup});
    };
});

//まとめて削除フォームへ
app.get("/data/select_delete", (req, res) => {
    if(!fs.existsSync(path.join(__dirname, "views", "selecting.ejs"))){ //もし遷移先がなければ
        let title = "Form not found.";
        let line1 = "遷移先が見つかりません．";
        let line2 = "削除フォーム「selecting.ejs」を削除していないかご確認ください．";
        let place = `/data`;
        let Pname = "一覧表示";
        //エラーメッセージの内容

        let message = {title:title, line1:line1, line2:line2, place:place, Pname:Pname};
        res.render('error', {message:message});
    }

    else{
        res.render('selecting', {data:data});
    };
});
//削除処理
app.post("/data/delete", (req, res) => {
    let IDs = req.body.deleteID;
    //削除対象のidを取得

    if (!IDs) {// 削除対象が選択されていない場合
        let title = "No data selected.";
        let line1 = "削除対象が選択されていません．";
        let line2 = "削除するデータを選択してください．";
        let place = "/data/select_delete";
        let Pname = "削除フォーム";

        let message = {title:title, line1:line1, line2:line2, place:place, Pname:Pname};

        return res.render('error', {message:message});
    };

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

        if(index !== -1){//削除対象が確認できれば
            data.splice(index, 1);
            //削除して配列を詰める
        };
    };

    try{
        writeJSON(data);
        //データを保存
    } catch (error) {//保存に失敗した場合
        let title = "Deletion error.";
        let line1 = "削除処理に失敗しました．";
        let line2 = "ファイルへの書込権限がない，あるいはディレクトリが存在しないなどの問題が発生しています．";
        let place = "/data/select_delete";
        let Pname = "削除フォーム";
        //エラーメッセージの内容

        let message = {title:title, line1:line1, line2:line2, place:place, Pname:Pname};
        return res.render('error', {message:message});
    };

    console.log("All items have been deleted.");
    res.redirect("/data");
});

//詳細表示
app.get("/data/:number", (req, res) => {
    const number = Number(req.params.number);
    let index = data.findIndex(item => item.id === number);
    //インデックスを取得

    if(index === -1){ //もし指定したデータがなければ
        let title = "Data not found.";
        let line1 = "指定されたデータが見つかりません．";
        let line2 = "システムエラー又は，削除済みのデータを指定している可能性があります．";
        let place = "/data";
        let Pname = "一覧表示";
        //エラーメッセージの内容

        let message = {title:title, line1:line1, line2:line2, place:place, Pname:Pname};
        return res.render('error', {message:message});
    };
    
    
    let pickup = data[index];
    console.log(pickup);
    res.render('detail_data', {data:pickup});
});
//-----

//Port-----
app.listen(8080, () => {
    if(!fs.existsSync(path.dirname(dataPath))){//ディレクトリがなければ
        fs.mkdirSync(path.dirname(dataPath), {recursive:true});
        //新規作成
    };
    if(!fs.existsSync(dataPath)){ //jsonがなければ
        let nodata = [];
        writeJSON(nodata);
        //空のjsonを新規作成
    };

    try{
        let read = fs.readFileSync(dataPath);
        data = JSON.parse(read);
        console.log(data);
        //jsonを読み込んで配列に変換．システムでは配列dataとして扱う
    }catch{
        console.log("ファイルの読み込みに失敗しました．");
        process.exit(1);//読み込めない場合は終了させる
    };

    console.log("Example app listening on port 8080!");
});
//-----