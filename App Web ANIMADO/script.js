//console.log("hello world lol");//
let list = document.querySelectorAll(".item"); //let o valor até pode mudar, mas é limitada ao escopo/função a que foi submetida, no caso, nessa lista - document SEMPRE estara se referindo ao HTML.//
// queryselectorall = dentro deste escopo () procure todos os itens com esta classe, ex:('.item')//
let prev = document.getElementById("prev");
let next = document.getElementById("next"); //console.log(list)//                                              //pra ver funcionar, de o console.log e chame a lista, se aparecer no console, ta tudo certo//

let count = list.length; //basicamente esse codigo vai contar quantos itens tem na variavel list (no caso desta pagina são 3) e vai agir de acordo com isso, assim, se adicionar mais itens a lista, n precisa mudar nada aqui//
let active = 0; //cmc em 0//

next.onclick = () => {
  //arrow function//
  let activeOld = document.querySelector(".active"); //procura no html alguem com uma classe active e guarda na variavel activeOld//
  activeOld.classList.remove("active"); //acha qm tem a active e remove dele//

  active = active >= count - 1 ? 0 : active + 1; //if else mais compacto//  //sempre q chegar no final, o preview volta um numero (-1), se avançar depois do final, volta pro indice 0//
  list[active].classList.add("active"); //vai na lista, pega o numero 1 (0,1,2) e passa classe active pra ele//
}; //qnd eu clicar no botão next, faça alguma coisa//

prev.onclick = () => {
  let activeOld = document.querySelector(".active");
  activeOld.classList.remove("active");

  active = active <= 0 ? count - 1 : active - 1;
  list[active].classList.add("active");
};
