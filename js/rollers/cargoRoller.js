import FreightTrafficDM from "./freightTrafficDM.js"
import DiceRoller from "../utilities/DiceRoller.js"
import CreditFormatter from "../utilities/CreditFormatter.js"

/** @typedef {import("../travellerAPI.js").TravellerWorld} TravellerWorld */

/**
 * @typedef {object} CargoLotValue
 * @property {number} tonnage Cargo lot tonnage.
 * @property {string|number} cost Cargo lot price text.
 */

/**
 * @typedef {object} CargoClassLots
 * @property {number} amount Number of lots available in the cargo class.
 * @property {CargoLotValue[]} lots Detailed lot rows for the cargo class.
 */

/**
 * @typedef {object} CargoManifest
 * @property {CargoClassLots} major Major cargo results.
 * @property {CargoClassLots} minor Minor cargo results.
 * @property {CargoClassLots} incidental Incidental cargo results.
 */

/**
 * @typedef {object} CargoRollerDependencies
 * @property {(dm: number) => number} freightDice Maps a freight DM to the number of dice to roll for lots.
 * @property {number} majorMultiplier Tonnage multiplier applied to major cargo lots.
 * @property {number} minorMultiplier Tonnage multiplier applied to minor cargo lots.
 * @property {DiceRoller} diceRoller Dice roller used for cargo availability and lot generation.
 * @property {() => number} cost Returns the per-ton cargo price for the current route.
 */

/**
 * Rolls cargo availability for a route.
 */
export default class CargoRoller {
   /**
    * Internal helpers used during cargo generation.
    *
    * @type {CargoRollerDependencies}
    */
   private = {
      /**
       * Maps the freight DM total to the number of dice rolled for lot count.
       *
       * @param {number} dm
       * @returns {number}
       */
      freightDice: (dm) => {
         if (dm <= 1) { return 0 }
         if (dm <= 3) { return 1 }
         if (dm <= 5) { return 2 }
         if (dm <= 8) { return 3 }
         if (dm <= 11) { return 4 }
         if (dm <= 14) { return 5 }
         if (dm == 16) { return 6 }
         if (dm == 17) { return 7 }
         if (dm == 18) { return 8 }
         if (dm == 19) { return 9 }
         return 10
      },
      majorMultiplier: 10,
      minorMultiplier: 5,
      diceRoller: DiceRoller.create(),
      /** @returns {number} */
      cost: () => {
         const pars = this.freightTrafficDM.numberOfParsecs
         if (pars === 1) { return 1_000 }
         if (pars === 2) { return 1_600 }
         if (pars === 3) { return 2_600 }
         if (pars === 4) { return 4_400 }
         if (pars === 5) { return 8_500 }
         return 32_000
      }
   }
   /** @type {FreightTrafficDM} */
   freightTrafficDM
   /** @type {CargoManifest|null} */
   cargo = null
   /**
    * Creates a cargo roller.
    *
    * @param {TravellerWorld|null} currentWorld Current world data.
    * @param {TravellerWorld|null} destinationWorld Destination world data.
    * @param {number} numberOfParsecs Route distance in parsecs.
    * @param {number} skillCheck Broker or freight handling skill check.
    */
   constructor(currentWorld, destinationWorld, numberOfParsecs, skillCheck) {
      this.freightTrafficDM = FreightTrafficDM.create(currentWorld, destinationWorld, numberOfParsecs, skillCheck)
   }
   /**
    * Rolls major, minor, and incidental cargo and stores the generated manifest on `cargo`.
    *
    * @returns {CargoRoller}
    */
   roll() {
      const dr = this.private.diceRoller
      const dms = this.freightTrafficDM
      const fd = this.private.freightDice
      const rolls = {
         major: dr.roll(dms.totalDM + dms.majorCargoDM).total,
         minor: dr.roll(dms.totalDM).total,
         incidental: dr.roll(dms.totalDM + dms.incidentalCargoDM).total
      }
      const lots = {
         major: {
            amount: dr.roll(0, fd(rolls.major)).total
         },
         minor: {
            amount: dr.roll(0, fd(rolls.minor)).total
         },
         incidental: {
            amount: dr.roll(0, fd(rolls.incidental)).total
         }
      }
      /**
       * Generates and sorts cargo lot rows for a cargo class.
       *
       * @param {number} amount
       * @param {number} [multiplier]
       * @returns {CargoLotValue[]}
       */
      const calLots = (amount, multiplier) => {
         multiplier = multiplier ?? 1
         let lots = []
         for (let i = 0; i < amount; i++) {
            const tonnage = this.private.diceRoller.roll(0, 1).total * multiplier
            const cost = this.private.cost() * tonnage
            lots.push({ tonnage, cost: CreditFormatter(cost) })
         }
         return lots.toSorted((a, b) => a.tonnage - b.tonnage)
      }
      lots.major.lots = calLots(lots.major.amount, this.private.majorMultiplier)
      lots.minor.lots = calLots(lots.minor.amount, this.private.minorMultiplier)
      lots.incidental.lots = calLots(lots.incidental.amount)
      this.cargo = lots
      return this
   }
   /**
    * Creates a cargo roller.
    *
    * @param {TravellerWorld|null} currentWorld Current world data.
    * @param {TravellerWorld|null} destinationWorld Destination world data.
    * @param {number} numberOfParsecs Route distance in parsecs.
    * @param {number} skillCheck Broker or freight handling skill check.
    * @returns {CargoRoller}
    */
   static create(currentWorld, destinationWorld, numberOfParsecs, skillCheck) {
      return new CargoRoller(currentWorld, destinationWorld, numberOfParsecs, skillCheck)
   }
}
