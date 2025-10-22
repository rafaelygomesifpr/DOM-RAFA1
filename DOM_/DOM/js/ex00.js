function somar()
{
    var v1,v2, r
    v1=document.getElementById("primeirovalor").value
    v2=document.getElementById("segundovalor").value
    if(v1=="" || v2=="")
    {
        alert("Os campos devem ser preenchidos")
    }
    else
    {
        r=parseFloat(v1)+parseFloat(v2)
       document.getElementById("resultadosoma").innerHTML=`O resultado da soma é ${r}`
    }

}

function subtrair()
{
    var v1, v2, r 
    v1=document.getElementById("primeirovalor").value
    v2=document.getElementById("segundovalor").value
    if(v1=="" || v2=="")
    {
        alert("Os campos devem ser preenchidos")
    }
    else
    {
        r=parseFloat(v1) - parseFloat(v2)
        document.getElementById("resultadosub").innerHTML=`O resultado da subtração é ${r}`
    }
}

function multiplicar()
{
    var v1,v2,r
    v1=document.getElementById("primeirovalor").value
    v2=document.getElementById("segundovalor").value
    if(v1=="" || v2=="")
    {
        alert("Os campos devem ser preenchidos")
    }
    else
    {
        r=parseFloat(v1) * parseFloat(v2)
        document.getElementById("resultadomult").innerHTML=`O resultado da multiplicação é ${r}`
    }
}

function dividir()
{
    var v1, v2,r 
    v1=document.getElementById("primeirovalor").value
    v2=document.getElementById("segundovalor").value
    if(v1=="" || v2=="")
    {
        alert("Os campos devem ser preenchidos")
    }
    else
    {
        r=parseFloat(v1) / parseFloat(v2)
        document.getElementById("resultadodiv").innerHTML=`O resultado da divisão é ${r}`
    }
}


    

