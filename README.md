# Ex.06 Design of a Standard Calculator
## Date:07.12.2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
calc.html

<html>
<head>
    <title>Calculator</title>
    <link rel="stylesheet" href="calc.css">
    <script src="calc.js"></script>
</head>

<body>
    <h1 align="center">Calculator</h1>
    <h2 align="center">G Nitya Sree (26012026)</h2>
    <div class="container">

        <input type="text" disabled id="display">

        <br><br>

        <div class="parent">

            <div class="child">
                <button onclick="append('1')">1</button>
                <button onclick="append('2')">2</button>
                <button onclick="append('3')">3</button>
            </div>

            <div class="child">
                <button onclick="append('4')">4</button>
                <button onclick="append('5')">5</button>
                <button onclick="append('6')">6</button>
            </div>

            <div class="child">
                <button onclick="append('7')">7</button>
                <button onclick="append('8')">8</button>
                <button onclick="append('9')">9</button>
            </div>

            <div class="child">
                <button onclick="append('+')">+</button>
                <button onclick="append('-')">-</button>
                <button onclick="append('*')">*</button>
                <button onclick="append('/')">/</button>
            </div>

            <br><br>

            <div class="child">
                <button onclick="append('0')">0</button>
                <button onclick="append('.')">.</button>
                <button onclick="Clear();">AC</button>
                <button onclick="Result();">=</button>
            </div>

        </div>
    </div>
</body>
</html>

calc.css

.container
{
    border: 3px solid black;
    width: 15%;
    padding: 80px;
    background: bisque;
    border-radius: 10px;
}

button
{
    border-radius: 30%;
    border: 4px solid red;
    
}

.parent
{
    display: flex;
    justify-content: space-around;
}

calc.js

function append(x)
{
    document.getElementById('display').value += x;
}

function Result()
{
    var exp = document.getElementById('display').value;

    document.getElementById('display').value = eval(exp);
}

function Clear()
{
    document.getElementById('display').value = "";
}
```
## OUTPUT:
![alt text](image.png)
## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
