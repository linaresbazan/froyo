const userInputString = prompt(
  "Please enter some froyo flavors separated by commas.",
  "vanilla, vanilla, vanilla, strawberry, coffee, coffee"
);

const flavorArr = userInputString.replaceAll(" ", "").split(",");

function getItemCount(itemArr) {
    const itemObj = {};
    for (let i = 0; i < itemArr.length; i++) {
        const element = itemArr[i];
        if (element in itemObj) {
            itemObj[element]++;  
        } else {
            itemObj[element] = 1;
        }
    }
    return itemObj;
}

function printItemCount(itemObj) {
    for (const item in itemObj) {
        console.log(item, itemObj[item]);
    }
}

const flavorCountObj = getItemCount(flavorArr);
printItemCount(flavorCountObj);