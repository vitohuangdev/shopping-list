var input = document.getElementById("userinput");
var button = document.getElementById("enter");
var ul = document.querySelector("ul");
var deleteButtons = document.querySelectorAll(".delete");

function toggleListItem() {
  var items = document.querySelectorAll("li");
  items.forEach((item) => {
    item.addEventListener("click", function () {
      item.classList.toggle("done");
    });
  });
}

function getInputLength() {
  return input.value.length;
}

function createListElement() {
  var li = document.createElement("li");
  li.appendChild(document.createTextNode(input.value));
  ul.appendChild(li);
  input.value = "";
}

function createDeleteButton() {
  var deleteButton = document.createElement("button");
  deleteButton.appendChild(document.createTextNode("Delete"));
  deleteButton.classList.add("delete");
  ul.appendChild(deleteButton);
  deleteButton.addEventListener("click", () => {
    deleteHandler(deleteButton);
  });
}

function addListAfterClick() {
  if (getInputLength() > 0) {
    createListElement();
    createDeleteButton();
  }
}

function addListAfterKeydown(event) {
  if (getInputLength() > 0 && event.key === "Enter") {
    createListElement();
    createDeleteButton();
  }
}

function deleteHandler(deleteButton) {
  var itemToDelete = deleteButton.previousElementSibling;
  itemToDelete.remove();
  deleteButton.remove();
}

button.addEventListener("click", () => {
  addListAfterClick();
  toggleListItem();
});

input.addEventListener("keydown", (event) => {
  addListAfterKeydown(event);
  toggleListItem();
});

deleteButtons.forEach((deleteButton) => {
  deleteButton.addEventListener("click", () => {
    deleteHandler(deleteButton);
  });
});
