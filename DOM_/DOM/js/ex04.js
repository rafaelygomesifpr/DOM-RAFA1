 function compatibilizar() {
        var usuario, senha
            usuario = document.getElementById("usuario").value;
            senha = document.getElementById("senha").value;

            if (usuario === "RAFAELY" && senha === "1223") {
                alert("Acesso liberado");
            } else {
                alert("Acesso negado");
            }
        }