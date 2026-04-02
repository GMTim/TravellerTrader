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
      const destination = this.elements.system.destination
      const traveller = TravellerAPI.create()
      let currentSystem = await traveller.getWorld(current.sector, current.hex)
      let destinationSystem = await traveller.getWorld(destination.sector, destination.hex)
      this.elements.temp = JSON.stringify(currentSystem) + "\r" + JSON.stringify(destinationSystem)
   }
   static create() {
      return new Main()
   }
}