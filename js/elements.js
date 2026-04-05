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
 * @typedef {object} CargoFormValues
 * @property {number} major Number of major cargo lots displayed in the UI.
 * @property {number} minor Number of minor cargo lots displayed in the UI.
 * @property {number} incidental Number of incidental cargo lots displayed in the UI.
 * @property {number} majorTonnage Major cargo tonnage displayed in the UI.
 * @property {number} minorTonnage Minor cargo tonnage displayed in the UI.
 * @property {number} incidentalTonnage Incidental cargo tonnage displayed in the UI.
 * @property {string} majorCost Major cargo cost text.
 * @property {string} minorCost Minor cargo cost text.
 * @property {string} incidentalCost Incidental cargo cost text.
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
 * @property {{ major: JQuery, minor: JQuery, incidental: JQuery }} cargo
 */

/**
 * @typedef {object} MailFormValues
 * @property {number} navelOrScoutRank Highest naval or scout rank modifier selected in the UI.
 * @property {number} socDM Social standing DM selected in the UI.
 * @property {boolean} isShipArmed Whether the mail contract is being evaluated for an armed ship.
 * @property {number} containers Number of mail containers displayed in the UI.
 * @property {number} tonnage Total mail tonnage displayed in the UI.
 */

/**
 * Provides accessors for UI elements and normalized world input values.
 */
export default class Elements {
   /**
    * Wires the armed-mail toggle label to reflect the current checkbox state.
    */
   constructor() {
      const target = this.inputs.mail.isShipArmed
      const id = this.inputs.mail.isShipArmed.attr("id")
      const check = () => {
         if (target.is(":checked")) {
            $(`label[for="${id}"]`).text("Yes")
         } else {
            $(`label[for="${id}"]`).text("No")
         }
      }
      this.inputs.mail.isShipArmed.on("change", (event) => {
         check()
      })
      check()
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
         },
         cargo: {
            major: $("#cargoMajor"),
            minor: $("#cargoMinor"),
            incidental: $("#cargoIncidental"),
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
    * Reads and writes cargo-related result values shown in the UI.
    *
    * @returns {CargoFormValues}
    */
   get cargo() {
      const cargo = this.display.cargo
      const update = (ele, target, value, postFix) => {
         const e = cargo[ele].children(`.${target}`)
         if (value) {
            if (postFix) {
               postFix = ` ${postFix}`
               if (value > 1) {
                  postFix = `${postFix}s`
               }
            } else { postFix = "" }
            e.text(value + postFix)
         }
         return e.text()
      }
      const major = (target, value, postFix) => update("major", target, value, postFix)
      const minor = (target, value, postFix) => update("minor", target, value, postFix)
      const incidental = (target, value, postFix) => update("incidental", target, value, postFix)
      class Cargo {
         /** @type {Elements} */
         parent

         /**
          * @param {Elements} parent Parent UI accessor.
         */
         constructor(parent) { this.parent = parent }

         /** @returns {number} */
         get major() { return Number(major("lots").split(" ")[0]) }
         /** @param {number} value */
         set major(value) { major("lots", value, "Lot") }
         /** @returns {number} */
         get minor() { return Number(minor("lots").split(" ")[0]) }
         /** @param {number} value */
         set minor(value) { minor("lots", value, "Lot") }
         /** @returns {number} */
         get incidental() { return Number(incidental("lots").split(" ")[0]) }
         /** @param {number} value */
         set incidental(value) { incidental("lots", value, "Lot") }
         /** @returns {number} */
         get majorTonnage() { return Number(major("tonnage").split(" ")[0]) }
         /** @param {number} value */
         set majorTonnage(value) { major("tonnage", value, "Ton") }
         /** @returns {number} */
         get minorTonnage() { return Number(minor("tonnage").split(" ")[0]) }
         /** @param {number} value */
         set minorTonnage(value) { minor("tonnage", value, "Ton") }
         /** @returns {number} */
         get incidentalTonnage() { return Number(incidental("tonnage").split(" ")[0]) }
         /** @param {number} value */
         set incidentalTonnage(value) { incidental("tonnage", value, "Ton") }
         /** @returns {number} */
         get majorCost() { return major("cost") }
         /** @param {number} value */
         set majorCost(value) { major("cost", value) }
         /** @returns {number} */
         get minorCost() { return minor("cost") }
         /** @param {number} value */
         set minorCost(value) { minor("cost", value) }
         /** @returns {number} */
         get incidentalCost() { return incidental("cost") }
         /** @param {number} value */
         set incidentalCost(value) { incidental("cost", value) }
      }
      return new Cargo(this)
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
