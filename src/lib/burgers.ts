export type BurgerId = 'classic' | 'black' | 'gold'

export const BURGERS: {
  id: BurgerId
  name: string
  tagline: string
  desc: string
  price: string
  kcal: string
  weight: string
  img: string
}[] = [
  {
    id: 'classic',
    name: 'The Original',
    tagline: 'Тот самый. Первый. Навсегда',
    desc: 'Мраморная говядина рубится вручную, чеддер тянется, бриошь хрустит. Ничего лишнего — просто идеальная классика, которую не стыдно любить.',
    price: '590 ₽',
    kcal: '640 ккал',
    weight: '320 г',
    img: '/burgers/classic.png'
  },
  {
    id: 'black',
    name: 'Black Ember',
    tagline: 'Для тех, кто ест мясо, а не компромиссы',
    desc: 'Угольная булка, котлета с дубового гриля, дым до последнего укуса. Чёрный снаружи — огонь внутри. Осторожно: вызывает зависимость.',
    price: '690 ₽',
    kcal: '710 ккал',
    weight: '340 г',
    img: '/burgers/black.png'
  },
  {
    id: 'gold',
    name: '24K Truffle',
    tagline: 'Бургер, который подают с шампанским',
    desc: 'Вагю, трюфель, карамелизированный лук и булка в 24-каратном золоте. Да, это дорого. Нет, вы не пожалеете.',
    price: '1 490 ₽',
    kcal: '780 ккал',
    weight: '360 г',
    img: '/burgers/gold.png'
  }
]
