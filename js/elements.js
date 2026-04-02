export default class Elements {
   get inputs() {
      return {
         system: {
            current: $("#currentWorld"),
            destination: $("#destinationWorld"),
            submit: $("#systemsSubmit")
         }
      }
   }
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
         submit: (callback) => {
            this.inputs.system.submit.on("click", async (event) => {
               event.preventDefault()
               await callback(event)
            })
         }
      }
   }
   get temp() { return $("#temp").text() }
   set temp(val) { $("#temp").text(val) }
   static create() {
      return new Elements()
   }
}

function worldBreakup(ele) {
   const val = ele.val()
   const splitVal = val.split(" ")
   const sector = splitVal.slice(0, -1).join(" ")
   return { sector, hex: splitVal[splitVal.length - 1] }
}