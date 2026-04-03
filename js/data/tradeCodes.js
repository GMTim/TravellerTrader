/** @typedef {import("../travellerAPI.js").TravellerRemark} TravellerRemark */

/**
 * @typedef {Record<string, Omit<TravellerRemark, "code">>} TradeCodeLookupTable
 */

/**
 * Resolves compact trade code strings against trade code metadata loaded from
 * `tradeCodes.json`.
 */
export default class TradeCodes {
   /**
    * Raw space-delimited trade codes, loaded metadata, and a resolver helper.
    *
    * @type {{
    *    codes: string,
    *    lookup: TradeCodeLookupTable,
    *    fnLookup: () => TravellerRemark[]
    * }}
    */
   private = {
      codes: "",
      lookup: {},
      fnLookup: () => {
         const allCodes = this.private.codes.split(" ")
         return allCodes.map(code => {
            const found = this.private.lookup[code]
            if (!found) { return null }
            return { code: code, ...this.private.lookup[code] }
         }).filter(r => r)
      }
   }

   /**
    * @param {string} codes Space-delimited trade codes.
    * @param {TradeCodeLookupTable} lookup Trade code metadata keyed by code.
    */
   constructor(codes, lookup) {
      this.private.codes = codes
      this.private.lookup = lookup
   }

   /**
    * Expanded trade code records for the current code string.
    *
    * @returns {TravellerRemark[]}
    */
   get codes() { return this.private.fnLookup() }

   /**
    * Pretty-printed JSON representation of the resolved trade codes.
    *
    * @returns {string}
    */
   get toString() {
      return JSON.stringify(this.codes, null, 4)
   }

   /**
    * Loads trade code metadata and returns a resolver for the provided codes.
    *
    * @param {string} codes Space-delimited trade codes.
    * @returns {Promise<TradeCodes>}
    */
   static async create(codes) {
      const responce = await fetch("js/data/tradeCodes.json")
      const json = await responce.json()
      return new TradeCodes(codes, json)
   }
}
