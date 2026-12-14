# Verification

The cubic double count and the irregular boundary estimate are proved in the [note](note/ten-clean-vertices.pdf). Run the fixed Heawood replay with `node verify.cjs`. Its vertices are the seven points and seven lines of the Fano plane. Line $i$ consists of points $i,i+1,i+3$ modulo seven.

All 196 ordered initial placements and all 16 ordered move pairs from each reachable state are checked. After each spread, the gas set agrees with the gas set of the corresponding initial placement. Thus these 196 states are closed, and checking the 3,136 transitions covers arbitrarily long plays. The largest clean set before the spread has ten vertices.

Compile the note with `tectonic note/ten-clean-vertices.tex`.
