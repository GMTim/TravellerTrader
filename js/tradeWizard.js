import Elements from "./elements.js"
import TravellerAPI from "./travellerAPI.js"

export default class TradeWizard {
   private = {
      api: TravellerAPI.create(),
      eles: Elements.create()
   }
   currentWorld
   destinationWorld
   constructor() { }
   async getWorlds() {
      const api = this.private.api
      const current = this.private.eles.system.current
      this.currentWorld = await api.getWorld(current.sector, current.hex)
      const destination = this.private.eles.system.current
      this.destinationWorld = await api.getWorld(destination.sector, destination.hex)
      return this
   }
   static create() {
      return new TradeWizard()
   }
}