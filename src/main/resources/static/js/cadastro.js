function cadastrarAluno() {

    const nome = document.getElementById("nome").value;
    const nota1 = document.getElementById("nota1").value;
    const nota2 = document.getElementById("nota2").value;

    const aluno = {
        nome: nome,
        nota1: nota1,
        nota2: nota2
    };

    fetch("http://localhost:8080/alunos", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(aluno)
    })
    .then(response => response.json())
    .then(data => {
        alert("Aluno cadastrado com sucesso!");
    })
    .catch(error => {
        console.error("Erro:", error);
    });
}