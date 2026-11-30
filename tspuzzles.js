// Tentai Show (Astronomical Show / Spiral Galaxies) definitions.
// Form: WxH:<star-descriptor>[:<row-wall-hexes>:<col-wall-hexes>]
// Star glyphs (at most one per cell; a-z/- blank runs; '.' row sep):
//   center: * black, O white
//   east:   > black, E white
//   south:  V black, S white
//   SE:     + black, @ white
// Optional wall hex segments match Double Choco (solved #0).
// Source: astronomical_show1.pdf — 10x10 Easy #1-26 + Medium #27-29
//         (larger Easy/Medium/Hard left for manual entry).
let cannedPuzzles = [
  // completed puzzle
  "5x5:@aO*O.b>aV.O*Ob.>b*a.aObO:75f43:77fcb",
  // 例題 — unsolved until walls encoded for solved demo
  "10x10:Ea*a*bVOS.a+aEaOOc.Ob+bV+aO.bVbVd.EcVa>aEa.SOaObSbO.bOa*cOa.Ed*aEb.@aEaVaEaSa.cOa>cO",
  // --- Easy #1-26 (10x10) ---
  // Easy #1 (p12, 17B+29W, conf=high, OK)
  "10x10:SO*a*aOSEa.a*Ob>bSa.>b*OO>bO.S*aOdVa.bOOEaEc.a*cEbO*.cOa>b>a.Ea*aEaObO.SaSVa*bOa.dO*EbO",
  // Easy #2 (p13, 14B+25W, conf=high, OK)
  "10x10:OSaEb*bO.ScEa>aEa.aEa>cSb.b*Sb*a*S.+c+a>c.bOVcSOa.OEcEd.aOc>aSEa.Sa*aSaVbS.bObOa*b",
  // Easy #3 (p14, 16B+22W, conf=high, OK)
  "10x10:SOc*bEa.a>aSbO>aO.dEc>a.*EaVaOVOOa.bOfV.a@bEbEb.*b*b*Sb.cO>cVa.O>bEdS.Ec>b*Oa",
  // Easy #4 (p15, 18B+20W, conf=high, OK)
  "10x10:O@cEb@a.c+aO+c.Ea*fO.O+bO*aO>a.dVa*@b.Va@b*ObV.a*c@bVa.aOa*cVb.>bOaVbSO.Oa*cEc",
  // Easy #5 (p16, 14B+21W, conf=high, OK)
  "10x10:Vb*cSb.aOaO*ScV.Oa*aSbOb.SdOd.aSaScVa*.bVaSVd.OeOaO*.j.SOVOS*S*S*.j",
  // Easy #6 (p17, 16B+25W, conf=high, OK)
  "10x10:EaEaSb*aO.Sd*EbV.aO*EaVO*Oa.bScEb*.cO@b*aS.OaOdOb.>c*bO>a.@bVSV@c.hOa.aOa*>a>bO",
  // Easy #7 (p18, 19B+22W, conf=high, OK)
  "10x10:Sa*ObOSaO.a>a>bVa@a.SdOd.aVbOc*a.cOaOEa>a.Sc*>b*a.aVOVSO*SaS.hVa.O*bEa*Ob.a>a*>dO",
  // Easy #8 (p19, 18B+20W, conf=high, OK)
  "10x10:OEa*b+aOa.a>bOObEa.>a+aSbVb.Sd>bSO.aOa*Ee.b*bVa+aV.Ei.Sa>a*OVc.aSaSV*aEaV.OeOc",
  // Easy #9 (p20, 13B+17W, conf=high, OK)
  "10x10:SaOb>bEa.b>cOVOa.EcEdS.aV@e*a.dEbSb.a@aVeV.Vd+d.a@a>cEaV.fVEb.Oc>dO",
  // Easy #10 (p21, 14B+29W, conf=high, OK)
  "10x10:aSOa>b*b.OcSaObO.OOa*aEaO*a.aObEaEc.bOb*a*aS.Ea*EaOSc.cOc**a.*a*a>bSaS.SVSaEa*c.cEaOaEaO",
  // Easy #11 (p22, 12B+18W, conf=high, OK)
  "10x10:*aVa*@aOaS.VOaOc+b.d*e.b+bOVbO.aVe+b.dEe.EdEcS.ObEbSaVa.@a*g.dEbOaO",
  // Easy #12 (p23, 16B+25W, conf=high, OK)
  "10x10:OEa*a*Oa@a.VSVa*bOb.cOaObOa.b+aOa*aVO.Ei.EaVEaOb*a.aOb*a*EaO.SaEbOaVb.b*b*cS.aEbO*aOb",
  // Easy #13 (p24, 13B+25W, conf=high, OK)
  "10x10:@aEb*cS.bVbOaSb.dVS*a*S.bVOcOb.*cOSd.aEa@cOEa.**c@bEa.aVaEcSaV.OaVSOcVa.aOdObO",
  // Easy #14 (p25, 20B+23W, conf=high, OK)
  "10x10:+bEd*a.bO*aEa>aO.aO*OOaS*aV.a*a*dOa.OEb*EaOb.bSOa*c*.aObSa+a*a.a>cOd.**Ec*aSO.aO>b*aOb",
  // Easy #15 (p26, 15B+24W, conf=high, OK)
  "10x10:EaSb*a@b.c*Oa*bS.OO*@aOOaSa.a*eSb.*aEb@cO.a>bOcEa.b*VcOaV.*cOb>b.S>aEa*a+b.bEbOcO",
  // Easy #16 (p27, 20B+18W, conf=high, OK)
  "10x10:>b*a*VaOa.aEb@c*a.OeVSa*.EaOaOe.cOEaVa>a.>c*bOb.Oa*aEa@a*a.*VcVd.Va>aVc>a.bObOEbO",
  // Easy #17 (p28, 8B+24W, conf=high, OK)
  "10x10:aSEbOEbO.Oc*cOa.EbObOc.bOaVObOa.EbVcOaO.e*d.Sa*g.dOa+aEa.a*VSaObSa.OcEe",
  // Easy #18 (p29, 13B+19W, conf=high, OK)
  "10x10:bEd@aO.a@aVa+d.OcVdO.aOaSbEaEa.a>cVd.*+e>b.cSVaSbS.O@e@b.c*a*cS.Eb*b>aOa",
  // Easy #19 (p30, 15B+17W, conf=high, OK)
  "10x10:OaEb*cO.aSbO*EaEa.gOb.Sa**bVaOa.d@bVb.V>fVO.b+c*c.@cSb@b.b*b*cS.b>bO>c",
  // Easy #20 (p31, 18B+23W, conf=high, OK)
  "10x10:>aO>dOa.aOaOEa>a*a.EaVbEbOO.Sd*b*a.a*bEaV@b.aOVSe*.*c*a*Eb.bObEa>b.*Eb*ObOa.Oa*aEcEa",
  // Easy #21 (p32, 16B+15W, conf=high, OK)
  "10x10:b@c>b*.aObSEaSb.aEfEa.>aEb+d.VbEc>b.c*c>b.bOEd*a.a>b>e.*SVOaSVS>a.i*",
  // Easy #22 (p33, 11B+20W, conf=high, OK)
  "10x10:*+b@bOaO.fVa*a.VbOf.aEbSOaEaO.bEbSd.Ee+bS.bEbVd.+b>cEb.bSaO@bSO.*b>f",
  // Easy #23 (p34, 12B+22W, conf=high, OK)
  "10x10:OaEa*VaSaS.@cOe.cEaEaEb.aSb*bEb.cOaVd.Sa*c>aOS.aO>dEb.aVc*OaVa.bO*+aEc.aEeEb",
  // Easy #24 (p35, 15B+19W, conf=high, OK)
  "10x10:EaSbOEbO.c+bVaOa.SOc*aVb.c>d+a.aVO*bOc.*c*a>bV.>dEaOb.@d*cS.c*O@d.OaEeOa",
  // Easy #25 (p36, 20B+18W, conf=high, OK)
  "10x10:bOd>b.aEbV*a*aO.Oa*bEaOb.bOc*a>a.VbSEbOaS.aVbVa>c.bOdO>a.c*a*O*b.VaSVOObOV.e>a*b",
  // Easy #26 (p37, 10B+20W, conf=high, OK)
  "10x10:aSa>a*a*b.Ob@bEc.a>c@bOa.gEb.eS>bV.OaEa*bOb.aVOdEb.dOOd.SaEa>aO@b.a*Eg",
  // --- Medium #27-29 (10x10) ---
  // Medium #27 (p38, 1B+25W, conf=high, OK)
  "10x10:@a@aOc@a.eOd.cOSObSa.gOaO.d+aOEb.EbOcOSa.aEh.fSc.OcOdS.EdEbOa",
  // Medium #28 (p39, 8B+17W, conf=high, OK)
  "10x10:bSa*bSOa.aOh.Sb*EcEa.e*bOa.a*eOb.fEbS.aOeSb.aSd*aEa.b>aO*d.Ee>c",
  // Medium #29 (p40, 14B+18W, conf=high, OK)
  "10x10:bOaEbOb.a*c>c*.*bOEbVOa.EbSa*Oc.aOb>b*Ea.fVc.aEb*dS.EaO*dSa.OaVa@bVb.c*f",
  // 3-star from volume 38
  "27x40:OVa>c@cO@b@aEeEa@a.bSaS>dEc*fSbOb.aOcOa@aV*cVaSOdEd." +
    "*>kVfEa+bOa.a@aV@bS+cObV@a*aOVe.m*SeVb>aSa.d>aVaOaEd>aOc*Ed." +
    "*SSaEbOaEbS@a+d*SbEaO.VcEcOa@f*+dSaSa.a+b+bOdOc>d>e." +
    "f*Eb*bVOb*a@aSVb@a.OdSEaVaOaObOk.aOaOSaOb+d>eOVc+a." +
    "b>bOf*a@aOb*bEa*b.@aVSbOOEb*d>b+c>bV.d@dVEb>iVc.a+d>a*aSe*a>a*d+a." +
    "cOa>aO+b@g*b+aOb.@iOb*a*+a*aOOe.cEaS*b+aEcSb@fOO.bOVhOaSeSaScS." +
    "OcOaEc+aVbOSVcVa@c.c*bSaSe>cEf+a.Ea>a>bSdVb>cO>b@c." +
    "a>aVa+b@g+aV>a@cVa.+aOgVaS>fSbEc.e+a*aOc@c*EgS.h*>bObOcSaOb*b." +
    "b@c>b*cEa>bOb@e.aOf>b*>a+h@c.bOEaOa>d*c>a>b>cSa.a@bOS+b>cVd>a+a>d." +
    "SbSSd*e*a*hO.e@b>a>aV*>eVbOVSa.cSf+e>a+cEd.n*eVbSbO." +
    "EbSEaS@g>aVc@e.a@cOfSa@eOb@a@a.cEcEa+cObOVb@f.dEcOcEbEfEaEb",
];
let puzzleChoice = 1;
let puzzleCount = cannedPuzzles.length;

