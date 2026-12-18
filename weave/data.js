/* Lilies · Weave Design Project (inspired by the lily flower) · swatch data
   Edit this file to update a swatch, its specification sheet or its weave plans.
   Weave plans: each weave lists its picks from the top row down, exactly as on the hand-drawn sheets.
   A pick is the list of shafts lifted. `notes` are the lifting notes written beside the grid,
   `span` is how many picks a bracketed note covers. `left` (optional) is a peg plan that was drawn
   differently from the design grid on the original sheet, reproduced as drawn. */
window.WEAVE = (() => {
  const S = s => s.split('-').map(Number);
  const rows = (...a) => a.map(S);
  const each = a => a.map(t => ({ t, span: 1 }));
  const SPEC_COMMON = {
    warpCount: '2/20s Polyester', weftCount: '2/20s Polyester',
    warpColour: 'Pink & Green', weftColour: 'Pink & Green',
    reedCount: '36s', endsPerDent: '2 ends/dent',
    totalEnds: '252 (EPI × width) + 32 (selvedge) = 284',
    shafts: '8', draftType: 'Straight draft', draftingPlan: '1.2.3.4.5.6.7.8',
    denting: '(1.2.3.4)4 + (1.2)126 + (1.2.3.4)4',
    widthOn: '7″', widthOff: '6 ⅝″',
  };
  const DENT = [[3, 4, 7, 8], [1, 2, 5, 6]];
  return {
    // the loom's light, applied to the fabric in the loom view (measured from the same yarns in the loom photo)
    light: { gain: [1, 0.985, 0.965], off: [0, 0, 0] },
    swatches: [
      {
        no: 1, name: 'Plain Weave & Derivatives', planTitle: 'Plain Weave · Drafting, Design & Denting', w: 1298, h: 1392, studio: 'weave/studio/s1.webp', cloth2048: 'weave/cloth/s1-2048.webp', cloth1024: 'weave/cloth/s1-1024.webp',
        spec: Object.assign({}, SPEC_COMMON, { type: 'Plain weave & derivatives', epiOn: '36 × 37', epiOff: '41 × 40',
          warpPattern: '3.5″ pink, 3.5″ green', weftPattern: '1″ pink, 1″ green, (½″ pink + ½″ green)6' }),
        plans: [{ title: 'Plain Weave Drafting, Design & Denting', dent: DENT, weaves: [
          { name: 'Irregular Hopsack', picks: rows('3-4-7-8', '3-4-7-8', '3-4-7-8', '1-2-5-6', '1-2-5-6'),
            notes: [{ t: '(3-4-7-8)×2', span: 3 }, { t: '(1-2-5-6)×2', span: 2 }], flag: 'The grid shows three picks of 3-4-7-8, the note beside it says ×2.' },
          { name: 'Basket', picks: rows('3-4-7-8', '3-4-7-8', '1-2-5-6', '1-2-5-6'), notes: [{ t: '(3-4-7-8)×2', span: 2 }, { t: '(1-2-5-6)×2', span: 2 }] },
          { name: 'Irregular Warp Rib', picks: rows('2-4-6-8', '1-3-5-7', '1-3-5-7', '2-4-6-8', '2-4-6-8', '2-4-6-8', '1-3-5-7', '1-3-5-7'),
            notes: [{ t: '2-4-6-8', span: 1 }, { t: '(1-3-5-7)×2', span: 2 }, { t: '(2-4-6-8)×3', span: 3 }, { t: '(1-3-5-7)×2', span: 2 }] },
          { name: 'Regular Warp Rib', picks: rows('2-4-6-8', '2-4-6-8', '1-3-5-7', '1-3-5-7'), notes: [{ t: '(2-4-6-8)×2', span: 2 }, { t: '(1-3-5-7)×2', span: 2 }] },
          { name: 'Irregular Weft Rib', picks: rows('2-3-7-8', '1-4-5-6'), notes: each(['2-3-7-8', '1-4-5-6']) },
          { name: 'Regular Weft Rib', picks: rows('3-4-7-8', '1-2-5-6'), notes: each(['3-4-7-8', '1-2-5-6']) },
          { name: 'Plain', picks: rows('2-4-6-8', '1-3-5-7'), notes: each(['2-4-6-8', '1-3-5-7']) },
        ] }],
      },
      {
        no: 2, name: 'Twill Weave & Variations', planTitle: 'Twill Weave · Drafting, Design & Denting', w: 1242, h: 1292, studio: 'weave/studio/s2.webp', cloth2048: 'weave/cloth/s2-2048.webp', cloth1024: 'weave/cloth/s2-1024.webp',
        spec: Object.assign({}, SPEC_COMMON, { type: 'Twill weave & variations', epiOn: '36 × 37', epiOff: '41 × 40',
          warpPattern: '3.5″ pink, 3.5″ green', weftPattern: '(1″ green + 1″ pink)4' }),
        plans: [
          { title: 'Twill Weave Drafting, Design & Denting', dent: DENT, weaves: [
            { name: 'Balanced Twill, Z Twist, 4/4', l: ['1-2-3-8', '1-2-7-8', '1-6-7-8', '5-6-7-8', '4-5-6-7', '3-4-5-6', '2-3-4-5', '1-2-3-4'] },
            { name: 'Unbalanced Twill, S Twist, 3/5, Warp-faced', l: ['1-7-8', '1-2-8', '1-2-3', '2-3-4', '3-4-5', '4-5-6', '5-6-7', '6-7-8'] },
            { name: 'Unbalanced Twill, Z Twist, 1/7, Weft-faced', l: ['1-2-3-4-5-6-8', '1-2-3-4-5-7-8', '1-2-3-4-6-7-8', '1-2-3-5-6-7-8', '1-2-4-5-6-7-8', '1-3-4-5-6-7-8', '2-3-4-5-6-7-8', '1-2-3-4-5-6-7'] },
            { name: 'Horizontal Pointed Wavy, 2/2', l: ['1-4-7-8', '3-4-5-8', '2-3-5-6', '1-2-6-7'] },
          ] },
          { title: 'Twill Weave Drafting, Design & Denting (continued)', dent: DENT, weaves: [
            { name: 'Blunt Vertical Wavy, 3/5, Weft-faced', l: ['1-2-3', '2-3-4', '3-4-5', '4-5-6', '5-6-7', '6-7-8', '1-7-8', '1-2-8', '1-2-8', '1-7-8', '6-7-8', '5-6-7', '4-5-6', '3-4-5', '2-3-4', '1-2-3'] },
            { name: 'Even Horizontal Herringbone, 2/2', l: ['1-4-6-7', '3-4-7-8', '2-3-5-8', '1-2-5-6'] },
            { name: 'Uneven Vertical Herringbone, 6/2', l: ['1-8', '7-8', '6-7', '5-6', '4-5', '3-4', '2-3', '1-2', '3-4-5-6-7-8', '1-4-5-6-7-8', '1-2-5-6-7-8', '1-2-3-6-7-8', '1-2-3-4-7-8', '1-2-3-4-5-8', '1-2-3-4-5-6', '2-3-4-5-6-7'],
              flag: 'Pick VII: the lifting note is overwritten and reads like “3-4-5-6-7-8”; the grids show 1-4-5-6-7-8, which is used here.' },
          ] },
          { title: 'Twill Weave Drafting, Design & Denting (continued)', dent: DENT, weaves: [
            { name: 'Shadow Twill, Z Twist, 2/3 · 2/1', l: ['1-5-6-8', '4-5-7-8', '3-4-6-7', '2-3-5-6', '1-2-4-5', '1-3-4-8', '2-3-7-8', '1-2-6-7'] },
          ] },
        ],
      },
      {
        no: 3, name: 'Satin Weave, Diaper & Diamond Explorations', planTitle: 'Satin, Diaper & Diamond · Drafting, Design & Denting', w: 1512, h: 1676, studio: 'weave/studio/s3.webp', cloth2048: 'weave/cloth/s3-2048.webp', cloth1024: 'weave/cloth/s3-1024.webp',
        spec: Object.assign({}, SPEC_COMMON, { type: 'Satin weave, diaper & diamond explorations', epiOn: '36 × 37', epiOff: '41 × 40',
          warpPattern: '3.5″ pink, 3.5″ green', weftPattern: '(1″ green + 1″ pink)4' }),
        plans: [
          { title: 'Satin Weave Drafting, Design & Denting', dent: DENT, weaves: [
            { name: 'Sateen', l: ['4', '7', '2', '5', '8', '3', '6', '1'] },
            { name: 'Satin', l: ['1-2-3-4-5-7-8', '1-2-4-5-6-7-8', '1-2-3-4-5-6-7', '1-2-3-4-6-7-8', '1-3-4-5-6-7-8', '1-2-3-4-5-6-8', '1-2-3-5-6-7-8', '2-3-4-5-6-7-8'] },
            { name: 'Irregular Sateen', l: ['5', '8', '3', '6', '2', '7', '4', '1'] },
            { name: 'Mashru', l: ['1-2-4-5-6-8', '1-2-3-5-6-7', '1-3-4-5-7-8', '2-3-4-6-7-8', '1-2-4-5-6-8', '1-2-3-5-6-7', '1-3-4-5-7-8', '2-3-4-6-7-8'] },
          ] },
          { title: 'Drafting, Design & Denting (continued)', dent: DENT, weaves: [
            { name: 'Diaper', l: ['4-6-7-8', '3-5-7-8', '2-5-6-8', '1-5-6-7', '2-3-4-8', '1-3-4-7', '1-2-4-6', '1-2-3-5'] },
            { name: 'Foundation Diamond', l: ['2-5-8', '3-7', '1-4-6', '1-2-5-8', '1-4-6', '3-7', '2-5-8', '1-4-5-6'],
              left: ['1-4-7', '2-6', '3-5-8', '1-4-7-8', '3-5-8', '2-6', '1-4-7', '3-4-5-8'],
              flag: 'On the sheet the peg plan (left) sits one end to the left of the design and lifting notes (right). Both are reproduced as drawn.' },
            { name: 'Blunt Diamond', l: ['1-2-7-8', '2-3-6-7', '3-4-5-6', '1-4-5-8', '1-4-5-8', '3-4-5-6', '2-3-6-7', '1-2-7-8'] },
            { name: 'Pointed Diamond', l: ['1-4-7-8', '3-4-5-8', '2-3-5-6', '1-2-6-7', '2-3-5-6', '3-4-5-8', '1-4-7-8', '1-2-6-7'] },
          ] },
        ],
      },
      {
        no: 4, name: 'Honeycomb, Huck-a-back, Mock Leno', planTitle: 'Honeycomb, Huck-a-back & Mock Leno · Drafting, Design & Denting', w: 1986, h: 1652, studio: 'weave/studio/s4.webp', cloth2048: 'weave/cloth/s4-2048.webp', cloth1024: 'weave/cloth/s4-1024.webp',
        spec: Object.assign({}, SPEC_COMMON, { type: 'Honeycomb, huck-a-back, mock leno', epiOn: '36 × 36', epiOff: '38 × 37',
          warpPattern: '3.5″ pink + 3.5″ green', weftPattern: '(1″ green + 1″ pink)3' }),
        plans: [
          { title: 'Drafting, Design & Denting', dent: DENT, weaves: [
            { name: 'Honeycomb, 8×8', l: ['2-4-5-6-8', '3-5-7', '4-6', '5', '4-6', '3-5-7', '2-4-5-6-8', '1-3-4-5-6-7'] },
            { name: 'Honeycomb, 8×10', l: ['2-8', '1-3-7', '1-2-4-6-8', '1-2-3-5-7-8', '1-2-3-4-6-7-8', '1-2-3-5-7-8', '1-2-4-6-8', '1-3-7', '2-8', '1'] },
            { name: 'Huck-a-back, 8×8', l: ['2-3-6-8', '1-2-3-4-5-7', '1-2-3-4-6-8', '2-3-5-7', '2-4-6-7', '1-3-5-6-7-8', '2-4-5-6-7-8', '1-3-6-7'],
              flag: 'Pick VIII: the lifting note reads “2-3-6-9” (there is no shaft 9); the grids show 2-3-6-8, which is used here.' },
          ] },
          { title: 'Drafting, Design & Denting (continued)', dent: DENT, weaves: [
            { name: 'Huck-a-back, 8×12', l: ['2-3-6-8', '1-2-3-4-5-7', '1-2-4-6-8', '1-3-4-5-7', '1-2-3-4-6-8', '2-3-5-7', '2-4-6-7', '1-3-5-6-7-8', '2-4-5-6-8', '1-3-5-7-8', '2-4-5-6-7-8', '1-3-6-7'] },
            { name: 'Mock Leno, 8×8', l: ['2-3-5-8', '1-2-3-4', '1-2-3-4', '2-3-5-8', '1-4-6-7', '5-6-7-8', '5-6-7-8', '1-4-6-7'] },
            { name: 'Mock Leno, 8×10', l: ['2-3-5-8', '1-2-3-4', '1-2-3-4', '1-2-3-4', '2-3-5-8', '1-4-6-7', '5-6-7-8', '5-6-7-8', '5-6-7-8', '1-4-6-7'] },
          ] },
        ],
      },
      { no: 5, name: 'Swatch 5', w: 1440, h: 1784, studio: 'weave/studio/s5.webp', cloth2048: 'weave/cloth/s5-2048.webp', cloth1024: 'weave/cloth/s5-1024.webp', spec: null, plans: [],
        // visual research behind this swatch (the visual inspiration page of the documentation)
        inspiration: [
          { src: 'weave/inspire-lilies.webp', w: 1061, h: 1885, label: 'Visual inspiration', alt: 'Pink lilies in bloom among their buds and leaves' },
          { src: 'weave/inspire-interpretation.webp', w: 1136, h: 1357, label: 'Swatch interpretation', alt: 'Woven trial pieces placed on a photograph of lilies, matching each weave to a part of the flower' },
        ] },
    ],
    // weaves given as one lifting note per pick (`l`) are expanded here
    normalise() {
      this.swatches.forEach(s => s.plans.forEach(p => p.weaves.forEach(w => {
        if (w.l) { w.picks = w.l.map(S); w.notes = w.l.map(t => ({ t, span: 1 })); }
        if (w.left) w.left = w.left.map(S);
      })));
      // the paper sheets split some plans over two or three pages; on the web each swatch has one continuous plan
      // (all sheets share the same straight draft and denting pattern, so these are drawn once)
      this.swatches.forEach(s => { if (s.plans.length > 1) s.plans = [{ title: s.planTitle, dent: s.plans[0].dent, weaves: [].concat(...s.plans.map(p => p.weaves)) }];
        else if (s.plans.length) s.plans[0].title = s.planTitle || s.plans[0].title; });
      return this;
    },
  }.normalise();
})();
