const form = document.getElementById("form");
const otherInput = document.getElementById("otherInput");
const addBtn = document.getElementById("addBtn");
const category = document.getElementById("category");
const type_ = document.getElementById("type");
const expenseInput = document.getElementById("expenseInput");
const note = document.getElementById("note");
const date = document.getElementById("date");
// const amt = parseFloat(expenseInput.value);

const dialogBox = document.getElementById("dialogBox");
const continueBtn = document.getElementById("continueBtn");
const cancelBtn = document.getElementById("cancelBtn");

const load = document.getElementById("load");
//listContainer

const listContainer = document.getElementById("listContainer");

//
// Details Dialog
const detailsDialog = document.getElementById("detailsDialog");
const transId = document.getElementById("transId");
const dateDisplay = document.getElementById("dateDisplay");
const descDisplay = document.getElementById("descDisplay");
const categoryDisplay = document.getElementById("categoryDisplay");
const detailsCloseBtn = document.getElementById("detailsCloseBtn");
const detailsBtn = document.getElementById("detailsBtn");
const deleteBtn = document.getElementById("deleteBtn");
//

let expTrack = JSON.parse(localStorage.getItem("expTrack"));
if (expTrack === null) {
  localStorage.setItem("expTrack", "[]");
  expTrack = [];
}

let typeVal = "";
console.log(typeVal);
let categoryVal = "";
let dateVal = "";
type_.addEventListener("change", () => {
  typeVal = type_.value;
  console.log(typeVal);
});
category.addEventListener("change", () => {
  categoryVal = category.value;
  console.log(categoryVal);
});
date.addEventListener("change", () => {
  dateVal = date.value;
  console.log(dateVal);
});
function totalIncome() {
  let total = 0;
  expTrack.forEach((el) => {
    if (el.type === "income") {
      total += parseFloat(el.amount);
    }
  });
  return total;
}
function totalExpense() {
  let total = 0;
  expTrack.forEach((el) => {
    if (el.type === "expense") {
      total += parseFloat(el.amount);
    }
  });
  return total;
}
function netProfit() {
  return totalIncome() - totalExpense();
}

function detailsBtnFunc(detailsBtn, obj) {
  detailsDialog.classList.add("hidden");
  detailsBtn.addEventListener("click", () => {
    detailsDialog.classList.remove("hidden");
    listContainer.classList.add("pointer-events-none");
    transId.textContent = obj.id;
    dateDisplay.textContent = obj.date;
    descDisplay.textContent = obj.note;
    categoryDisplay.textContent = obj.category;
  });
}
function detailsCloseBtnFunc() {
  detailsDialog.classList.add("hidden");
  detailsCloseBtn.addEventListener("click", () => {
    detailsDialog.classList.add("hidden");
    listContainer.classList.remove("pointer-events-none");
  });
}
function deleteBtnFunc(obj) {
  let filterArr = expTrack.filter((el) => {
    if (obj.id === el.id) {
      return false;
    } else {
      return true;
    }
  });
  localStorage.setItem("expTrack", JSON.stringify(filterArr));
  expTrack = JSON.parse(localStorage.getItem("expTrack"));
}
// detailsBtnFunc()
detailsCloseBtnFunc();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let amtVal = expenseInput.value;
  console.log(amtVal)
  let otherVal = otherInput.value;
  let noteVal = note.value;
  const otherErr = document.getElementById("otherErr");
  dialogBox.classList.add("hidden");
  otherErr.classList.add("hidden");
  if (!amtVal || !typeVal || !categoryVal || !dateVal) {
    alert("Enter all details");
    return;
  }
  if (!Number(amtVal)){
    alert("Enter amount in Numeric");
    expenseInput.style.border = "2px solid red";
    return;
  }
  if (categoryVal === "other" && !otherVal) {
    otherErr.classList.remove("hidden");
    return;
  }
  dialogBox.classList.remove("hidden");
  if (categoryVal === "other") {
    categoryVal = otherVal;
  }
  let obj = {
    id: expTrack.length + 1,
    amount: parseFloat(amtVal),
    type: typeVal,
    category: categoryVal,
    date: dateVal,
    note: noteVal,
  };
  continueBtn.addEventListener("click", () => {
    expTrack.push(obj);
    localStorage.setItem("expTrack", JSON.stringify(expTrack));
    dialogBox.classList.add("hidden");
    listAppend(obj);
    setTimeout(() => {
      location.reload();
    }, 1000);
    load.classList.toggle("hidden");
  });
  cancelBtn.addEventListener("click", () => {
    // expTrack.pop(obj)
    dialogBox.classList.add("hidden");
  });
});

