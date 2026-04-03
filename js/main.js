import Elements from "./elements.js"
import TradeWizard from "./tradeWizard.js"

$(async () => {
   Main.create()
})

/**
 * Initializes the app's UI wrappers and trade wizard workflow.
 */
class Main {
   /** @type {Elements} */
   elements = Elements.create()
   /** @type {TradeWizard} */
   tradeWizard

   /**
    * Creates the app controller and wires the trade wizard.
    */
   constructor() {
      this.tradeWizard = TradeWizard.create()
   }

   /**
    * Creates the top-level app controller.
    *
    * @returns {Main}
    */
   static create() {
      return new Main()
   }
}
