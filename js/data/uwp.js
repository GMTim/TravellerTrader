const STARPORT = { index: 0, table: "starport" }
const SIZE = { index: 1, table: "size" }
const ATMOSPHERE = { index: 2, table: "atmosphere" }
const HYDROGRAPHICS = { index: 3, table: "hydrographics" }
const POPULATION = { index: 4, table: "population" }
const GOVERNMENT = { index: 5, table: "government" }
const LAW_LEVEL = { index: 6, table: "lawLevel" }
const TECH_LEVEL = { index: 8, table: "techLevel" }

export default class UWP {
   private = {
      uwp: "",
      lookup: {},
      fnLookup: (info) => {
         const val = this.private.uwp[info.index]
         return { code: val, description: this.private.lookup[info.table][val] }
      }
   }
   constructor(uwp, lookup) {
      this.private.uwp = uwp
      this.private.lookup = lookup
   }
   get starport() { return this.private.fnLookup(STARPORT) }
   get size() { return this.private.fnLookup(SIZE) }
   get atmosphere() { return this.private.fnLookup(ATMOSPHERE) }
   get hydrographics() { return this.private.fnLookup(HYDROGRAPHICS) }
   get population() { return this.private.fnLookup(POPULATION) }
   get government() { return this.private.fnLookup(GOVERNMENT) }
   get lawLevel() { return this.private.fnLookup(LAW_LEVEL) }
   get techLevel() { return this.private.fnLookup(TECH_LEVEL) }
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
   get toString() {
      return JSON.stringify(this.uwp, null, 4)
   }
   static async create(uwp) {
      const responce = await fetch("js/data/uwp.json")
      const json = await responce.json()
      return new UWP(uwp, json)
   }
}