const ref = db.ref("Vendedores");

let idencontrado = null;

$("#cancelar").hide()
$("#status").hide()
$(document).ready( function (){
});

$("#salvar").click( function (){

    let nome = $("#nome").val().toUpperCase();
    let salario = $("#salario").val();
    let cargo = $("#cargo").val()

    if (nome==="" || salario==="" || !cargo){
        alert("Preencha todos os campos");
        return;
    }
    

    if(idencontrado){
        ref.child(idencontrado).update({nome,salario,cargo})
        idencontrado = null;
        $("#salvar")
        .text("Salvar")
        .removeClass("btn-success button3")
        .addClass("btn-primary button");

        $("#cancelar").hide()
        $("#status").val("").hide();
    }
    else{
        ref.push({nome, salario, cargo})
    }

    limpar();
})

    ref.on("value", dados_tabela => {
        $("#lista").empty();

        $("#lista").append(`
            <tr class="linha">
                <th>NOME</th>
                <th>SALÁRIO</th>
                <th>CARGO</th>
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
                    <td>R$${reg.salario}</td>
                    <td>${reg.cargo}</td>
                    <td>${id}</td>
                    <td>
                    <button class="btn btn-danger btn-sm excluir" onclick="excluir('${id}')">
                     <i class="bi bi-trash"></i>
                     </button>
                    </td>
                    <td>
                    <button class="btn btn-warning btn-sm editar" onclick="editar('${reg.nome}','${reg.salario}','${reg.cargo}','${id}')">
                     <i class="bi bi-pencil"></i>
                     </button>
                    </td>
                </tr>
                `);
        }) // Loop para receber os dados
    });

    function limpar(){
        $("#nome").val("");
        $("#salario").val("");
        $("#nome").focus();
        $("#cargo").val("");
    }

    function editar(nome, salario, cargo, id){
        $("#nome").val(nome);
        $("#salario").val(salario);
        $("#cargo").val(cargo);
        $("#nome").focus();
        idencontrado = id;

        $("#salvar")
        .text("Atualizar")
        .removeClass("btn-primary button")
        .addClass("btn-success button3")

        $("#cancelar").show()
        $("#status").show()
    }

    function cancelar(){
        $("#nome").val("");
        $("#salario").val("");
        $("#cargo").val("");
        $("#nome").focus();

        $("#salvar")
        .text("Salvar")
        .removeClass("btn-success button3")
        .addClass("btn-primary button")

        $("#cancelar").hide()
        $("#status").hide()
    }

    function excluir(id){
        if(confirm("Você deseja apagar esse cadastro de fornecedor?"))
        db.ref("Vendedores/"+id).remove();
    }