export const demo = true

type ProductPhoto = {
 image: string
 label: string
 alt: string
 fit?: 'contain'
}

type ColorOption = {
 label: string
 swatch: string
 suffix?: string
 image?: string
 alt?: string
 stock?: number
 photos?: ProductPhoto[]
}

type Piece = {
 id: number
 name: string
 article: string
 price: number
 size: string
 width: number
 length: number
 depth?: number
 category: string
 alt: string
 copy: string
 sold?: boolean
 colors?: ColorOption[]
}

const catalog: Piece[] = [
 {id:3,name:'Vestido floral vintage',article:'O',price:58,size:'M',width:46,length:103,category:'Vestidos',alt:'Vestido de fundo escuro com flores rosas e folhas verdes entre cabides',copy:'Flores em tons de rosa sobre fundo escuro.'},
 {id:1,name:'Camisa de botões',article:'A',price:42,size:'M',width:52,length:66,category:'Blusas',alt:'Gola e botões claros de uma camisa branca no cabide',copy:'Camisa de manga longa com gola, bolso no peito e botões na frente.',
  colors:[
   {label:'Branca',swatch:'#fff',stock:1,photos:[
    {image:'1-costas.webp',label:'Costas',alt:'Costas da camisa branca no cabide',fit:'contain'},
    {image:'1-punho.webp',label:'Detalhe',alt:'Detalhe do botão e da costura do punho branco'},
   ]},
   {label:'Azul',swatch:'#517ca8',suffix:'AZ',image:'1-azul.webp',alt:'Camisa azul de botões no cabide',stock:1,photos:[
    {image:'1-azul-costas.webp',label:'Costas',alt:'Costas da camisa azul no cabide',fit:'contain'},
    {image:'1-azul-punho.webp',label:'Detalhe',alt:'Detalhe do botão e da costura do punho azul'},
   ]},
  ]},
 {id:2,name:'Jeans azul claro',article:'O',price:65,size:'40',width:39,length:99,category:'Calças',alt:'Jeans claro dobrado entre margaridas, com bolso traseiro à vista',copy:'Lavagem clara e bolso traseiro.'},
 {id:4,name:'Bolsa marrom de mão',article:'A',price:49,size:'',width:27,length:18,depth:9,category:'Bolsas',alt:'Bolsa marrom avermelhada de alça curta e fecho prateado',copy:'Alça curta e fecho prateado.'},
 {id:5,name:'Blazer bege de botões',article:'O',price:75,size:'G',width:55,length:69,category:'Blazers',alt:'Blazer bege pendurado ao lado de uma janela',copy:'Gola com lapela e mangas longas.'},
 {id:6,name:'Vestido de alças',article:'O',price:55,size:'P',width:43,length:92,category:'Vestidos',sold:true,alt:'Foto em preto e branco de vestido de alças finas diante da cortina',copy:'Vestido de alças finas com decote reto.'}
]

export const pieces = catalog.map(piece => ({
 ...piece,
 code: 'LRB-0' + piece.id,
 condition: 'Bom estado',
}))

export function productOptions(piece: (typeof pieces)[number]) {
 const colors = piece.colors ?? [undefined]
 return colors.map(color => {
  const suffix = color?.suffix
  const image = color?.image ?? `${piece.id}.webp`
  const alt = color?.alt ?? piece.alt
  const photos: ProductPhoto[] = [{image,label:'Frente',alt}, ...(color?.photos ?? [])]
  return {
   piece,
   color,
   key: suffix ? `${piece.id}-${suffix}` : String(piece.id),
   code: suffix ? `${piece.code}-${suffix}` : piece.code,
   label: color ? `${piece.name} · ${color.label}` : piece.name,
   image,
   photos,
  }
 })
}
