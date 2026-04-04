/** @typedef {import("../travellerAPI.js").TravellerWorld} TravellerWorld */

/**
 * Calculates freight traffic die modifiers for a route between two worlds.
 */
export default class FreightTrafficDM {
   /**
    * Creates a freight traffic DM calculator.
    *
    * @param {TravellerWorld|null} currentWorld Current world data.
    * @param {TravellerWorld|null} destinationWorld Destination world data.
    * @param {number} numberOfParsecs Route distance in parsecs.
    * @param {number} skillCheck Broker or freight handling skill check.
    */
   constructor(currentWorld, destinationWorld, numberOfParsecs, skillCheck) {

   }

   /**
    * Creates a freight traffic DM calculator.
    *
    * @param {TravellerWorld|null} currentWorld Current world data.
    * @param {TravellerWorld|null} destinationWorld Destination world data.
    * @param {number} numberOfParsecs Route distance in parsecs.
    * @param {number} skillCheck Broker or freight handling skill check.
    * @returns {FreightTrafficDM}
    */
   static create(currentWorld, destinationWorld, numberOfParsecs, skillCheck) {
      return new MailRoller(currentWorld, destinationWorld, numberOfParsecs, skillCheck)
   }
}
