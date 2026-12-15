# Verification

The [proof note](note/note.pdf) provides the exact certificate for every positive block dimension. Sum the squared coefficients of each signed normal to obtain one. Its expected diagonal contribution at each coordinate is $(d_j/d)/d_j=1/d$. Cross terms vanish under independent signs, or because each normal uses only one coordinate per block. The resulting trace inequality and AM–GM give a direct volume certificate for any inscribed affine ellipsoid. Reading off one block gives its exact cube section.

For the comparison with Conjecture 5.10, the arithmetic mean of the $s$ integers in the squared conjectured factor is $d/s$. The strict AM–GM case occurs exactly when the remainder is positive. As a fixed check, at $(d,s)=(3,2)$ the competing squared section areas are $36$ and $32$. No numerical search is involved.

To compile the note from its source directory, run `tectonic john-section-volume.tex`. The output is `john-section-volume.pdf`.
