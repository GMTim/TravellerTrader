import Elements from "./elements.js"
import PassengerRoller from "./rollers/passengerRoller.js"
import TravellerAPI from "./travellerAPI.js"
import DiceRoller from "./utilities/DiceRoller.js"
import MailRoller from "./rollers/mailRoller.js"
import CargoRoller from "./rollers/cargoRoller.js"

/**
 * @typedef {import("./rollers/passengerRoller.js").PassengerManifest} PassengerManifest
 * @typedef {import("./rollers/mailRoller.js").MailCargo} MailCargo
 * @typedef {import("./travellerAPI.js").TravellerWorld} TravellerWorld
 */

/**
 * @typedef {object} TradeWizardDependencies
 * @property {TravellerAPI} api API client used for world lookups.
 * @property {Elements} eles UI element accessor layer.
 * @property {DiceRoller} roller Shared dice roller instance.
 */

/**
 * Coordinates world lookup and route calculations from the UI.
 */
export default class TradeWizard {
   /**
    * Internal service and UI dependencies.
    *
    * @type {TradeWizardDependencies}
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
   /** @type {number} */
   frieghtSkillCheck
   /** @type {number} */
   mailNavelOrScoutRank
   /** @type {number} */
   mailSOCDM
   /** @type {boolean} */
   mailIsShipedArmed
   /** @type {PassengerManifest|null} */
   passengers = null
   /** @type {MailCargo|null} */
   mail = null
   cargo = null

   /**
    * Binds submit handling for loading route data and generating derived results.
    */
   constructor() {
      this.private.eles.submitPressed(async _ => {
         const eles = this.private.eles
         eles.system.setLoading()
         await this.getWorlds()
         this.getPassengers()
         this.passengers = PassengerRoller.create(
            this.currentWorld,
            this.destinationWorld,
            this.numberOfParsecs,
            this.passengerSkillCheck).roll().passengers
         eles.passenger.high = this.passengers.high.amount.passengerRoll.total
         eles.passenger.middle = this.passengers.middle.amount.passengerRoll.total
         eles.passenger.basic = this.passengers.basic.amount.passengerRoll.total
         eles.passenger.low = this.passengers.low.amount.passengerRoll.total
         eles.passenger.highCost = this.passengers.high.cost
         eles.passenger.middleCost = this.passengers.middle.cost
         eles.passenger.basicCost = this.passengers.basic.cost
         eles.passenger.lowCost = this.passengers.low.cost
         this.mail = MailRoller.create(
            this.currentWorld,
            this.destinationWorld,
            this.numberOfParsecs,
            this.frieghtSkillCheck,
            this.mailIsShipedArmed,
            this.mailNavelOrScoutRank,
            this.mailSOCDM).roll().mail
         eles.mail.containers = this.mail.containers
         eles.mail.tonnage = this.mail.tons
         this.cargo = CargoRoller.create(
            this.currentWorld,
            this.destinationWorld,
            this.numberOfParsecs,
            this.frieghtSkillCheck
         ).roll().cargo
         eles.cargo.major = this.cargo.major.amount
         eles.cargo.majorLots = this.cargo.major.lots
         eles.cargo.minor = this.cargo.minor.amount
         eles.cargo.minorLots = this.cargo.minor.lots
         eles.cargo.incidental = this.cargo.incidental.amount
         eles.cargo.incidentalLots = this.cargo.incidental.lots
         eles.system.removeLoading()
      })
   }

   /**
    * Fetches current and destination world data from the Traveller API and caches
    * the current mail-related input values needed for later route calculations.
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
      const frieght = this.private.eles.frieght
      this.frieghtSkillCheck = frieght.skillRoll
      const mail = this.private.eles.mail
      this.mailNavelOrScoutRank = mail.navelOrScoutRank
      this.mailSOCDM = mail.socDM
      this.mailIsShipedArmed = mail.isShipArmed
      return this
   }

   /**
    * Reads the passenger skill modifier from the UI and stores it on the instance.
    *
    * @returns {TradeWizard}
    */
   getPassengers() {
      this.passengerSkillCheck = this.private.eles.passenger.skillRoll
      return this
   }

   /**
    * Creates a fully wired trade wizard instance.
    *
    * @returns {TradeWizard}
    */
   static create() {
      return new TradeWizard()
   }
}
