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
 * @property {() => void} setLoading Marks the submit button as busy.
 * @property {() => void} removeLoading Clears the submit button busy state.
 */

/**
 * @typedef {object} PassengerFormValues
 * @property {number} skillRoll Passenger skill check roll.
 * @property {number} high High passenger count displayed in the UI.
 * @property {number} middle Middle passenger count displayed in the UI.
 * @property {number} basic Basic passenger count displayed in the UI.
 * @property {number} low Low passenger count displayed in the UI.
 * @property {number|string} highCost High passage cost text.
 * @property {number|string} middleCost Middle passage cost text.
 * @property {number|string} basicCost Basic passage cost text.
 * @property {number|string} lowCost Low passage cost text.
 */

/**
 * @typedef {object} FrieghtFormValues
 * @property {number} skillRoll Freight skill check roll.
 */

/**
 * @typedef {object} ElementsInputs
 * @property {{ current: JQuery, destination: JQuery, numberOfParsecs: JQuery }} system System form inputs.
 * @property {{ skillRoll: JQuery }} passenger Passenger form inputs.
 * @property {{ skillRoll: JQuery }} frieght Frieght form inputs.
 * @property {{ navelOrScoutRank: JQuery, socDM: JQuery, isShipArmed: JQuery }} mail Mail form inputs.
 * @property {JQuery} submit Route submit button.
 */

/**
 * @typedef {object} ElementsDisplay
 * @property {{ high: JQuery, middle: JQuery, basic: JQuery, low: JQuery }} passengers Passenger output containers.
 * @property {{ containers: JQuery, tonnage: JQuery }} mail Mail output containers.
 */

/**
 * @typedef {object} MailFormValues
 * @property {number} navelOrScoutRank Highest naval or scout rank modifier selected in the UI.
 * @property {number} socDM Social standing DM selected in the UI.
 * @property {number} containers Number of mail containers displayed in the UI.
 * @property {number} tonnage Total mail tonnage displayed in the UI.
 */

/**
 * Provides accessors for UI elements and normalized world input values.
 */
export default class Elements {
   constructor() {
      this.inputs.mail.isShipArmed.on("change", (event) => {
         let target = $(event.target)
         let id = target.attr("id")
         if (target.is(":checked")) {
            $(`label[for="${id}"]`).text("Yes")
         } else {
            $(`label[for="${id}"]`).text("No")
         }
      })
   }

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
         frieght: {
            skillRoll: $("#frieghtSkillRoll")
         },
         mail: {
            navelOrScoutRank: $("#mailNavelOrScoutRank"),
            socDM: $("#mailSOCDM"),
            isShipArmed: $("#isShipArmed")
         },
         submit: $("#submit")
      }
   }

   /**
    * Raw jQuery-backed output elements used by the app.
    *
    * @returns {ElementsDisplay}
    */
   get display() {
      return {
         passengers: {
            high: $("#passengersHigh"),
            middle: $("#passengersMiddle"),
            basic: $("#passengersBasic"),
            low: $("#passengersLow")
         },
         mail: {
            containers: $("#mailContainers"),
            tonnage: $("#mailTonnage")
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
    * Reads the passenger-related form and result values shown in the UI.
    *
    * @returns {PassengerFormValues}
    */
   get passenger() {
      /**
       * Reads and writes passenger result values in the UI.
       */
      class Passenger {
         /** @type {Elements} */
         parent

         /**
          * @param {Elements} parent Parent UI accessor.
          */
         constructor(parent) { this.parent = parent }

         /** @returns {number} */
         get skillRoll() { return Number(this.parent.inputs.passenger.skillRoll.val()) }

         /** @returns {number} */
         get high() { return Number(this.parent.display.passengers.high.children(".bottom").text()) }

         /** @param {number} value */
         set high(value) { this.parent.display.passengers.high.children(".amount").text(value) }

         /** @returns {number} */
         get middle() { return Number(this.parent.display.passengers.middle.children(".amount").text()) }

         /** @param {number} value */
         set middle(value) { this.parent.display.passengers.middle.children(".amount").text(value) }

         /** @returns {number} */
         get basic() { return Number(this.parent.display.passengers.basic.children(".amount").text()) }

         /** @param {number} value */
         set basic(value) { this.parent.display.passengers.basic.children(".amount").text(value) }

         /** @returns {number} */
         get low() { return Number(this.parent.display.passengers.low.children(".amount").text()) }

         /** @param {number} value */
         set low(value) { this.parent.display.passengers.low.children(".amount").text(value) }

         /** @returns {number} */
         get highCost() { return Number(this.parent.display.passengers.high.children(".cost").text()) }

         /** @param {string|number} value */
         set highCost(value) { this.parent.display.passengers.high.children(".cost").text(value) }

         /** @returns {number} */
         get middleCost() { return Number(this.parent.display.passengers.middle.children(".cost").text()) }

         /** @param {string|number} value */
         set middleCost(value) { this.parent.display.passengers.middle.children(".cost").text(value) }

         /** @returns {number} */
         get basicCost() { return Number(this.parent.display.passengers.basic.children(".cost").text()) }

         /** @param {string|number} value */
         set basicCost(value) { this.parent.display.passengers.basic.children(".cost").text(value) }

         /** @returns {number} */
         get lowCost() { return Number(this.parent.display.passengers.low.children(".cost").text()) }

         /** @param {string|number} value */
         set lowCost(value) { this.parent.display.passengers.low.children(".cost").text(value) }
      }
      return new Passenger(this)
   }
   /**
    * Reads the freight-related form values shown in the UI.
    *
    * @returns {FrieghtFormValues}
    */
   get frieght() {
      /**
       * Reads freight form values in the UI.
       */
      class Frieght {
         /** @type {Elements} */
         parent

         /**
          * @param {Elements} parent Parent UI accessor.
         */
         constructor(parent) { this.parent = parent }

         /** @returns {number} */
         get skillRoll() { return Number(this.parent.inputs.frieght.skillRoll.val()) }
      }
      return new Frieght(this)
   }
   /**
    * Reads and writes the mail-related form and result values shown in the UI.
    *
    * @returns {MailFormValues}
    */
   get mail() {
      /**
       * Reads and writes mail result values in the UI.
       */
      class Mail {
         /** @type {Elements} */
         parent

         /**
          * @param {Elements} parent Parent UI accessor.
         */
         constructor(parent) { this.parent = parent }

         /** @returns {number} */
         get navelOrScoutRank() { return Number(this.parent.inputs.mail.navelOrScoutRank.val()) }
         /** @returns {number} */
         get socDM() { return Number(this.parent.inputs.mail.socDM.val()) }
         /** @returns {boolean} */
         get isShipArmed() { return this.parent.inputs.mail.isShipArmed.is(":checked") }
         /** @returns {number} */
         get containers() { return Number(this.parent.display.mail.containers.children(".amount").text()) }
         /** @param {number} value */
         set containers(value) { this.parent.display.mail.containers.children(".amount").text(value) }
         /** @returns {number} */
         get tonnage() { return Number(this.parent.display.mail.tonnage.text()) }
         /** @param {number} value */
         set tonnage(value) { this.parent.display.mail.tonnage.children(".amount").text(value) }
      }
      return new Mail(this)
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
