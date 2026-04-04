import Elements from "./elements.js"
import PassengerRoller from "./rollers/passengerRoller.js"
import TravellerAPI from "./travellerAPI.js"
import DiceRoller from "./utilities/DiceRoller.js"

/**
 * @typedef {import("./rollers/passengerRoller.js").PassengerManifest} PassengerManifest
 * @typedef {import("./travellerAPI.js").TravellerWorld} TravellerWorld
 */

/**
 * Coordinates world lookup and passenger roll calculation from the UI.
 */
export default class TradeWizard {
   /**
    * Internal service and UI dependencies.
    *
    * @type {{
    *    api: TravellerAPI,
    *    eles: Elements,
    *    roller: DiceRoller
    * }}
    */
   private = {
      api: TravellerAPI.create(),
      eles: Elements.create(),
      roller: DiceRoller.create()
   }
   /** @type {TravellerWorld|null} */
   currentWorld
   /** @type {TravellerWorld|null} */
   destinationWorld
   /** @type {number} */
   numberOfParsecs
   /** @type {number} */
   passengerSkillCheck
   /** @type {PassengerManifest|null} */
   passengers = null

   /**
    * Binds submit handling for loading world data and generating passenger rolls.
    */
   constructor() {
      this.private.eles.submitPressed(async _ => {
         const eles = this.private.eles
         eles.system.setLoading()
         await this.getWorlds()
         this.getPassengers()
         this.passengers = PassengerRoller.create(this.currentWorld, this.destinationWorld, this.numberOfParsecs, this.passengerSkillCheck).roll().passengers
         eles.passenger.high = this.passengers.high.amount.passengerRoll.total
         eles.passenger.middle = this.passengers.middle.amount.passengerRoll.total
         eles.passenger.basic = this.passengers.basic.amount.passengerRoll.total
         eles.passenger.low = this.passengers.low.amount.passengerRoll.total
         eles.passenger.highCost = this.passengers.high.cost
         eles.passenger.middleCost = this.passengers.middle.cost
         eles.passenger.basicCost = this.passengers.basic.cost
         eles.passenger.lowCost = this.passengers.low.cost
         eles.system.removeLoading()
      })
   }

   /**
    * Fetches current and destination world data from the Traveller API.
    *
    * @returns {Promise<TradeWizard>}
    */
   async getWorlds() {
      const api = this.private.api
      const current = this.private.eles.system.current
      this.currentWorld = await api.getWorld(current.sector, current.hex)
      const destination = this.private.eles.system.destination
      this.destinationWorld = await api.getWorld(destination.sector, destination.hex)
      this.numberOfParsecs = this.private.eles.system.numberOfParsecs
      return this
   }

   /**
    * Reads the passenger skill modifier from the UI.
    *
    * @returns {TradeWizard}
    */
   getPassengers() {
      this.passengerSkillCheck = this.private.eles.passenger.skillRoll
      return this
   }

   /**
    * @returns {TradeWizard}
    */
   static create() {
      return new TradeWizard()
   }
}
