export default class TradeCodes {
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
   constructor(codes, lookup) {
      this.private.codes = codes
      this.private.lookup = lookup
   }
   get codes() { return this.private.fnLookup() }
   get toString() {
      return JSON.stringify(this.codes, null, 4)
   }
   static async create(codes) {
      const responce = await fetch("js/data/tradeCodes.json")
      const json = await responce.json()
      return new TradeCodes(codes, json)
   }
}