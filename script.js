const add = () => {
    // We gave the number element an id of "number" so we can use that to target it
    let numberElement = document.getElementById("number");
    // We can use the innerText property to get the text inside an element
    let number = numberElement.innerText;
    number = parseInt(number) + 1;
    numberElement.innerText = number;
};