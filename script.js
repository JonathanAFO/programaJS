document.addEventListener("DOMContentLoaded", function () {
    // recebe o botão de entrar do html para acionarmos a ação de entrar
    const login1 = document.getElementById("entrar")


    //e a div que vai receber o novo formulario
    const resultado1 = document.getElementById("resultado1")
    //e o botao que vai chamar o novo cadastro
    const botaoCadastrar = document.getElementById("cadastrar")

    let loginCadastrar = ''
    let senha = ''

    login1.addEventListener("submit", function (event) {
        event.preventDefault()

        const loginUsuario = document.getElementById("login").value
        const senhaUsuario = document.getElementById("senha").value

        if (loginUsuario == loginCadastrar && senhaUsuario == senha) {
            alert("Login Efetuado com sucesso")
        } else {
            alert("Login ou senha incorretos")
        }
    })



    // mostrarForm aqui estou criando o formulario e atribuindo id e name para os campos quando chamada ira criar o formulario novo e esconder o de login
    function mostrarForm() {
        // tira a visibilidade do primeiro formulario para mostrar o novo
        login1.style.display = 'none'

        //cria o formulario de cadastro
        resultado1.innerHTML = (`
        <form action="" id="cadastro1" name="cadastro1" class="formu">
            <div class="fundo">
            <h1>Brasil</h1>

            <div class="login">
                <label for="login">Login</label>
                <input type="text" id="loginCadastro" name="loginCadastro" placeholder="Digite seu login" required>
            </div>

            <br><br>
            <div class="senha">
                <label for="senha">Senha</label>
                <input type="password" id="senhaCadastro" name="senha" placeholder="Digite sua senha" required>
            </div>

            <br><br>
            <div class="senha">
                <label for="senha2">Senha</label>
                <input type="password" id="senhaCadastro2" name="senha2" placeholder="Repita sua senha">
            <div class="senha">

            <br><br>
            <button type="submit" class="entrar">Cadastrar-se</button>
            <button type="button" id="voltarLogin" class="cadastrar">Voltar ao Login</button>
            </div>
        </form>
            `)

        //pega o formulario novo
        const cadastroFormulario = document.getElementById("cadastro1")
        //pega o botao de voltar login e o adiciona a uma variavel voltarLoginBtn
        const voltarLoginBtn = document.getElementById("voltarLogin")
        //com o "click" verifica que o botao voltarLoginBtn foi clicado então executa a função mostrarFormularioLogin criada abaixo
        voltarLoginBtn.addEventListener("click", mostrarFormularioLogin)

        //função de mostrar o formulario de login novamente limpando o formulario de cadastro e exibindo o de login novamente 
        function mostrarFormularioLogin() {
            resultado1.innerHTML = ''
            login1.style.display = 'block'
        }


        // verificação do formulario de cadastro para caso as senhas não estejam iguais ele avisara que as senhas não são iguais se tudo estiver correto ele avisa que o cadastro foi efetuado
        cadastroFormulario.addEventListener("submit", function (event) {
            event.preventDefault()
            //atribui o valor da primeira senha inserida com o valor da segunda senha 
            const senhaNova = document.getElementById("senhaCadastro").value
            const confirmarSenha = document.getElementById("senhaCadastro2").value
            const loginNovo = document.getElementById("loginCadastro").value

            //verifica se as senhas estão iguais caso estejam avisa que o cadastro foi realizado caso não alerta que as senhas não estão iguais
            if (senhaNova != confirmarSenha) {
                alert("As senhas não estão iguais!")
            } else {
                loginCadastrar = loginNovo
                senha = senhaNova
                alert("Cadastro realizado com sucesso!")
                mostrarFormularioLogin()
            }
        })
    }

    

    //vai para a pagina de castro utilizando a função mostrarForm criada la em cima
    botaoCadastrar.addEventListener("click", mostrarForm)
})


