"""Certify a 117/10 tour bound for two unrestricted opposite cube faces."""

from math import isqrt


GRID = 128
ROOT_SCALE = 2**20
# An integer cost numerator below represents cost times DENOM.
DENOM = 25 * GRID**3 * ROOT_SCALE


def root_upper(n):
    return isqrt(n * ROOT_SCALE**2) + 1


def squared_range(box, i, j):
    lower = upper = 0
    for axis in (0, 1):
        a, b = box[i + axis]
        c, d = box[j + axis]
        lower += max(0, a - d, c - b)**2
        upper += max(b - c, d - a)**2
    return lower, upper


def path_bound(box, i, j):
    lo, hi = squared_range(box, i, j)
    if 3 * hi <= 4 * GRID**2:
        t = hi
    elif 3 * lo >= 4 * GRID**2:
        t = lo
    else:
        # The maximum of sqrt(t)*(4-t) is 16/(3*sqrt(3)) < 77/25.
        return 77 * GRID**3 * ROOT_SCALE
    return 25 * root_upper(t) * (4 * GRID**2 - t)


def join_bound(box, i, j):
    _, hi = squared_range(box, i, j)
    t = GRID**2 + hi
    return 25 * t * root_upper(t)


def verify(box, depth):
    paths = path_bound(box, 0, 2) + path_bound(box, 4, 6)
    joins = min(join_bound(box, 0, 4) + join_bound(box, 2, 6),
                join_bound(box, 0, 6) + join_bound(box, 2, 4))
    if 10 * (paths + joins) < 117 * DENOM:
        return 1, depth
    i = depth % 8
    a, b = box[i]
    if (b - a) % 2 or b == a:
        raise ArithmeticError(f"unresolved box at depth {depth}: {box}")
    m = (a + b) // 2
    left = verify(box[:i] + ((a, m),) + box[i+1:], depth + 1)
    right = verify(box[:i] + ((m, b),) + box[i+1:], depth + 1)
    return left[0] + right[0], max(left[1], right[1])


if __name__ == "__main__":
    leaves, depth = verify(((0, GRID),) * 8, 0)
    print(f"Four projected endpoints: {leaves} strict boxes, maximum depth {depth}.")
