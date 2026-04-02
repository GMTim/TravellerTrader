import Elements from "./elements.js"
import TradeWizard from "./tradeWizard.js"

$(async () => {
   const main = Main.create()
})

class Main {
   elements = Elements.create()
   constructor() {
      this.elements.system.submit(async _ => {
         const tw = await TradeWizard.create().getWorlds()
         this.elements.temp = JSON.stringify(tw.currentWorld) + "\n" + JSON.stringify(tw.destinationWorld)
      })
   }
   static create() {
      return new Main()
   }
}