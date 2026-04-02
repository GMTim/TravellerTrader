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
   private = {
      uwp: "",
      lookup: {},
      fnLookup: (info) => {
         const val = this.private.uwp[info.index]
         return { code: val, description: this.private.lookup[info.table][val] }
      }
   }

   /**
    * @param {string} uwp Traveller UWP string.
    * @param {Record<string, Record<string, string>>} lookup UWP metadata keyed by table and code.
    */
   constructor(uwp, lookup) {
      this.private.uwp = uwp
      this.private.lookup = lookup
   }

   /** @returns {{ code: string, description: string }} */
   get starport() { return this.private.fnLookup(STARPORT) }

   /** @returns {{ code: string, description: string }} */
   get size() { return this.private.fnLookup(SIZE) }

   /** @returns {{ code: string, description: string }} */
   get atmosphere() { return this.private.fnLookup(ATMOSPHERE) }

   /** @returns {{ code: string, description: string }} */
   get hydrographics() { return this.private.fnLookup(HYDROGRAPHICS) }

   /** @returns {{ code: string, description: string }} */
   get population() { return this.private.fnLookup(POPULATION) }

   /** @returns {{ code: string, description: string }} */
   get government() { return this.private.fnLookup(GOVERNMENT) }

   /** @returns {{ code: string, description: string }} */
   get lawLevel() { return this.private.fnLookup(LAW_LEVEL) }

   /** @returns {{ code: string, description: string }} */
   get techLevel() { return this.private.fnLookup(TECH_LEVEL) }

   /**
    * Fully expanded UWP components.
    *
    * @returns {{
    *    starport: { code: string, description: string },
    *    size: { code: string, description: string },
    *    atmosphere: { code: string, description: string },
    *    hydrographics: { code: string, description: string },
    *    population: { code: string, description: string },
    *    government: { code: string, description: string },
    *    lawLevel: { code: string, description: string },
    *    techLevel: { code: string, description: string }
    * }}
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
