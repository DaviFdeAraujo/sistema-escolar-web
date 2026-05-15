async function carregarAlunos() {

    const resposta = await fetch("http://localhost:8080/alunos");

    const alunos = await resposta.json();

    let tabela = "";

    alunos.forEach(aluno => {
        tabela += `
            <tr>
                <td>${aluno.id}</td>
                <td>${aluno.nome}</td>
                <td>${aluno.nota1}</td>
                <td>${aluno.nota2}</td>
            </tr>
        `;
    });

    document.getElementById("tabelaAlunos").innerHTML = tabela;
}