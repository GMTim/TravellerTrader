import URLWildcardMapper from "./utilities/URLWildcardMaper.js"
import UWP from "./data/uwp.js"
import TradeCodes from "./data/tradeCodes.js"

const SECTOR = "{SECTOR}"
const HEX = "{HEX}"

/**
 * Fetches world data from Traveller Map and normalizes select fields.
 */
export default class TravellerAPI {
   /**
    * Internal URL template mapper.
    *
    * @type {{
    *    url: URLWildcardMapper
    * }}
    */
   private = {
      url: URLWildcardMapper.create(`https://travellermap.com/data/${SECTOR}/${HEX}`)
   }

   /**
    * Creates a Traveller API client.
    */
   constructor() { }

   /**
    * Loads a world by sector and hex and expands its UWP and trade code fields.
    *
    * @param {string} sector
    * @param {string} hex
    * @returns {Promise<Object|null>}
    */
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

   /**
    * @returns {TravellerAPI}
    */
   static create() { return new TravellerAPI() }
}
