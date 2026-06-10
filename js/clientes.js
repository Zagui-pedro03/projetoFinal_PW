const ref = db.ref("clientes");

let idcapiturado = null;

$("#cancelar").hide();

$(document).ready(function(){
    $("#tel").mask('(00) 00000-0000');
})
$("#salvar").click(function (){
    let nome = $("#nome").val().toUpperCase();
    let email = $("#email").val().toLowerCase();
    let tel = $("#tel").val();
    

    if (nome === "" || email === "" || tel==""){

        alert("Preencha todos os campos");
        return;
    }

    if (idcapiturado) { //editar
        ref.child(idcapiturado).update({nome, email,tel});
        resetar();
    }
    else{// Salvar
    ref.push({ nome, email,tel});
    }
    limpar();
})

    ref.on("value", dados_tabela => {
        $("#lista").empty();

        $("#lista").append(`
            <tr class="linha">
                <th>NOME</th>
                <th>EMAIL</th>
                <th>TELEFONE</th>
                <th>ID</th>
                <th colspan = "2">Opções</th>
            </tr>
            
            `);

        dados_tabela.forEach(registro => {
            let  reg = registro.val();
            let id = registro.key;

            $("#lista").append(`
                <tr class="linha">
                    <td>${reg.nome}</td>
                    <td>${reg.email}</td>
                    <td>${reg.tel}</td>
                    <td>${id}</td>
                    <td>
                    <button class="btn btn-danger btn-sm excluir" onclick="excluir('${id}')">
                     <i class="bi bi-trash"></i>
                     </button>
                    </td>
                    <td>
                    <button class="btn btn-warning btn-sm editar" onclick="editar('${id}', '${reg.nome}', '${reg.email}','${reg.tel}')">
                     <i class="bi bi-pencil"></i>
                     </button>
                    </td>
                </tr>
                `);
        }) // Loop para receber os dados
    });

    function limpar(){
        $("#nome").val("");
        $("#nome").focus();
        $("#email").val("");
        $("#tel").val("");
}

function editar(id, nome, email,tel){
    $("#nome").val(nome);
    $("#email").val(email)
    $("#tel").val(tel)

    idcapiturado = id;

    $("#salvar")
    .text("Atualizar")
    .removeClass("btn-primary button")
    .addClass("btn-success button3");

    $("#cancelar").show();

    $("#status").text("Editando registro...");
}

function resetar(){
    idcapiturado = null
    $("#nome").val("");
    $("#email").val("");
    $("#tel").val("");
    $("#nome").focus()
    $("#salvar")
    .text("Salvar")
    .removeClass("btn-success button3")
    .addClass("btn-primary button");
    $("#cancelar").hide()
     $("#status").text("");
}

$("#cancelar").click(function (){
    resetar();
});

function excluir(id){
    if(confirm("Tem certeza que deseja excluir esse cadastro?")){
        db.ref("clientes/"+id).remove();
    }
}