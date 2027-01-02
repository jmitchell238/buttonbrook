// The words content files may use. The art tool rejects anything else.
// A set may add its own tags in content/sets/<set>/tags.mjs. New parts and cooking styles are picked up
// from the engine's registry folders (src/sim/registry/) by themselves.
export const TAGS = [
  // what it is
  'furniture', 'toy', 'food', 'drink', 'dish', 'tool', 'container', 'clothing', 'wearable', 'decoration', 'gift', 'book', 'vehicle',
  'plant', 'flower', 'animal', 'music', 'light', 'paper', 'fabric', 'machine', 'money', 'medical', 'sport',
  // the engine looks for these: a doll dropped on 'sewing' opens the sewing table; 'wall' and 'hanging' things hang
  'sewing', 'wall', 'hanging',
  // 'quiet': only rules naming the thing, or gentle rules of its own set, ever act on it
  'quiet', 'towel', 'soap', 'spoon', 'cup', 'blanket',
  // qualities a rule may care about
  'pourable', 'soft', 'round', 'bouncy', 'wash', 'sweet', 'fruit', 'vegetable', 'baking', 'cooking', 'hot', 'frozen',
  // where it belongs
  'kitchen', 'bedroom', 'bathroom', 'garden', 'outdoor', 'water', 'school', 'shop', 'bakery', 'clinic', 'market', 'snow', 'party', 'christmas', 'new_year',
];
export const QUALITIES = ['wet', 'warm', 'cold', 'soapy', 'messy', 'sleepy', 'glowing', 'musical'];
// Moving parts (set to true): 'bob' drifts gently (balloons, lanterns, kites); 'swing' hangs and swings, and 'rock'
// tips on its base, while a doll sits on it. They move for a few seconds after a touch, never with reduced motion.
export const PARTS = ['fixed', 'surface', 'container', 'seat', 'wear', 'toggle', 'cook', 'source', 'food', 'drink', 'emits', 'bounce', 'tap', 'weight', 'dress', 'cycle', 'flat', 'bob', 'swing', 'rock'];
// dress: { kind: 'outfit'|'shoes'|'hat'|'extra', piece: '<piece id>', color?: n (outfit color number) }: dropped on a doll
// it is put on; what comes off appears as the item with that dress, if there is one.
// cycle: ['base', 'a', ...] steps through art states on each tap. flat: true lies on the floor behind all that stands.
// A scene's board: [[x1, y1, x2, y2]] is wall where wall and hanging things stay where they are let go.
// Rules may also say: when.itemState / when.onState (an art state the thing must show); {state:'item'|'on', to}
// changes it; {react: face, all: true} moves every doll in the place; {make: id, max: n} stops at n (3 if unsaid);
// {consume:'item'} with {consume:'on'} and a make uses up both and leaves the new thing where the target was.
export const WEAR = ['hat', 'face', 'neck', 'back', 'hand'];
export const COOK = ['fry', 'bake', 'mix', 'boil', 'toast'];
export const POSES = ['sit', 'lie'];
export const WEIGHTS = ['light', 'heavy'];
export const ACTIONS = ['drop', 'tap', 'cook', 'near'];
export const AMBIENT = ['indoor', 'garden', 'brook', 'snow', 'party'];
export const TIMES = ['day', 'dusk', 'night'];
