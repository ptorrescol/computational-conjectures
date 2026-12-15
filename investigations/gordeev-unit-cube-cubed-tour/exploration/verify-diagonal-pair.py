"""Verify the four-coordinate endpoint inequality by exhaustive box bounds."""

from fractions import Fraction
from math import isqrt


def root_upper(t):
    """Strict rational upper bound on the square root of nonnegative t."""
    scale = 2**20
    floor = isqrt(int(t * scale**2))
    return Fraction(floor + 1, scale)


def verify(box, depth, counts):
    low, high = zip(*box)
    for corner in ((0, 1, 1, 0), (1, 0, 0, 1)):
        if all((1 - lo if c else hi) <= Fraction(1, 8)
               for (lo, hi), c in zip(box, corner)):
            counts["analytic"] += 1
            return

    min_sq = max(0, low[0] - high[2], low[2] - high[0])**2
    min_sq += max(0, low[1] - high[3], low[3] - high[1])**2
    max_sq = sum(max(high[i] - low[i+2], high[i+2] - low[i])**2
                 for i in (0, 1))
    path = min(Fraction(77, 25), root_upper(max_sq) * (4 - min_sq))

    def join(i, to_one):
        x, y = ((1 - low[i], 1 - low[i+1]) if to_one
                else (high[i], high[i+1]))
        t = 1 + x*x + y*y
        return t * root_upper(t)

    total = path + min(join(0, False) + join(2, True),
                       join(2, False) + join(0, True))
    if total**2 < 72:
        counts["strict"] += 1
        return
    if depth >= 12:
        raise ArithmeticError(f"unresolved box {box}")
    counts["splits"] += 1
    i = depth % 4
    mid = (low[i] + high[i]) / 2
    for interval in ((low[i], mid), (mid, high[i])):
        verify(box[:i] + (interval,) + box[i+1:], depth + 1, counts)


if __name__ == "__main__":
    counts = dict(strict=0, analytic=0, splits=0)
    verify(((Fraction(0), Fraction(1)),) * 4, 0, counts)
    print("Covered [0,1]^4:", counts)
