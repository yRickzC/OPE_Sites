export const demo = true
export const pieces = [
 {id:3,name:'Vestido floral vintage',article:'O',price:58,size:'M',width:46,length:103,category:'Vestidos',alt:'Vestido de fundo escuro com flores rosas e folhas verdes entre cabides',copy:'A estampa de flores já faz o look. Pra usar com um casaquinho, confira a largura no busto.'},
 {id:1,name:'Camisa branca de botões',article:'A',price:42,size:'M',width:52,length:66,category:'Blusas',alt:'Gola e botões claros de uma camisa branca no cabide',copy:'Use fechada ou aberta por cima da regata. São 66 cm do ombro até a barra.'},
 {id:2,name:'Jeans azul claro',article:'O',price:65,size:'40',width:39,length:99,category:'Calças',alt:'Jeans claro dobrado entre margaridas, com bolso traseiro à vista',copy:'A lavagem clara combina com uma camiseta colorida. Compare o cós com o de uma calça sua, sem esticar.'},
 {id:4,name:'Bolsa marrom de mão',article:'A',price:49,size:'',width:27,length:18,depth:9,category:'Bolsas',alt:'Bolsa marrom avermelhada de alça curta e fecho prateado',copy:'A alça curta é pra levar na mão. Confira a profundidade antes de separar a carteira e o nécessaire.'},
 {id:5,name:'Blazer bege de botões',article:'O',price:75,size:'G',width:55,length:69,category:'Blazers',alt:'Blazer bege pendurado ao lado de uma janela',copy:'Vai por cima de uma camiseta ou de um vestido. Compare a largura com um casaco que deixe os braços livres.'},
 {id:6,name:'Vestido de alças',article:'O',price:55,size:'P',width:43,length:92,category:'Vestidos',sold:true,alt:'Foto em preto e branco de vestido de alças finas diante da cortina',copy:'Esse já encontrou um novo guarda-roupa. Dá uma olhada nos outros achados.'}
].map(p=>({...p,code:'LRB-0'+p.id,condition:'Bom estado'}))
