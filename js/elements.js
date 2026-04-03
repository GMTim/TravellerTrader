/**
 * Provides accessors for UI elements and normalized world input values.
 */
export default class Elements {
   /**
    * Raw jQuery-backed form controls used by the app.
    *
    * @returns {{
    *    system: {
    *       current: JQuery,
    *       destination: JQuery,
    *       numberOfJumps: JQuery,
    *       submit: JQuery
    *    },
    *    passenger: {
    *       skillRoll: JQuery,
    *       skillSubmit: JQuery
    *    }
    * }}
    */
   get inputs() {
      return {
         system: {
            current: $("#currentWorld"),
            destination: $("#destinationWorld"),
            numberOfJumps: $("#destinationWorld"),
            submit: $("#systemsSubmit")
         },
         passenger: {
            skillRoll: $("#passengerSkillRoll"),
            skillSubmit: $("#passengerSkillSubmit")
         }
      }
   }

   /**
    * Parsed current/destination world values and system form submit binding.
    *
    * @returns {{
    *    current: { sector: string, hex: string },
    *    destination: { sector: string, hex: string },
    *    numberOfJumps: { number }
    *    submit: (callback: (event: JQuery.ClickEvent) => Promise<void>|void) => void
    * }}
    */
   get system() {
      return {
         current: {
            sector: worldBreakup(this.inputs.system.current).sector,
            hex: worldBreakup(this.inputs.system.current).hex
         },
         destination: {
            sector: worldBreakup(this.inputs.system.destination).sector,
            hex: worldBreakup(this.inputs.system.destination).hex
         },
         numberOfJumps: Number(this.inputs.system.numberOfJumps.val()),
         submit: (callback) => {
            this.inputs.system.submit.on("click", async (event) => {
               event.preventDefault()
               await callback(event)
            })
         }
      }
   }
   /**
    * @returns {{
    *    skillRoll: { number }
    *    skillSubmit: (callback: (event: JQuery.ClickEvent) => Promise<void>|void) => void
    * }}
    */
   get passenger() {
      return {
         skillRoll: Number(this.inputs.passenger.skillRoll.val()),
         skillSubmit: (callback) => {
            this.inputs.passenger.skillSubmit.on("click", async (event) => {
               event.preventDefault()
               await callback(event)
            })
         }
      }
   }

   /**
    * Current text rendered into the temporary output container.
    *
    * @returns {string}
    */
   get temp() { return $("#temp").text() }

   /**
    * Replaces the temporary output container text.
    *
    * @param {string} val
    */
   set temp(val) { $("#temp").text(val) }

   /**
    * @returns {Elements}
    */
   static create() {
      return new Elements()
   }
}

/**
 * Splits a world input value into sector name and hex code.
 *
 * @param {JQuery} ele
 * @returns {{ sector: string, hex: string }}
 */
function worldBreakup(ele) {
   const val = ele.val()
   const splitVal = val.split(" ")
   const sector = splitVal.slice(0, -1).join(" ")
   return { sector, hex: splitVal[splitVal.length - 1] }
}