// which puzzles have demos
const demoPuzzles = [1,25];
// D1 = Easy (idx 1), D2 = Medium (idx 27); D3 (31); D4 unused for now
const puzzleLevels = [1, 27, 31, 99];

const demoText = [
 ["<p>In this demo we will walk through the steps of solving this puzzle. " +
    "Press the 'next' button to walk through the solving steps, or the " +
    "'back' button to return to the previous step.</p>" +
    "<p>At the beginning of a solve, the board shows one error and 40 " +
    "incomplete 'galaxies'. The error refers to the fact that there is " +
    "one 'room' that contains more than one 'star', since that is the " +
    "default starting point. For our first time through we can turn on " +
    "Assist Mode 2 to see any errors the we might generate in the process " +
    "of the solve, and to visualize the groups better.</p>",
  "For Tentai Show the easy first move is to place walls in between " +
    "adjacent stars that prohibit the rooms from growing in that " +
    "direction. The puzzle is all about directional symmetry, but let's " +
    "start with just the walls when two rooms are clearly adjacent. Note " +
    "for stars in the center of a cell, this edge is the cell itself, " +
    "while for stars on edges or corners, the minimum room size is two " +
    "cells in that direction.",
  "Now that the basic wall constraints are done, we can begin to work using " +
    "rotational symmetry. The key is this: if there is a wall directly above " +
    "a star, we must place one directly below it to match the symmetry. " +
    "Similarly to the left or right. The same is true around the axis but " +
    "let's start with the simple up/down left/right combinations first. " +
    "We can look at the black start in (x,y) location of (0,1), i.e. on " +
    "the upper row, the left most black start. Here there is a neighbor-induced " +
    "wall to the left, so there must be one placed to the right. This is not " +
    "true of the black star to its right; it's left/right walls are not yet " +
    "constrained so we can't set them yet. Including the border walls, there " +
    "are 22 new walls that we can draw for top/bottom left/right symmetry. " +
    "We're ignoring the diagonal rotational constraints until the next step.",
  "Now we can do the same with rotational symmetry around stars on edges or " +
    "vertices. Take for example the upper left white star: it has a wall " +
    "(border) on both upper edges, so it needs a border on both lower edges " +
    "to match. Similarly the black star just SE of there on a vertex, it has " +
    "a border on the right upper edge, so needs one on the left lower edge " +
    "to match. For now make sure to just address direct borders, you don't " +
    "want to make incorrect assumptions of the span of each room. We'll look " +
    "at more distant borders next. This line of logic adds 17 more walls.",
  "Now that we have the 'easy' borders drawn due to adjacency limitations, " +
    "we can begin to infer the size of larger rooms based upon one important " +
    "considertion. That is: for this one particular cell that is not yet " +
    "in a room, which stars *could* represent it using rotational symmetry. " +
    "For some cases, like the cell (0,3), i.e. the 4th cell on the top row, " +
    "the answer is already clear given the current constraints. Only the black " +
    "star to its right could house that cell. Conversely, the cell at (9,8) " +
    "isn't yet determinable, it could be covered by either of the white stars " +
    "nearby. Going back to (0,3), if it is covered by the black star at (0,4) " +
    "we can see and draw the full shape of the room for that star, a 3&times;1 " +
    "rectangle on the top row. In some cases the full shape can't yet be seen, " +
    "but we can draw some more walls to separate galaxies. By this reasoning " +
    "we can complete several more rooms in the upper side.",
  "We've left one 'fun' shaped galaxy in the lower left to consider. See the " +
    "uncovered white star at (6,2). It clearly must represent the cell above " +
    "it, to its left, below it, and thus also to the right of it. This creates " +
    "a 'plus'-shaped room.",
  "After these last sets of moves we can go back to the rotational-symmetry " +
    "plan and finish off a few more borders.",
  "Now we can see another plus-shaped room in the lower middle. Creating this " +
    "nearly solves the remainder of the puzzle.",
  "Basic wall symmetry gets us almost all the way there.",
  "Only one final wall remains to define the shape of the two remaining " +
    "galaxies.",
  "Congratulations! The puzzle is solved, and the (key) image is revealed!"],
 ["<p>In this demo we will walk more quickly through the steps of solving " +
    "a tougher puzzle, using the same three basic steps from before:  " +
    "1) border walls; 2) border symmetry; 3) which remaining cells can only " +
    "be represented by one remaining star. It is recommended to go through " +
    "demo 1 first. Press the 'next' button to walk through the solving steps, " +
    "or the 'back' button to return to the previous step. You can also use " +
    "the undo button to move backwards.</p><p>We'll start with just border " +
    "walls and border symmetry, and that gets us pretty far through the solve.</p>",
  "Immediately we can see some shapes that must be formed to 'house' isolated " +
    "cells. For instance the 'lightning bolt' shape in the upper left must be " +
    "formed to capture the cells to the right of that white star. Similarly two " +
    "horizontal bars must complete their respective white stars on the bottom row.",
  "After these are placed, a few more simple border symmetry shapes can be " +
    "created.",
  "Now we have a few mysteries to be solved. For instance, the gray cells " +
    "in the bottom left and bottom right are hard to connect to a star. " +
    "Similarly it isn't clear what the shape of the room with the unclaimed " +
    "upper right white star is. But we can make a little more progress to " +
    "hope to create more clarity. The gray cell on the left column can only " +
    "be claimed by the black star just to the right and below it. Also, we " +
    "can't complete the upper right shape, but we can at least draw the walls " +
    "that mirror the gray cell above the white star.",
  "With those solved, the wide horizontal room around the black star in the 4th " +
    "row is now clear, since no other star can claim the leftmost gray cell. " +
    "With that completed the two black star galaxies above are also obvious.",
  "Now we need to find an area to make progress. Looking in the upper right, " +
    "even with everything declared it isn't clear who claims the gray cells " +
    "on the second row. All stars have options at this point. So we need to " +
    "work backwards and determine which stars might own certain other cells. " +
    "The lower left gray cell on the second to bottom row only has two options " +
    "for adjoining stars, but the one three rows above it doesn't have room to " +
    "claim the required rotational mirror to its northeast area. Therefore it " +
    "must be claimed by the one a row above it and to the right. We don't " +
    "know the full shape of this room yet, but we can at least draw the NE " +
    "extent of it to mirror this gray cell, and that NE shape's effect on " +
    "the SW portion of the room.",
  "With just those mirror walls drawn, the full symmetrical shape of the " +
    "room can be seen.",
  "With these drawn, more progress can be made just above those rooms.",
  "Now the final rooms can be created ... ",
  "Piece by piece.",
  "Congratulations! The puzzle is solved, and the image is revealed!"]];

