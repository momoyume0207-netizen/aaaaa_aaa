// // タイトル書き換え
// document.title = "うおｗ";

// // DOM操作　取得　➡　変更　➡　変わる

// //取得   document.querySelector("セレクタ");
// const heading = document.querySelector("h1");

// console.log(heading)

// //複数要素がある場合　➡　最初の一つしか表示されない

// //idがついてる要素を取得したい　➡　＃
// const eventStatus = document.queryCommandEnabled("#event-status")

// console.log(eventStatus)

// const paragraghs = document.querySelectorAll("p")

// paragraghs.forEach(paragragh => {
//     console.log(paragragh);
// })

// //テキスト変更
// const heading = document.querySelector("h1");
// heading.textContent = "くそさみー"

// console.log(heading.textContent)

// //条件分岐

// const eventTitle = document.querySelector("#event-title");

// const isOpen = true;

// // if (isOpen) {
// //     eventStatus.textContent = "開催中";
// // } else {
// //     eventStatus.textContent = "開催前";
// // }
// //タグとして取得できる（危険性あり）
// console.log(eventTitle.innerHTML)

// const eventimage = document.querySelector("#event-image");
// eventimage.src = "https://placehold.co/680x280/2563eb/ffffff?text=Student+Exhibition";

// // - `src`：画像ファイルの読み込み元
// // - `alt`：画像の代替テキスト

// const eventLink = document.querySelector("#event-link");
// eventLink.setAttribute("title", "イベント説明文へ移動します");

// console.log(eventLink.getAttribute("title"))

// //CSSをいじる
// const h1 = document.querySelector("h1");
// h1.style.color = "red";
// h1.style.fontSize = "100px"
// //取得した要素.style.CSSプロパティ名 = "値";
// // はいふんが使えないのでキャメルケースで記述

const eventStatus = document.querySelector("#event-status");
console.log(eventStatus.classList);

eventStatus.classList.add("status-active")
const eventCard = document.querySelector(".event-card");

eventCard.classList.add("event-featured");