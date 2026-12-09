# 開発者用仕様書(仮)
本仕様書では，Webプログラミング講義にて作成した３種のWebアプリケーションの使用について説明する．
この仕様書は開発者向けに書かれたものである．

作成：2026/12/04

## 概要
### 作成したアプリケーションとその概要
名称|概要
:-:|:-
素材ファイル管理DB|所持している素材ファイルについて，保存場所や使用可能範囲などを記録・管理する
在庫管理DB|制作した冊子やグッズの在庫や，搬入出の履歴を管理する
ArcTheLad周回記録システム|1プレイごとの情報や，エンディング到達時の所持品・レベルなどを記録する

## HTTPメソッドとリソース名の一覧
リソース名|HTTPメソッド|詳細
:-:|:-:|:-
||

## データ構造
### ページ構造
#### ページ遷移図
```mermaid
---
    title: トップページから各システム間の遷移図
    config:
        theme: 
        look: handDrawn
---
stateDiagram-v2
	direction LR
    トップページ:/public/index.html
    素材ファイル管理
    頒布物管理
    周回記録

	トップページ --> 素材ファイル管理:/materials
    トップページ --> 頒布物管理:/store
    トップページ --> 周回記録:/logbook

    素材ファイル管理 --> トップページ
    頒布物管理 --> トップページ
    周回記録 --> トップページ
```

```mermaid
---
    title: 素材ファイル管理システムの遷移図
    config:
        theme: 
        look: handDrawn
---
stateDiagram-v2
	direction LR

    トップページ --> 一覧:/materials

    一覧 --> トップページ
    一覧 --> 詳細:/materials/:number
    一覧 --> まとめて削除:get /materials/select_delete
    一覧 --> 追加:/materials/add

    詳細 --> 一覧
    詳細 --> 削除処理:get /delete
    詳細 --> 編集:/materials/edit/:number

    追加 --> 登録処理:post /materials/registration
    登録処理 --> 詳細

    編集 --> 更新処理:post /materials/update/:number
    更新処理 --> 詳細

    まとめて削除 --> 削除処理:get /delete
    削除処理 --> 一覧
```

```mermaid
---
    title: 素材ファイル管理システムの遷移図
    config:
        theme: 
        look: handDrawn
---
stateDiagram-v2
	direction LR

    トップページ --> 一覧:/materials

    一覧 --> トップページ
    一覧 --> 詳細:/materials/:number
    一覧 --> まとめて削除:get /materials/select_delete
    一覧 --> 追加:/materials/add

    詳細 --> 一覧
    詳細 --> 削除処理:get /delete
    詳細 --> 編集:/materials/edit/:number

    追加 --> 登録処理:post /materials/registration
    登録処理 --> 詳細

    編集 --> 更新処理:post /materials/update/:number
    更新処理 --> 詳細

    まとめて削除 --> 削除処理:get /delete
    削除処理 --> 一覧
```
## リソースごとの機能の詳細
