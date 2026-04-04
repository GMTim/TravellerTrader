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
         this.private.eles.system.setLoading()
         await this.getWorlds()
         this.getPassengers()
         this.passengers = PassengerRoller.create(this.currentWorld, this.destinationWorld, this.numberOfParsecs, this.passengerSkillCheck).roll().passengers
         this.private.eles.passenger.high = this.passengers.high.passengerRoll.total
         this.private.eles.passenger.middle = this.passengers.middle.passengerRoll.total
         this.private.eles.passenger.basic = this.passengers.basic.passengerRoll.total
         this.private.eles.passenger.low = this.passengers.low.passengerRoll.total
         this.private.eles.system.removeLoading()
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
