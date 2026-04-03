import Elements from "./elements.js"
import TravellerAPI from "./travellerAPI.js"
import DiceRoller from "./utilities/DiceRoller.js"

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
   /** @type {*} */
   currentWorld
   /** @type {*} */
   destinationWorld
   /** @type {number} */
   numberOfParsecs
   /** @type {number} */
   numberOfJumps
   /** @type {number} */
   passengerSkillCheck

   /**
    * Binds submit handling for loading world data and generating passenger rolls.
    */
   constructor() {
      this.private.eles.submitPressed(async _ => {
         await this.getWorlds()
         this.getPassengers()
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
    * Reads the passenger skill modifier, performs a dice roll, and renders it.
    */
   getPassengers() {
      this.passengerSkillCheck = this.private.eles.passenger.skillRoll
      this.private.eles.temp = this.passengerSkillCheck
      this.private.eles.temp = JSON.stringify(this.private.roller.roll(this.passengerSkillCheck), null, 3)
   }

   /**
    * @returns {TradeWizard}
    */
   static create() {
      return new TradeWizard()
   }
}

/**
 * Stores passenger roll context for a route between two worlds.
 */
class PassengerRoller {
   /** @type {*} */
   currentWorld
   /** @type {*} */
   destinationWorld
   /** @type {number} */
   numberOfParsecs
   /** @type {number} */
   skillCheck

   /**
    * @param {*} currentWorld
    * @param {*} destinationWorld
    * @param {number} numberOfParsecs
    * @param {number} skillCheck
    */
   constructor(currentWorld, destinationWorld, numberOfParsecs, skillCheck) {
      this.currentWorld = currentWorld
      this.destinationWorld = destinationWorld
      this.numberOfParsecs = numberOfParsecs
      this.skillCheck = skillCheck
   }

   /**
    * @param {*} currentWorld
    * @param {*} destinationWorld
    * @param {number} numberOfParsecs
    * @param {number} skillCheck
    * @returns {PassengerRoller}
    */
   static create(currentWorld, destinationWorld, numberOfParsecs, skillCheck) {
      return new PassengerRoller(currentWorld, destinationWorld, numberOfParsecs, skillCheck)
   }
}
