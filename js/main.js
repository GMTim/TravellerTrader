import Elements from "./elements.js"
import TravellerAPI from "./travellerAPI.js"

$(async () => {
   const main = Main.create()
})

class Main {
   elements = Elements.create()
   constructor() {
      this.elements.system.submit(async _ => await this.loadSystems())
   }
   async loadSystems() {
      const current = this.elements.system.current
      let currentSystem = await TravellerAPI.create().getWorld(current.sector, current.hex)
      this.elements.temp = JSON.stringify(currentSystem)
   }
   static create() {
      return new Main()
   }
}