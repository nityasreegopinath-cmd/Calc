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