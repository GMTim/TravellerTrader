import Elements from "./elements.js"
import TradeWizard from "./tradeWizard.js"

$(async () => {
   const main = Main.create()
})

class Main {
   elements = Elements.create()
   tradeWizard
   constructor() {
      this.tradeWizard = TradeWizard.create()
   }
   static create() {
      return new Main()
   }
}