// Shared location illustrations, with story-specific art when available.
const locations={
 school:'school',stadium:'venue-stadium',museum:'venue-science',
 market:'venue-market',park:'town',home:'venue-house'
}
const lifeScenes={
 school:'school',town:'town',work:'work','chapter-first':'life-first',
 'chapter-established':'life-established','chapter-midlife':'life-midlife',
 'chapter-retired':'life-retired'
}
const moments={
 d1:'town',d3:'school',d5:'venue-stadium',d7:'walk-lantern',d8:'school',
 d11:'venue-market',d12:'school',d14:'town',d16:'town',d19:'venue-market',
 d20:'school',d23:'venue-science',d24:'work',d26:'town',d28:'venue-science',
 d31:'school',d32:'venue-house',d34:'walk-tea',d36:'work',d39:'walk-lantern',
 d40:'venue-house',d42:'town',d44:'school',d47:'town',d48:'venue-market',
 d50:'walk-chestnut',d51:'venue-house',
 f00:'story-bike',f01:'town',f02:'venue-stadium',
 f10:'town',f11:'life-first',f12:'life-established',
 f20:'town',f21:'venue-house',f22:'walk-lantern'
}
const asset=name=>'./assets/'+name+'.webp'
export const storyArtFallback=asset('town')
export function storyArt(key,place,lifeScene){
 const name=moments[key]??locations[place]??lifeScenes[lifeScene]??'town'
 return {src:asset(name),alt:key==='f00'?'河边仓库旁，一辆掉漆的薄荷绿自行车，台阶上放着修车工具。':''}
}
