import URLWildcardMapper from "./utilities/URLWildcardMaper.js"
import UWP from "./data/uwp.js"
import TradeCodes from "./data/tradeCodes.js"

const SECTOR = "{SECTOR}"
const HEX = "{HEX}"

/**
 * @typedef {object} TravellerUWPField
 * @property {string} code
 * @property {string} description
 * @property {() => number} toNumber
 * @property {(otherCode: string) => number} compareTo
 * @property {(otherCode: string) => boolean} greaterThan
 * @property {(otherCode: string) => boolean} lessThan
 */

/**
 * @typedef {object} TravellerUWP
 * @property {TravellerUWPField} starport
 * @property {TravellerUWPField} size
 * @property {TravellerUWPField} atmosphere
 * @property {TravellerUWPField} hydrographics
 * @property {TravellerUWPField} population
 * @property {TravellerUWPField} government
 * @property {TravellerUWPField} lawLevel
 * @property {TravellerUWPField} techLevel
 */

/**
 * @typedef {object} TravellerRemark
 * @property {string} code
 * @property {string} short
 * @property {string} long
 */

/**
 * Traveller Map world data with expanded UWP and Remarks fields.
 *
 * @typedef {object} TravellerWorld
 * @property {string} Name
 * @property {string} Hex
 * @property {TravellerUWP} UWP
 * @property {string} PBG
 * @property {string} Zone
 * @property {string} Bases
 * @property {string} Allegiance
 * @property {string} Stellar
 * @property {string} SS
 * @property {string} Ix
 * @property {string} Ex
 * @property {string} Cx
 * @property {string} Nobility
 * @property {number} Worlds
 * @property {number} ResourceUnits
 * @property {number} Subsector
 * @property {number} Quadrant
 * @property {number} WorldX
 * @property {number} WorldY
 * @property {TravellerRemark[]} Remarks
 * @property {string} LegacyBaseCode
 * @property {string} Sector
 * @property {string} SubsectorName
 * @property {string} SectorAbbreviation
 * @property {string} AllegianceName
 */

/**
 * Traveller Map API response for a single world lookup request.
 *
 * @typedef {object} TravellerWorldResponse
 * @property {TravellerWorld[]} Worlds
 */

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
    * @param {string} sector Sector name used in the Traveller Map URL.
    * @param {string} hex Four-digit world hex used in the Traveller Map URL.
    * @returns {Promise<TravellerWorld|null>} Expanded world data, or `null` when no matching world is found.
    */
   async getWorld(sector, hex) {
      const url = this.private.url.replace(SECTOR, sector).replace(HEX, hex).url
      const response = await fetch(url)
      if (response.ok) {
         /** @type {TravellerWorldResponse} */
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
    * Creates a Traveller API client.
    *
    * @returns {TravellerAPI}
    */
   static create() { return new TravellerAPI() }
}
