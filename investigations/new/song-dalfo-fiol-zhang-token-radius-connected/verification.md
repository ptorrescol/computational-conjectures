# Verification

The Rayleigh calculation uses the norm-one Kronecker eigenvector on configurations with one token in each star. The supported end of every added center-edge token move is unique, and the other end has both tokens in one star. Summing the resulting squared differences gives `(a+b)/((a+1)(b+1))`. The component decomposition and spectral inclusion apply equally to disconnected graphs.

Compile with `tectonic note/token-laplacian-radius.tex`.
