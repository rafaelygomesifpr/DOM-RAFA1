function criarpa() {
    var a1, nt, r, an, lista=[]
    a1 = parseFloat(document.getElementById("a1").value)
    nt = parseInt(document.getElementById("nt").value)
    r = parseFloat(document.getElementById("r").value)

    an = a1 + (nt - 1) * r
    for (var i = 0; i < nt; i++) {
        lista.push(a1 + i * r)
    }
    document.getElementById("resultado").innerHTML = `O ${nt} termo da PA é: ${an}`
    document.getElementById("lista").innerHTML = `Os termos da PA são: ${lista.join(", ")}`
}
    
