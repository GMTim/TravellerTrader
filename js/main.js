import TravellerAPI from "./travellerAPI.js"

$(async () => {
   const main = Main.create()
})

class Main {
   constructor() {
      TravellerAPI.create().getWorld("Fornast", "2412").then(world => {
         console.log(world)
         console.log(world.UWP.toString)
         console.log(world.Remarks.toString)
      })
   }
   static create() {
      return new Main()
   }
}