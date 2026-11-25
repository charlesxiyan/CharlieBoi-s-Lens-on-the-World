---
hide:
  - toc
---

# 901. Online Stock Span

*Edited by Charles*

**Medium · Python · Monotonic stack · Amortized analysis**

??? question "Problem"

    [Read the original problem on LeetCode](https://leetcode.com/problems/online-stock-span/description/).

    Process stock prices one day at a time. For each new price, return the number
    of consecutive days ending today whose prices are all at most today's price.
    Include today, and stop at the first earlier day with a strictly greater price.

??? note "Explanation, examples & other approaches"

    ## Approach and Core Idea

    Keep a **strictly decreasing monotonic stack** of `(price, span)` pairs, from
    bottom to top. Each pair summarizes a consecutive block of days: its price is
    the last day's price and the maximum price in that block, and its span is the
    block's length. The blocks partition the processed history in order.

    When today's price is at least the top price, the entire top block qualifies.
    Pop it and add its length, rather than inspecting its days individually.
    Continue until the stack is empty or a strictly greater price blocks the span.

    Although this article is filed under Bonus Monotonic Queue, the supplied
    implementation is a **stack**: it appends and removes only at the same end.

    ## Algorithm Steps

    1. Set `span = 1` to count today.
    2. While the top price is `<= price`, pop `(prevPrice, prevSpan)`.
    3. Add `prevSpan` to today's span, absorbing that entire block.
    4. Push `(price, span)` to represent the newly merged block.
    5. Return `span`, keeping the stack for the next call.

    ## Hand Simulation

    For the stream `[90, 65, 65, 50, 80, 100]`, stacks below are shown bottom to top:

    | Today's price | Popped blocks | Returned span | Stack afterward |
    | --- | --- | --- | --- |
    | 90 | None | 1 | `[(90,1)]` |
    | 65 | None | 1 | `[(90,1),(65,1)]` |
    | 65 | `(65,1)` | 2 | `[(90,1),(65,2)]` |
    | 50 | None | 1 | `[(90,1),(65,2),(50,1)]` |
    | 80 | `(50,1)`, `(65,2)` | 4 | `[(90,1),(80,4)]` |
    | 100 | `(80,4)`, `(90,1)` | 6 | `[(100,6)]` |

    At price `80`, start with today's one day, add one day from `(50,1)`, then
    two days from `(65,2)`: `1 + 1 + 2 = 4`. The earlier `90` is too large, so
    stop. Adding only one for each popped pair would incorrectly return `3`.

    ## Important Implementation Details

    - **Equality counts:** use `<=`, not `<`. Repeated prices extend the span.
    - **Consecutive days matter:** an earlier large price is a barrier. Do not
      count all historical prices that happen to be smaller.
    - **Keep the state:** `self.stack` survives between calls; only the new day's
      `span` starts over at one.
    - **Why compression is safe:** each popped block contains only prices at most
      its representative price, which is at most today's price. The merged block
      is therefore valid. The next surviving top, if any, is the immediately
      preceding day outside the merged block and is strictly greater than today,
      proving the returned span cannot extend farther.
    - The decreasing-price invariant is restored after every push: any previous
      top less than or equal to the new price has already been removed.

    ## Time and Space Complexity

    Across $N$ calls, every pair is pushed once and popped at most once. Total
    processing time is $O(N)$, so `next` takes **amortized $O(1)$** time.
    One individual call can still take $O(N)$ when it removes many blocks.

    Worst-case storage is $O(N)$: a strictly decreasing price stream never pops.
    A direct backward scan is simpler, but can take $O(N^2)$ total time on an
    increasing stream.

    ## Key Takeaways

    Store the information needed to merge a block, not just its representative
    price. Here, `(price, span)` lets each pop skip an entire consecutive range.
    Linear total stack work does not mean every individual call is constant-time.

## Python solution

```python
class StockSpanner:

    def __init__(self):
        self.stack = []

    def next(self, price: int) -> int:
        span = 1

        while self.stack and self.stack[-1][0] <= price:
            prevPrice, prevSpan = self.stack.pop()
            span += prevSpan

        self.stack.append((price, span))

        return span


# Your StockSpanner object will be instantiated and called as such:
# obj = StockSpanner()
# param_1 = obj.next(price)
```

---

[Back to Bonus Monotonic Queue](index.md) · [All Algorithm notes](../index.md)
