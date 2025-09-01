document.addEventListener('DOMContentLoaded',function(){
 const botaoDeAcessibilidade = document.getElementById('botao-acessibilidade')
 const opcoesDeAcessibilidade = document.getElementById('opcoes-acessibilidade')

 botaoDeAcessibilidade.addEventListener('click', function (){
  botaoDeAcessibilidade.classList.toggle('rotaçao-botao');
  opcoesDeAcessibilidade.classList.toggle('apresenta-lista')

   const botaoSelecionado = botaoDeAcessibilidade.getAttribute('aria-expanded') === 'true';
   botaoDeAcessibilidade.setAttribute('aria-expanded', !botaoSelecionado)

 })


    const aumentarFonteBotao = document.getElementById('aumentar-fonte');
     const diminuiFonteBotao = document.getElementById('diminuir-fonte');


    let tamanhoAtualFonte = 1;

    aumentaFonteBotao.addEventListener('click', function(){
        tamanhoatual += 0.1;
        document.body.style.fontStyle = '${tamanhoAtualFonte}rem'
    })

    diminuiFonteBotao.addEventListener('click', function(){
        tamanhoatual -= 0.1;
        document.body.style.fontStyle = '${tamanhoAtualFonte}rem'
    })
})