const demoMoves = [
 [[],
  [],
  ["|01","|07","|08","_01","_02","_04","|12","|14","|15","|16","_13","_14",
   "_16","_17","_19","|20","|22","|26","|28","_22","|32","|34","|35","|36",
   "_34","_36","_37","_38","|41","|44","|45","|47","_40","_41","_46","_49",
   "|50","|53","_54","_60","_68","_70","_71","_77","|81","|83","|87","_83",
   "_86","|93","|94","|98"],
  ["|02","_06","_08","_15","_29","_30","_31","_42","|51","_51","|52","|58",
   "_58","_59","_64","_66","|71","_74","|85","_89","|92","|96"],
  ["_00","_03","|10","_18","_21","|24","|25","_33","|38","_47","|60","_61",
   "_72","_78","|84","_85","|91"],
  ["_05","|05","|18","|30","|43","_43","|54","|55","_55","|57"],
  ["_53","|63","_63","|72"],
  ["|64","|66","_67","|73"],
  ["|65","|76","_76"],
  ["|56","|78","_87"],
  ["_79"]],
 [[],
  ["_00","_01","|01","_03","_04","|04","|05","_05","_06","_07","|07","|08",
   "_09","_12","|12","|15","|16","|20","|21","_23","_24","|24","|25","_26",
   "|26","_28","|30","_33","_34","_36","|37","_40","|41","|42","_43","|43",
   "_46","_47","|47","_49","_50","|50","_51","_56","_57","|58","_60","_61",
   "|61","|64","_65","|66","_67","|67","|68","_69","|71","_73","_75","_76",
   "|78","_80","_81","|81","_82","|82","_83","|83","|84","_88","|88","_89",
   "|90","|96"],
  ["_10","_11","_84","_87","|94"],
  ["_21","_30","_74","|86"],
  ["_31","_42","_52","|52","|27","_28","|28","_32"],
  ["_22","_25","_35","|36","_15"],
  ["_58","_64","_66"],
  ["_53","|63"],
  ["|44","_45","_55","|55"],
  ["_37","|57"],
  ["_17","_19"]]];
