export default class DiceRoller {
   constructor() { }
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
   static create() { return new DiceRoller() }
}