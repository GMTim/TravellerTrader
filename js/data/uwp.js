/**
 * @typedef {import("../travellerAPI.js").TravellerUWPField} TravellerUWPField
 * @typedef {import("../travellerAPI.js").TravellerUWP} TravellerUWP
 */

/**
 * @typedef {object} UWPFieldInfo
 * @property {number} index Character position in the UWP string.
 * @property {string} table Lookup table name inside `uwp.json`.
 */

/**
 * @typedef {Record<string, Record<string, string>>} UWPLookupTable
 */

const STARPORT = { index: 0, table: "starport" }
const SIZE = { index: 1, table: "size" }
const ATMOSPHERE = { index: 2, table: "atmosphere" }
const HYDROGRAPHICS = { index: 3, table: "hydrographics" }
const POPULATION = { index: 4, table: "population" }
const GOVERNMENT = { index: 5, table: "government" }
const LAW_LEVEL = { index: 6, table: "lawLevel" }
const TECH_LEVEL = { index: 8, table: "techLevel" }

/**
 * Parses a UWP string and resolves each character against UWP lookup metadata.
 */
export default class UWP {
   /**
    * Raw UWP string, loaded metadata, and a helper for resolving one component.
    *
    * @type {{
    *    uwp: string,
    *    lookup: UWPLookupTable,
    *    ehex: string,
    *    starportRank: Record<string, number>,
    *    fnValidateCode: (code: string) => string,
    *    fnCodeToNumber: (code: string, info: UWPFieldInfo) => number,
    *    fnCompareCodes: (left: string, right: string, info: UWPFieldInfo) => number,
    *    fnLookup: (info: UWPFieldInfo) => TravellerUWPField
    * }}
    */
   private = {
      uwp: "",
      lookup: {},
      ehex: "0123456789ABCDEFGHJKLMNPQRSTUVWXYZ",
      starportRank: { X: 0, E: 1, D: 2, C: 3, B: 4, A: 5 },
      fnValidateCode: (code) => {
         if (typeof code !== "string" || code.length !== 1) {
            throw new TypeError(`Expected a single UWP code character, received ${code}`)
         }
         return code.toUpperCase()
      },
      fnCodeToNumber: (code, info) => {
         const val = this.private.fnValidateCode(code)
         const rank = info.table === STARPORT.table
            ? this.private.starportRank[val]
            : this.private.ehex.indexOf(val)

         if (rank === undefined || rank < 0) {
            throw new RangeError(`Invalid ${info.table} UWP code character: ${code}`)
         }

         return rank
      },
      fnCompareCodes: (left, right, info) => {
         return this.private.fnCodeToNumber(left, info) - this.private.fnCodeToNumber(right, info)
      },
      fnLookup: (info) => {
         const val = this.private.uwp[info.index]
         return {
            code: val,
            description: this.private.lookup[info.table][val],
            toNumber: () => this.private.fnCodeToNumber(val, info),
            compareTo: (otherCode) => this.private.fnCompareCodes(val, otherCode, info),
            greaterThan: (otherCode) => this.private.fnCompareCodes(val, otherCode, info) > 0,
            lessThan: (otherCode) => this.private.fnCompareCodes(val, otherCode, info) < 0,
         }
      }
   }

   /**
    * @param {string} uwp Traveller UWP string.
    * @param {UWPLookupTable} lookup UWP metadata keyed by table and code.
    */
   constructor(uwp, lookup) {
      this.private.uwp = uwp
      this.private.lookup = lookup
   }

   /** @returns {TravellerUWPField} */
   get starport() { return this.private.fnLookup(STARPORT) }

   /** @returns {TravellerUWPField} */
   get size() { return this.private.fnLookup(SIZE) }

   /** @returns {TravellerUWPField} */
   get atmosphere() { return this.private.fnLookup(ATMOSPHERE) }

   /** @returns {TravellerUWPField} */
   get hydrographics() { return this.private.fnLookup(HYDROGRAPHICS) }

   /** @returns {TravellerUWPField} */
   get population() { return this.private.fnLookup(POPULATION) }

   /** @returns {TravellerUWPField} */
   get government() { return this.private.fnLookup(GOVERNMENT) }

   /** @returns {TravellerUWPField} */
   get lawLevel() { return this.private.fnLookup(LAW_LEVEL) }

   /** @returns {TravellerUWPField} */
   get techLevel() { return this.private.fnLookup(TECH_LEVEL) }

   /**
    * Fully expanded UWP components.
    *
    * @returns {TravellerUWP}
    */
   get uwp() {
      return {
         starport: this.starport,
         size: this.size,
         atmosphere: this.atmosphere,
         hydrographics: this.hydrographics,
         population: this.population,
         government: this.government,
         lawLevel: this.lawLevel,
         techLevel: this.techLevel,
      }
   }

   /**
    * Pretty-printed JSON representation of the expanded UWP.
    *
    * @returns {string}
    */
   get toString() {
      return JSON.stringify(this.uwp, null, 4)
   }

   /**
    * Loads UWP lookup metadata and returns a parser for the provided UWP string.
    *
    * @param {string} uwp Traveller UWP string.
    * @returns {Promise<UWP>}
    */
   static async create(uwp) {
      const responce = await fetch("js/data/uwp.json")
      const json = await responce.json()
      return new UWP(uwp, json)
   }
}
