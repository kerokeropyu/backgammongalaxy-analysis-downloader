(async () => {
    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
    
    // ダウンロード間隔（秒）。短すぎるとブラウザがブロックするので3秒程度を推奨
    const WAIT_TIME = 3000; 

    while (true) {
        console.log("現在のページのダウンロードを開始します...");

        // 1. 現在のページのダウンロードボタンをすべて取得
        // 構造から、ダウンロードアイコンを持つ親のdivをクリック対象にする
        const downloadButtons = Array.from(document.querySelectorAll('img[src*="icon-download.svg"]'))
            .map(img => img.parentElement);

        for (let btn of downloadButtons) {
            btn.click();
            await sleep(WAIT_TIME); 
        }

        console.log("現在のページの処理が完了しました。次のページへ移動します。");

        // 2. 「Next Arrow」ボタンを探してクリック
        const nextButton = document.querySelector('img[src*="next-arrow.svg"]')?.parentElement;

        if (nextButton && !nextButton.disabled) {
            nextButton.click();
            // ページ遷移と読み込みを待つ
            await sleep(5000); 
        } else {
            console.log("最後のページに到達したか、次のページが見つかりません。終了します。");
            break;
        }
    }
})();