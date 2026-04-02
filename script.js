// 要素を取得
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

// 追加ボタンをクリックしたとき
addBtn.addEventListener("click", addTodo);

// Enterキーでも追加できるようにする
input.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addTodo();
  }
});

// Todoを追加する関数
function addTodo() {
  const text = input.value.trim();

  // 空なら何もしない
  if (text === "") return;

  // li要素作成
  const li = document.createElement("li");
  li.className = "todo-item";

  // テキスト
  const span = document.createElement("span");
  span.textContent = text;

  // 削除ボタン
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "削除";
  deleteBtn.className = "delete-btn";

  // 削除処理
  deleteBtn.addEventListener("click", function() {
    li.remove();
  });

  // 要素をまとめる
  li.appendChild(span);
  li.appendChild(deleteBtn);
  todoList.appendChild(li);

  // 入力欄リセット
  input.value = "";
}