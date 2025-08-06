# LMS Document Formatter テスト

## はじめに

このドキュメントは、LMS Document Formatterのテスト用サンプルです。

### カスタム記法のテスト

#### 色付きテキスト
<font color="#C76653">この文字は赤色で表示されます</font>

<font color="#2E8B57">この文字は緑色で表示されます</font>

#### アイコン
<i class="icon information"></i> 重要な情報です

<i class="icon pen"></i> 編集可能な項目です

### 表組みの例

| 項目 | 内容 | 備考 |
| :-- | :-- | :-- |
| 名前 | 田中太郎 | 管理者 |
| 年齢 | 30歳 | - |
| 部署 | 開発部 | エンジニア |

### コードブロック

```bash:実行例
npm install
npm run dev
```

```javascript:サンプルコード
function hello(name) {
  console.log(`Hello, ${name}!`);
}

hello('World');
```

### 引用

> これは引用文です。重要なポイントを強調する際に使用します。

### リスト

- 項目1
- 項目2
  - サブ項目A
  - サブ項目B
- 項目3

1. 順序付きリスト1
2. 順序付きリスト2
3. 順序付きリスト3

## 画像の例

![サンプル画像](https://via.placeholder.com/400x200?text=Sample+Image)

---

以上がサンプルマークダウンです。PDF出力時の改ページやレイアウトを確認してください。