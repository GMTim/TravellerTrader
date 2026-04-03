/**
 * @typedef {object} DiceRollResult
 * @property {number} total Final roll total after the die modifier is applied.
 * @property {number[]} rolls Individual d6 results before the modifier is applied.
 * @property {number} dm Die modifier added to the summed roll total.
 */

/**
 * Rolls one or more six-sided dice and applies an optional die modifier.
 */
export default class DiceRoller {
   /**
    * Creates a dice roller.
    */
   constructor() { }

   /**
    * Rolls a number of d6 dice and adds a modifier to the total.
    *
    * @param {number} [dm=0] Die modifier added to the summed roll total.
    * @param {number} [number=2] Number of six-sided dice to roll.
    * @returns {DiceRollResult}
    */
   roll(dm = 0, number = 2) {
      let rolls = []
      let total = 0
      for (let i = 0; i < number; i++) {
         const roll = Math.floor(Math.random() * 6) + 1
         rolls.push(roll)
         total += roll
      }
      total += dm
      return { total, rolls, dm }
   }

   /**
    * @returns {DiceRoller}
    */
   static create() { return new DiceRoller() }
}
