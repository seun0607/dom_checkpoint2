document.addEventListener("DOMContentLoaded", function () {
    
    const colorBox = document.getElementById("colorChanger");
    const changeColorBtn = document.getElementById("btn");

   
    function getRandomColor() {
        
        const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
        return randomColor;
    }


    changeColorBtn.addEventListener("click", function () {
        const newColor = getRandomColor();
        colorBox.style.backgroundColor = newColor;
    });
});
    