category.addEventListener("change", (event) => {
  if (event.target.value === "other") {
    otherInput.classList.remove("hidden");
  } else {
    otherInput.classList.add("hidden");
  }
  // console.log(event.target.value);
});

const menuBar = document.getElementById("menuBar");
const cancelBar = document.getElementById("cancelBar");
const menuContent = document.getElementById("menuContent");

menuBar.addEventListener("click", () => {
  menuContent.classList.toggle("hidden");
  menuBar.classList.toggle("hidden");
  cancelBar.classList.toggle("hidden");
});
cancelBar.addEventListener("click", () => {
  menuContent.classList.toggle("hidden");
  menuBar.classList.toggle("hidden");
  cancelBar.classList.toggle("hidden");
});

const userName = document.querySelectorAll(".name");
const income = document.querySelectorAll(".income");
const expense = document.querySelectorAll(".expense");
const profit = document.querySelectorAll(".profit");
userName.forEach((el) => {
  el.textContent = "Veda";
});
function insertToIncome() {
  income.forEach((el) => {
    el.textContent = totalIncome();
  });
  expense.forEach((el) => {
    el.textContent = totalExpense();
  });
  profit.forEach((el) => {
    el.textContent = netProfit();
  });
}

insertToIncome();

function listAppend(obj) {
  const list = document.createElement("li");
  list.classList.add(
    "w-full",
    "md:w-1/2",
    "lg:w-1/4",
    "bg-white",
    "p-3",
    "rounded-md",
    "flex",
    "flex-row",
    "items-center",
    "gap-4",
    "overflow-auto"
  );

  const div1 = document.createElement("div");
  list.appendChild(div1);
  const amount = document.createElement("p");
  amount.textContent = obj.amount + " ₹";
  const p1 = document.createElement("p");
  if (obj.type === "income") {
    p1.classList.add("text-green-500", "font-bold");
    p1.textContent = "Income";
  } else if (obj.type === "expense") {
    p1.classList.add("text-red-500", "font-bold");
    p1.textContent = "Expense";
  }
  amount.classList.add("text-2xl");

  div1.appendChild(amount);
  div1.appendChild(p1);
  const div2 = document.createElement("div2");
  div2.classList.add("flex", "grow", "justify-end", "gap-4");
  const detailsBtn = document.createElement("button");
  detailsBtn.classList.add("text-white", "bg-gray-400", "p-2", "rounded-md");
  detailsBtn.textContent = "Details";
  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("text-white", "bg-red-400", "p-2", "rounded-md");
  deleteBtn.textContent = "Delete";

  list.appendChild(div2);

  div2.appendChild(detailsBtn);
  div2.appendChild(deleteBtn);

  listContainer.appendChild(list);

  detailsBtnFunc(detailsBtn, obj);
  deleteBtn.addEventListener("click", () => {
    listContainer.removeChild(list);
    dialogBox.classList.remove("hidden");
    continueBtn.addEventListener("click", () => {
      insertToIncome();
      deleteBtnFunc(obj);
      setTimeout(() => {
        location.reload();
      }, 2000);
      load.classList.toggle("hidden");
      dialogBox.classList.add("hidden");
    });
    cancelBtn.addEventListener("click", () => {
      listContainer.appendChild(list);
      dialogBox.classList.add("hidden");
    });
  });
}

for (let el of expTrack) {
  listAppend(el);
}


const filterBy = document.getElementById("filterBy");
const filterContainer = document.getElementById("filterContainer");
const filterCancel = document.getElementById('filterCancel');
filterBy.addEventListener('click', ()=>{
  filterContainer.classList.toggle("hidden");
})
filterCancel.addEventListener('click', ()=>{
  //need to implemented
})
