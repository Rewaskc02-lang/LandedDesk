import { pipeline, env } from "@huggingface/transformers"
import type { Comparison, Quote } from "../lib/comparison.ts"
import { miniLM, rankMatches } from "../lib/match.ts"

// Each row lists a purchasing request, the equivalent supplier line, and three distractors.
const cases = [
  ["Black cup pulls", "Dark bin drawer handles", "Clear drawer pulls", "Cupboard doors", "Black wire holders"],
  ["Full extension drawer slides", "Telescopic full travel runners", "Drawer faces", "Sliding door tracks", "Partial extension drawer runners"],
  ["Door rubber bump stops", "Silicone cabinet cushioning pads", "Hinge alignment shims", "Rubber door mats", "Cabinet door pulls"],
  ["Cupboard concealed hinges", "Invisible cabinet door hinges", "Hinge screws", "Exposed cupboard hinges", "Door handles"],
  ["Screw cap covers", "Snap-on fastener concealment caps", "Cover plates", "Wood screws", "Black socket head cap screws"],
  ["Soft close door dampers", "Cabinet door closing shock absorbers", "Door stops", "Soft close drawer boxes", "Door seals"],
  ["Cabinet hanging brackets", "Wall cupboard suspension mounts", "Shelf wall hooks", "Picture hanging strips", "Sink brackets"],
  ["Adjustable furniture legs", "Height correcting cabinet feet", "Furniture floor pads", "Fixed furniture legs", "Adjustable feet screws"],
  ["Transparent shelf supports", "Clear cabinet shelf pegs", "Clear glass shelves", "Metal shelf rails", "Black storage shelves"],
  ["Wood joining biscuits", "Oval timber joinery plates", "Wood dowels", "Cabinet joining screws", "Current wood finishes"],
  ["Black hex socket countersunk screws", "Dark flat head Allen fasteners", "Hex nuts", "Black carriage bolts", "Countersunk wall plugs"],
  ["Brass cabinet knobs", "Round brass cupboard handles", "Brass hinges", "Brass cabinet screws", "Chrome cabinet knobs"],
  ["Self adhesive felt pads", "Peel-and-stick furniture protectors", "Seat upholstery foam", "Double sided tape", "Rubber floor stops"],
  ["Door edge seal", "Weatherstrip for door perimeter", "Door paint edging tape", "Drawer organizers", "Floor adhesive"],
  ["Cabinet magnetic latch", "Magnet cupboard catch", "Cabinet combination lock", "Magnetic screw tray", "Cabinet hinges"],
  ["Metal threaded inserts for wood", "Screw-in furniture bushings", "Wood wedges", "Threaded steel bolts", "Metal shelf brackets"],
  ["Kitchen waste pull-out", "Sliding cupboard rubbish bin", "Drawer slides", "Kitchen cabinet pulls", "Kitchen sink traps"],
  ["Edge banding trimmer", "Laminate edge tape cutting tool", "Trimmer blades", "Tape dispenser", "Door lock cutting jig"],
  ["Cabinet lock cam", "Cupboard rotating latch cylinder", "Door strike plate", "Padlock", "Cam lever for bicycle"],
  ["Corner connector plate", "Right angle furniture joining brace", "Corner table edge guard", "Mending straight plates", "Connector screws"],
  ["Timber dowel centre pins", "Wood joint hole transfer markers", "Brass hinge pins", "Wood dowels", "Spring centre punch"],
  ["Cabinet ventilation grille", "Cupboard air louvre", "Kitchen cabinet light", "Ventilation pipe elbows", "Cabinet corner shelf"],
  ["Decorative furniture casters", "Swivelling wheels for cabinets", "Casters for warehouse forklift", "Furniture leg extensions", "Caster mounting plugs"],
  ["Cabinet toe kick clips", "Plinth fastening brackets", "Toe kick board", "Cabinet cable clips", "Metal panel rails"],
  ["Drawer organizer dividers", "Partitions for pull-out storage", "Desk divider panels", "Undermount slide", "Drawer drawer floor liners"],
  ["Round wire grommets for desks", "Circular cable pass-through inserts", "Cable ties", "Round desk feet", "Desk drawer locks"],
  ["Wood stain applicator pads", "Sponges for applying timber finish", "Furniture feet pads", "Wood primer", "Paint stirring sticks"],
  ["Table leaf alignment pins", "Extension dining top locating dowels", "Table mounting screws", "Pin hinges", "Adjustable table legs"],
  ["Sliding wardrobe bottom guide", "Closet bypass door floor locator", "Door top rail", "Wardrobe pull handle", "Sliding window sash"],
  ["Furniture cam dowel bolts", "Knockdown connector threaded studs", "Cam locks", "Furniture nails", "Wood joining biscuits"],
]

if (process.env.QUOTEPROOF_MODEL_CACHE) env.cacheDir = process.env.QUOTEPROOF_MODEL_CACHE
const candidate = process.argv[2]
const run = await pipeline("feature-extraction", candidate ?? miniLM.model, {
  revision: candidate ? process.argv[3] : miniLM.revision, dtype: "q8", device: "cpu",
})
const counts = { keywordTopOne: 0, keywordTopThree: 0, modelTopOne: 0, modelTopThree: 0 }
for (const [index, [request, expected, ...distractors]] of cases.entries()) {
  const descriptions = [...distractors]
  descriptions.splice(index % 4, 0, expected)
  const quote: Quote = {
    name: "Fixture", currency: "INR", tax: "included", shipping: "included", matches: {},
    lines: descriptions.map((description, i) => ({
      id: String(i), description, packSize: 1, packPrice: 100, minPacks: 0, availablePacks: null,
    })),
  }
  const input: Comparison = { items: [{ id: "item", description: request, quantity: 1 }], quotes: [quote, quote] }
  const embedded = await run([request, ...descriptions, ...descriptions], { pooling: "mean", normalize: true })
  const selected = String(index % 4)
  const [keyword] = rankMatches(input)
  const [model] = rankMatches(input, embedded.tolist() as number[][])
  if (keyword.item[0] === selected) counts.keywordTopOne++
  if (keyword.item.includes(selected)) counts.keywordTopThree++
  if (model.item[0] === selected) counts.modelTopOne++
  if (model.item.includes(selected)) counts.modelTopThree++
}
console.log(JSON.stringify({ model: candidate ?? miniLM.model, cases: cases.length, ...counts }, null, 2))
