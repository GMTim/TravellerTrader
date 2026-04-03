/**
 * Builds URLs from a template by replacing wildcard tokens like `{id}`.
 */
export default class URLWildcardMapper {
   /**
    * Split URL template segments and their current replacement values.
    *
    * @type {{
    *    baseURLParts: string[],
    *    updatedURL: string[]
    * }}
    */
   private = { baseURLParts: [], updatedURL: [] }

   /**
    * @param {string} url - URL template containing optional wildcard segments.
    */
   constructor(url) {
      this.private.baseURLParts = urlSplitter(url)
      this.private.updatedURL = JSON.parse(JSON.stringify(this.private.baseURLParts))
   }

   /**
    * Returns the current URL after wildcard replacements.
    * @returns {URL}
    */
   get url() { return new URL(this.private.updatedURL.join("")) }

   /**
    * Replaces every matching wildcard token in the template.
    * @param {string} wildcard - Wildcard token to replace, for example `{id}`.
    * @param {string} value - Replacement value.
    * @returns {URLWildcardMapper}
    */
   replace(wildcard, value) {
      for (const index in this.private.baseURLParts) {
         if (this.private.baseURLParts[index] === wildcard) {
            this.private.updatedURL[index] = value
         }
      }
      return this
   }

   /**
    * Creates a mapper from a URL template.
    * @param {string} url - URL template containing optional wildcard segments.
    * @returns {URLWildcardMapper}
    */
   static create(url) { return new URLWildcardMapper(url) }
}

/**
 * Splits a URL template into static segments and wildcard tokens.
 * @param {string} url - URL template to split.
 * @returns {string[]}
 */
function urlSplitter(url) {
   let urlParts = []
   let urlPart = ""
   const reset = (val) => {
      if (!urlPart) { return }
      urlParts.push(urlPart + (val ?? ""))
      urlPart = ""
   }
   for (const char of url) {
      if (char === "{") { reset() }
      if (char === "}") { reset(char); continue }
      urlPart += char
   }
   reset()
   return urlParts
}
