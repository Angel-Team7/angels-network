/** Verified warm Alentejo scene photography (Unsplash, free for commercial use).
 *  Scenes, not faces — tasteful + no consent issues. */
const U = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

export const IMG = {
  walk: U('1447752875215-b2761acb3c5d'),     // path through trees
  field: U('1500382017468-9049fed747ef'),    // golden field
  hills: U('1506744038136-46273834b3fb'),    // warm hills
  nature: U('1469474968028-56623f02e42e'),   // sunlit nature
  light: U('1518495973542-4542c06a5843'),    // sun through trees
  hands: U('1454165804606-c3d57bc86b40'),    // hands / togetherness
  cafe: U('1465495976277-4387d4b0b4c6'),     // coffee table
  lavender: U('1447710441604-5bdc41bc6517'), // lavender field
  warm1: U('1490730141103-6cac27aaab94'),
  warm2: U('1444930694458-01babf71870c'),
};

export type ImgKey = keyof typeof IMG;
