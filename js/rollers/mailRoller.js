import FreightTrafficDM from "./freightTrafficDM.js"
import DiceRoller from "../utilities/DiceRoller.js"

/**
 * @typedef {import("../travellerAPI.js").TravellerWorld} TravellerWorld
 */

/**
 * @typedef {object} MailCargo
 * @property {number} containers Number of mail containers accepted for carriage.
 * @property {number} tons Total mail tonnage.
 */

/**
 * @typedef {object} MailRollerDependencies
 * @property {DiceRoller} diceRoller Dice roller used to resolve mail checks.
 */

/**
 * Rolls mail availability for a route between two worlds.
 */
export default class MailRoller {
   /**
    * Dice roller used to resolve mail availability and container count.
    *
    * @type {MailRollerDependencies}
    */
   private = {
      diceRoller: DiceRoller.create()
   }
   /** @type {FreightTrafficDM} */
   freightTrafficDM
   /** @type {boolean} */
   isShipArmed
   /** @type {number} */
   rank
   /** @type {number} */
   socDM
   /** @type {MailCargo} */
   mail = { containers: 0, tons: 0 }

   /**
    * Creates a mail roller.
    *
    * @param {TravellerWorld|null} currentWorld Current world data.
    * @param {TravellerWorld|null} destinationWorld Destination world data.
    * @param {number} numberOfParsecs Route distance in parsecs.
    * @param {number} skillCheck Broker or freight handling skill check.
    * @param {boolean} isShipArmed Whether the ship is armed.
    * @param {number} rank Naval or noble rank DM contribution.
    * @param {number} socDM SOC-based DM contribution.
    */
   constructor(currentWorld, destinationWorld, numberOfParsecs, skillCheck, isShipArmed, rank, socDM) {
      this.freightTrafficDM = FreightTrafficDM.create(currentWorld, destinationWorld, numberOfParsecs, skillCheck)
      this.isShipArmed = isShipArmed
      this.rank = rank
      this.socDM = socDM
   }

   /** @returns {number} */
   get freightDM() {
      const fdm = this.freightTrafficDM.totalDM
      if (fdm <= -10) { return -2 }
      if (fdm >= -9 && fdm <= -5) { return -1 }
      if (fdm >= 5 && fdm <= 9) { return 1 }
      if (fdm >= 10) { return 2 }
      return 0
   }

   /** @returns {number} */
   get shipArmedDM() { return this.isShipArmed ? 2 : 0 }

   /** @returns {number} */
   get worldDM() { return this.freightTrafficDM.currentWorld.UWP.techLevel.lessThan("6") ? -4 : 0 }

   /** @returns {number} */
   get totalDM() { return this.freightDM + this.shipArmedDM + this.worldDM }

   /**
    * Rolls mail availability and stores the accepted container and tonnage result
    * on the `mail` property.
    *
    * @returns {MailRoller}
    */
   roll() {
      const check = this.private.diceRoller.roll(this.totalDM).total
      if (check < 12) {
         this.mail.containers = 0
         this.mail.tons = 0
         return this
      }
      const containers = this.private.diceRoller.roll(undefined, 1).total
      this.mail.containers = containers
      this.mail.tons = containers * 5
      return this
   }

   /**
    * Creates a mail roller instance for a route.
    *
    * @param {TravellerWorld|null} currentWorld Current world data.
    * @param {TravellerWorld|null} destinationWorld Destination world data.
    * @param {number} numberOfParsecs Route distance in parsecs.
    * @param {number} skillCheck Broker or freight handling skill check.
    * @param {boolean} isShipArmed Whether the ship is armed.
    * @param {number} rank Naval or noble rank DM contribution.
    * @param {number} socDM SOC-based DM contribution.
    * @returns {MailRoller}
    */
   static create(currentWorld, destinationWorld, numberOfParsecs, skillCheck, isShipArmed, rank, socDM) {
      return new MailRoller(currentWorld, destinationWorld, numberOfParsecs, skillCheck, isShipArmed, rank, socDM)
   }
}
