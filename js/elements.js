/**
 * @typedef {object} WorldFormValue
 * @property {string} sector Sector name entered before the hex value.
 * @property {string} hex Four-digit world hex.
 */

/**
 * @typedef {object} SystemFormValues
 * @property {WorldFormValue} current Current world lookup values.
 * @property {WorldFormValue} destination Destination world lookup values.
 * @property {number} numberOfParsecs Route distance in parsecs.
 * @property {() => {}} setLoading
 * @property {() => {}} removeLoading
 */

/**
 * @typedef {object} PassengerFormValues
 * @property {number} skillRoll Passenger skill check roll.
 * @property {number} high
 * @property {number} middle
 * @property {number} basic
 * @property {number} low
 * @property {(callback: (event: JQuery.ClickEvent) => Promise<void>|void) => void} skillSubmit Binds the passenger roll submit handler.
 */

/**
 * @typedef {object} ElementsInputs
 * @property {{ current: JQuery, destination: JQuery, numberOfParsecs: JQuery }} system System form inputs.
 * @property {{ skillRoll: JQuery }} passenger Passenger form inputs.
 * @property {JQuery} submit Route submit button.
 */

/**
 * Provides accessors for UI elements and normalized world input values.
 */
export default class Elements {
   /**
    * Raw jQuery-backed form controls used by the app.
    *
    * @returns {ElementsInputs}
    */
   get inputs() {
      return {
         system: {
            current: $("#currentWorld"),
            destination: $("#destinationWorld"),
            numberOfParsecs: $("#numberOfParsecs")
         },
         passenger: {
            skillRoll: $("#passengerSkillRoll")
         },
         submit: $("#submit")
      }
   }

   get display() {
      return {
         passengers: {
            high: $("#passengersHigh"),
            middle: $("#passengersMiddle"),
            basic: $("#passengersBasic"),
            low: $("#passengersLow")
         }
      }
   }

   /**
    * Parsed current/destination world values and system form submit binding.
    *
    * @returns {SystemFormValues}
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
         numberOfParsecs: Number(this.inputs.system.numberOfParsecs.val()),
         setLoading: () => { this.inputs.submit.attr("aria-busy", true) },
         removeLoading: () => { this.inputs.submit.attr("aria-busy", false) }
      }
   }
   /**
    * @returns {PassengerFormValues}
    */
   get passenger() {
      class Passenger {
         /** @type {Elements} */
         parent
         constructor(parent) { this.parent = parent }
         get skillRoll() { return Number(this.parent.inputs.passenger.skillRoll.val()) }
         get high() { return Number(this.parent.display.passengers.high.children(".bottom").text()) }
         set high(value) { this.parent.display.passengers.high.children(".amount").text(value) }
         get middle() { return Number(this.parent.display.passengers.middle.children(".amount").text()) }
         set middle(value) { this.parent.display.passengers.middle.children(".amount").text(value) }
         get basic() { return Number(this.parent.display.passengers.basic.children(".amount").text()) }
         set basic(value) { this.parent.display.passengers.basic.children(".amount").text(value) }
         get low() { return Number(this.parent.display.passengers.low.children(".amount").text()) }
         set low(value) { this.parent.display.passengers.low.children(".amount").text(value) }
         get highCost() { return Number(this.parent.display.passengers.high.children(".cost").text()) }
         set highCost(value) { this.parent.display.passengers.high.children(".cost").text(value) }
         get middleCost() { return Number(this.parent.display.passengers.middle.children(".cost").text()) }
         set middleCost(value) { this.parent.display.passengers.middle.children(".cost").text(value) }
         get basicCost() { return Number(this.parent.display.passengers.basic.children(".cost").text()) }
         set basicCost(value) { this.parent.display.passengers.basic.children(".cost").text(value) }
         get lowCost() { return Number(this.parent.display.passengers.low.children(".cost").text()) }
         set lowCost(value) { this.parent.display.passengers.low.children(".cost").text(value) }
      }
      return new Passenger(this)
   }

   /**
    * Binds the main submit click handler and prevents the form's default submit behavior.
    *
    * @param {(event: JQuery.ClickEvent) => Promise<void>|void} callback Submit handler callback.
    */
   submitPressed(callback) {
      this.inputs.submit.on("click", async (event) => {
         event.preventDefault()
         await callback(event)
      })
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
 * @returns {WorldFormValue}
 */
function worldBreakup(ele) {
   const val = ele.val()
   const splitVal = val.split(" ")
   const sector = splitVal.slice(0, -1).join(" ")
   return { sector, hex: splitVal[splitVal.length - 1] }
}
