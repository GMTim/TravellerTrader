
import DiceRoller from "../utilities/DiceRoller.js"
import CreditFormatter from "../utilities/CreditFormatter.js"

/**
 * @typedef {import("../travellerAPI.js").TravellerWorld} TravellerWorld
 * @typedef {import("../utilities/DiceRoller.js").DiceRollResult} DiceRollResult
 */

/**
 * @typedef {object} PassengerRollSummary
 * @property {DiceRollResult} roll Availability table roll.
 * @property {number} passengerDice Number of dice used for the passenger count roll.
 * @property {DiceRollResult} passengerRoll Passenger count roll.
 */

/**
 * @typedef {object} PassengerPriceTable
 * @property {number} high High passage ticket price in credits.
 * @property {number} middle Middle passage ticket price in credits.
 * @property {number} basic Basic passage ticket price in credits.
 * @property {number} low Low passage ticket price in credits.
 */

/**
 * @typedef {object} FormattedPassengerPriceTable
 * @property {string} high Formatted high passage ticket price.
 * @property {string} middle Formatted middle passage ticket price.
 * @property {string} basic Formatted basic passage ticket price.
 * @property {string} low Formatted low passage ticket price.
 */

/**
 * @typedef {object} PassengerEntry
 * @property {PassengerRollSummary} amount Passenger count roll details.
 * @property {string} cost Formatted passage ticket price.
 */

/**
 * @typedef {object} PassengerManifest
 * @property {PassengerEntry|null} high High passage passenger result.
 * @property {PassengerEntry|null} middle Middle passage passenger result.
 * @property {PassengerEntry|null} basic Basic passage passenger result.
 * @property {PassengerEntry|null} low Low passage passenger result.
 */

/**
 * Stores passenger roll context for a route between two worlds.
 */
export default class PassengerRoller {
   /**
    * Dice and die modifier helpers used to resolve passenger availability rolls.
    *
    * @type {{
    *    diceRoller: DiceRoller,
    *    worldDM: (world: TravellerWorld|null) => number,
    *    worldPopDM: (world: TravellerWorld|null) => number,
    *    worldPortDM: (world: TravellerWorld|null) => number,
    *    worldZoneDM: (world: TravellerWorld|null) => number,
    *    diceTable: (roll: number) => number
    * }}
    */
   private = {
      diceRoller: DiceRoller.create(),
      /**
       * Calculates the total world DM from population, starport, and travel zone.
       *
       * @param {TravellerWorld|null} world
       * @returns {number}
       */
      worldDM: (world) => {
         const pop = this.private.worldPopDM(world)
         const port = this.private.worldPortDM(world)
         const zone = this.private.worldZoneDM(world)
         return pop + port + zone
      },
      /**
       * Returns the population-based passenger DM for a world.
       *
       * @param {TravellerWorld|null} world
       * @returns {number}
       */
      worldPopDM(world) {
         const popDMs = {
            0: -4,
            1: -4,
            6: 1,
            7: 1,
            8: 4,
            9: 4,
            A: 4,
            B: 4,
            C: 4,
         }
         return popDMs[world.UWP.population.code] ?? 0
      },
      /**
       * Returns the starport-based passenger DM for a world.
       *
       * @param {TravellerWorld|null} world
       * @returns {number}
       */
      worldPortDM(world) {
         const portDMs = {
            A: 2,
            B: 1,
            E: -1,
            X: -4,
         }
         return portDMs[world.UWP.starport.code] ?? 0
      },
      /**
       * Returns the travel-zone passenger DM for a world.
       *
       * @param {TravellerWorld|null} world
       * @returns {number}
       */
      worldZoneDM(world) {
         const zoneDMs = {
            A: 1,
            R: -4,
         }
         return zoneDMs[world.Zone] ?? 0
      },
      /**
       * Maps a modified availability roll to the number of passenger dice rolled.
       *
       * @param {number} roll
       * @returns {number}
       */
      diceTable: (roll) => {
         const diceTable = {
            2: 1,
            3: 1,
            4: 2,
            5: 2,
            6: 2,
            7: 3,
            8: 3,
            9: 3,
            10: 3,
            11: 4,
            12: 4,
            13: 4,
            14: 5,
            15: 5,
            16: 6,
            17: 7,
            18: 8,
            19: 9,
         }
         if (roll <= 1) return 0
         if (roll >= 20) return 10
         return diceTable[roll]
      }
   }
   /** @type {TravellerWorld|null} */
   currentWorld
   /** @type {TravellerWorld|null} */
   destinationWorld
   /** @type {number} */
   numberOfParsecs
   /** @type {number} */
   skillCheck
   /** @type {PassengerManifest} */
   passengers = {
      high: null,
      middle: null,
      basic: null,
      low: null,
   }

