import Elements from "./elements.js"
import TravellerAPI from "./travellerAPI.js"

export default class TradeWizard {
   private = {
      api: TravellerAPI.create(),
      eles: Elements.create()
   }
   currentWorld
   destinationWorld
   passengerSkillCheck
   constructor() {
      this.private.eles.system.submit(async _ => await this.getWorlds())
      this.private.eles.passenger.skillSubmit(_ => this.getPassengers())
   }
   async getWorlds() {
      const api = this.private.api
      const current = this.private.eles.system.current
      this.currentWorld = await api.getWorld(current.sector, current.hex)
      const destination = this.private.eles.system.current
      this.destinationWorld = await api.getWorld(destination.sector, destination.hex)
      return this
   }
   getPassengers() {
      this.passengerSkillCheck = this.private.eles.passenger.skillRoll
      this.private.eles.temp = this.passengerSkillCheck
   }
   static create() {
      return new TradeWizard()
   }
}