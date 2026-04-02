export default class Elements {
   get inputs() {
      return {
         system: {
            current: {
               sector: $("#currentSector"),
               hex: $("#currentHex")
            },
            submit: $("#systemsSubmit")
         }
      }
   }
   get system() {
      return {
         current: {
            sector: this.inputs.system.current.sector.val(),
            hex: this.inputs.system.current.hex.val()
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