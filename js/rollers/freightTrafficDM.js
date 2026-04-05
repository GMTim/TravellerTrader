/** @typedef {import("../travellerAPI.js").TravellerWorld} TravellerWorld */

/**
 * @typedef {object} FreightTrafficDependencies
 * @property {(world: TravellerWorld|null) => number} worldDM Calculates the total freight DM for a world.
 * @property {(world: TravellerWorld|null) => number} worldPopDM Calculates the population-based freight DM.
 * @property {(world: TravellerWorld|null) => number} worldPortDM Calculates the starport-based freight DM.
 * @property {(world: TravellerWorld|null) => number} worldTechDM Calculates the tech-level-based freight DM.
 * @property {(world: TravellerWorld|null) => number} worldZoneDM Calculates the travel-zone-based freight DM.
 */

/**
 * Calculates freight traffic die modifiers for a route between two worlds.
 */
export default class FreightTrafficDM {
   /**
    * World-specific freight DM helpers.
    *
    * @type {FreightTrafficDependencies}
    */
   private = {
      /**
       * Calculates the total freight DM for a world.
       *
       * @param {TravellerWorld|null} world
       * @returns {number}
       */
      worldDM: (world) => {
         const p = this.private
         return p.worldPopDM(world) + p.worldPortDM(world) + p.worldTechDM(world) + p.worldZoneDM(world)
      },
      /**
       * Returns the population-based freight DM for a world.
       *
       * @param {TravellerWorld|null} world
       * @returns {number}
       */
      worldPopDM: (world) => {
         const popDM = {
            "1": -4,
            "6": 2,
            "7": 2,
            "8": 4,
         }
         const pop = world.UWP.population
         const code = pop.lessThan("1") ? "1" : pop.greaterThan("8") ? "8" : pop.code
         return popDM[code] ?? 0
      },
      /**
       * Returns the starport-based freight DM for a world.
       *
       * @param {TravellerWorld|null} world
       * @returns {number}
       */
      worldPortDM: (world) => {
         const portDM = {
            "A": 2,
            "B": 1,
            "E": -1,
            "X": -3,
         }
         return portDM[world.UWP.starport.code] ?? 0
      },
      /**
       * Returns the tech-level-based freight DM for a world.
       *
       * @param {TravellerWorld|null} world
       * @returns {number}
       */
      worldTechDM: (world) => {
         const techDM = {
            "6": -1,
            "9": 4
         }
         const tech = world.UWP.techLevel
         const code = tech.lessThan("6") ? "6" : tech.greaterThan("9") ? "9" : tech.code
         return techDM[code] ?? 0
      },
      /**
       * Returns the travel-zone freight DM for a world.
       *
       * @param {TravellerWorld|null} world
       * @returns {number}
       */
      worldZoneDM: (world) => {
         return world.Zone === "A" ? -2 : world.Zone === "R" ? -6 : 0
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

   /**
    * Creates a freight traffic DM calculator.
    *
    * @param {TravellerWorld|null} currentWorld Current world data.
    * @param {TravellerWorld|null} destinationWorld Destination world data.
    * @param {number} numberOfParsecs Route distance in parsecs.
    * @param {number} skillCheck Broker or freight handling skill check.
    */
   constructor(currentWorld, destinationWorld, numberOfParsecs, skillCheck) {
      this.currentWorld = currentWorld
      this.destinationWorld = destinationWorld
      this.numberOfParsecs = numberOfParsecs
      this.skillCheck = skillCheck
   }

   /** @returns {number} Freight DM contributed by the current world. */
   get currentWorldDM() { return this.private.worldDM(this.currentWorld) }

   /** @returns {number} Freight DM contributed by the destination world. */
   get destinationWorldDM() { return this.private.worldDM(this.destinationWorld) }

   /** @returns {number} */
   get parsecDM() { return this.numberOfParsecs }

   /** @returns {number} */
   get majorCargoDM() { return -4 }

   /** @returns {number} */
   get incidentalCargoDM() { return 2 }

   /** @returns {number} Total freight traffic DM for the route before cargo-class modifiers. */
   get totalDM() { return this.currentWorldDM + this.destinationWorldDM + this.parsecDM }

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
      return new FreightTrafficDM(currentWorld, destinationWorld, numberOfParsecs, skillCheck)
   }
}
