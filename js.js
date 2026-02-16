
let counter = 0;

function tickUp()
{
    counter++;
    document.getElementById("counter").textContent = counter;

}

function tickDown()
{
    counter--;
    document.getElementById("counter").textContent = counter;

}



function runForLoop()
{
    let text =" ";
    
    for (let i=0; i <= counter; i++ )
    { 
        text += i +" ";

    }

    document.getElementById("forLoopResult").innerHTML = text;

}




function showOddNumbers()
{
    let text = "";

    for (let i =1; i <= counter; i++)
    {
        if (i % 2 == 1 )
        {
            text += i +" ";

        }

    }

    document.getElementById("oddNumberResult").innerHTML = text;

}


function addMultiplesToArray()
{
    let arr = [];

    for (let i = counter; i >=5; i--)
    {
        if (i % 5 == 0)
        {
            arr.push(i);

        }

    }

    console.log(arr)
}


function printCarObject()
{
    car =
    {
        
        cType: document.getElementById("carType").value,
        cMPG: document.getElementById("carMPG").value,
        cColor: document.getElementById("carColor").value

    }

    console.log(car);

}





function loadCar(num)
{
    let selectedCar;

    if (num == 1) selectedCar = carObject1;
    if (num == 2) selectedCar = carObject2;
    if (num == 3) selectedCar = carObject3;

    document.getElementById("carType").value = selectedCar.cType;
    document.getElementById("carMPG").value = selectedCar.cMPG;
    document.getElementById("carColor").value = selectedCar.cColor;


}



function changeColor(choice) {
    let color = "";

    if (choice == 1) color = "red";
    if (choice == 2) color = "green";
    if (choice == 3) color = "blue";

    document.getElementById("styleParagraph").style.color = color;
}
















