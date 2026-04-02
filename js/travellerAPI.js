import URLWildcardMapper from "./utilities/URLWildcardMaper.js"
import UWP from "./data/uwp.js"
import TradeCodes from "./data/tradeCodes.js"

const SECTOR = "{SECTOR}"
const HEX = "{HEX}"

export default class TravellerAPI {
   private = {
      url: URLWildcardMapper.create(`https://travellermap.com/data/${SECTOR}/${HEX}`)
   }
   constructor() { }
   async getWorld(sector, hex) {
      const url = this.private.url.replace(SECTOR, sector).replace(HEX, hex).url
      const response = await fetch(url)
      if (response.ok) {
         const json = await response.json()
         if (json.Worlds && Array.isArray(json.Worlds) && json.Worlds.length > 0) {
            let world = json.Worlds[0]
            world.UWP = (await UWP.create(world.UWP)).uwp
            world.Remarks = (await TradeCodes.create(world.Remarks)).codes
            return json.Worlds[0]
         }
      }
      return null
   }
   static create() { return new TravellerAPI() }
}