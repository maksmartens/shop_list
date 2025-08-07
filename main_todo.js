const myTDinput = document.querySelector("[data-input-to-do]");
const myAddTDbutton = document.querySelector("[data-input-btn]");
const myTDlistBox = document.querySelector("#TDlist");
const myTDmassive = JSON.parse(localStorage.getItem("spisok")) || [];

const saveToLocalStorage = (key = "spisok") => {
    localStorage.setItem(key, JSON.stringify(myTDmassive));
}

const createMyElement = (tagname, textcontent) => {
    const myitem = document.createElement(tagname);
    myitem.textContent = textcontent;
    return myitem;
};

const render = () => {
    myTDlistBox.innerHTML = "";
    myTDmassive.forEach((todo, index) => {
        const myTDitem = createMyElement("div", todo);
        const littleCross = createMyElement("button", "×");
        
        myTDitem.classList.add("list-item");
        littleCross.classList.add("cross-button");
        littleCross.addEventListener("click", () => {
            myTDmassive.splice(index, 1);
            saveToLocalStorage();
            render();
        }
        )

        myTDlistBox.append(myTDitem);
        myTDitem.append(littleCross);
    })
};

//---------

render();

// if (myTDmassive) {
//     myTDmassive.forEach((todo) => {
//             const myTDitem = document.createElement("div");
//             myTDitem.textContent = todo;
//             myTDlistBox.append(myTDitem);
//         })
// }

myAddTDbutton.addEventListener("click", () => {
    if (myTDinput.value.trim()) {
        myTDmassive.unshift(myTDinput.value.trim());
        myTDinput.value = "";

        saveToLocalStorage();
        render();
    }
});


