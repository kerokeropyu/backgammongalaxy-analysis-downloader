# backgammongalaxy-analysis-downloader

Backgammon Galaxyの解析ページ（Analysis）から、全ページの棋譜（.matファイル）を自動で一括ダウンロードするためのブラウザ用スクリプトです。

## 概要

Backgammon Galaxyの公式機能には「全試合一括ダウンロード」が存在しません。このスクリプトをブラウザのデベロッパーツールで実行することで、ページ内のダウンロードボタンを順次クリックし、自動的に次のページへ遷移しながら、過去の戦績をすべて収集します。

## 準備

実行前にブラウザ（Chrome推奨）で以下の設定を行ってください。

1.  **自動保存の有効化**:
    *   設定 > ダウンロード > **「ダウンロード前に各ファイルの保存場所を確認する」をオフ**にする。
    *   これをしないと、ファイルごとに保存確認ダイアログが表示されます。
2.  **一括ダウンロードの許可**:
    *   スクリプト実行中、ブラウザのアドレスバー右側に「このサイトが複数のファイルをダウンロードしようとしています」という警告が出た場合は、**「許可」**を選択してください。

## 使い方

1.  [Backgammon Galaxy Analysis](https://play.backgammongalaxy.com/analysis) にログインした状態でアクセスします。
2.  `F12` キー（または右クリック ＞ 検証）を押し、**Console** タブを開きます。
3.  初回実行時のみ、コンソールに `allow pasting` と入力して Enter を押します（ブラウザのセキュリティ保護を解除するため）。
4.  以下のコードをコピーして貼り付け、Enter を押します。

```javascript
(async () => {
    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
    const WAIT_TIME = 3000; // ダウンロードの間隔（ミリ秒）

    while (true) {
        console.log("現在のページのダウンロードを開始します...");
        const downloadButtons = Array.from(document.querySelectorAll('img[src*="icon-download.svg"]'))
            .map(img => img.parentElement);

        for (let btn of downloadButtons) {
            btn.click();
            await sleep(WAIT_TIME); 
        }

        console.log("次のページへ移動します...");
        const nextButton = document.querySelector('img[src*="next-arrow.svg"]')?.parentElement;

        if (nextButton && !nextButton.disabled) {
            nextButton.click();
            await sleep(5000); // ページ読み込み待ち
        } else {
            console.log("全ページの処理が完了しました。");
            break;
        }
    }
})();
```

## 注意事項

*   **実行速度**: `WAIT_TIME` を短くしすぎると、サーバー側から一時的にブロックされたり、ブラウザがフリーズしたりする恐れがあります。デフォルトの3秒程度を推奨します。
*   **自己責任**: 本スクリプトは個人利用を目的としています。サイトの利用規約を遵守し、自己責任で使用してください。
*   **途中で止まった場合**: ネットワークエラーなどで停止した場合は、ページをリロードして止まったページから再度スクリプトを実行してください。

## License
MIT License