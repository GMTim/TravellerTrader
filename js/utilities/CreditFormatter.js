export default function CreditFormatter(credits) {
   return `Cr${credits.toLocaleString("en-US")}`
}