   /**
    * @param {TravellerWorld|null} currentWorld
    * @param {TravellerWorld|null} destinationWorld
    * @param {number} numberOfParsecs
    * @param {number} skillCheck
    */
   constructor(currentWorld, destinationWorld, numberOfParsecs, skillCheck) {
      this.currentWorld = currentWorld
      this.destinationWorld = destinationWorld
      this.numberOfParsecs = numberOfParsecs
      this.skillCheck = skillCheck
   }

   /** @returns {number} */
   get effect() {
      return this.skillCheck - 8
   }

   /** @returns {number} */
   get currentWorldDM() {
      return this.private.worldDM(this.currentWorld)
   }

   /** @returns {number} */
   get destinationWorldDM() {
      return this.private.worldDM(this.destinationWorld)
   }

   /** @returns {number} */
   get parsecsDM() {
      return this.numberOfParsecs - 1
   }

   /** @returns {number} */
   get highPassengerDM() { return -4 }

   /** @returns {number} */
   get lowPassengerDM() { return 1 }

   /** @returns {number} */
   get fullDM() { return this.effect + this.currentWorldDM + this.destinationWorldDM + this.parsecsDM }

   /** @returns {PassengerPriceTable} */
   get passengerPrice() {
      const passengerPriceTable = {
         1: { high: 9000, middle: 6500, basic: 2000, low: 700 },
         2: { high: 14000, middle: 10000, basic: 3000, low: 1300 },
         3: { high: 21000, middle: 14000, basic: 5000, low: 2200 },
         4: { high: 34000, middle: 23000, basic: 8000, low: 3900 },
         5: { high: 60000, middle: 40000, basic: 14000, low: 7200 },
         6: { high: 210000, middle: 130000, basic: 55000, low: 27000 },
      }
      return passengerPriceTable[this.numberOfParsecs] ?? passengerPriceTable[6]
   }
   /** @returns {FormattedPassengerPriceTable} */
   get formattedPassengerPrice() {
      const format = CreditFormatter
      const price = this.passengerPrice
      return { high: format(price.high), middle: format(price.middle), basic: format(price.basic), low: format(price.low) }
   }

   /**
    * Rolls each passenger class and stores the resulting passenger manifest.
    *
    * @returns {PassengerRoller}
    */
   roll() {
      /**
       * @param {number} dm Passenger-class-specific DM.
       * @returns {PassengerRollSummary}
       */
      const find = (dm) => {
         const roll = this.private.diceRoller.roll(this.fullDM + this.highPassengerDM)
         const passengerDice = this.private.diceTable(roll.total)
         const passengerRoll = this.private.diceRoller.roll(undefined, passengerDice)
         return { roll, passengerDice, passengerRoll }
      }
      this.passengers.high = { amount: find(this.fullDM + this.highPassengerDM), cost: this.formattedPassengerPrice.high }
      this.passengers.middle = { amount: find(this.fullDM), cost: this.formattedPassengerPrice.middle }
      this.passengers.basic = { amount: find(this.fullDM), cost: this.formattedPassengerPrice.basic }
      this.passengers.low = { amount: find(this.fullDM + this.lowPassengerDM), cost: this.formattedPassengerPrice.low }
      return this
   }
   /**
    * @param {TravellerWorld|null} currentWorld
    * @param {TravellerWorld|null} destinationWorld
    * @param {number} numberOfParsecs
    * @param {number} skillCheck
    * @returns {PassengerRoller}
    */
   static create(currentWorld, destinationWorld, numberOfParsecs, skillCheck) {
      return new PassengerRoller(currentWorld, destinationWorld, numberOfParsecs, skillCheck)
   }
}
