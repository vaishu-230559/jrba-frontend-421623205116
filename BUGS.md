# Task 4 – Cart Bug Fixes

| # | Function | What the user sees | Cause in the code | Fix | How I found it |
|---|---|---|---|---|---|
| 1 | addToCart() | Existing products are not identified correctly. | Assignment operator `=` was used instead of comparison `===`. | Changed `=` to `===`. | Inspected the function and tested adding products. |
| 2 | addToCart() | Adding the same product does not increase its quantity. | `existing.qty + 1` did not save the updated quantity. | Changed it to `existing.qty += 1`. | Tested adding the same product twice. |
| 3 | removeFromCart() | Removing a product could remove unwanted items or affect the cart when an ID was missing. | `splice(index)` removed multiple items, and an invalid index was not checked. | Used `splice(index, 1)` and checked `index !== -1`. | Tested valid and invalid product IDs. |
| 4 | getCartTotal() | Cart total calculation causes an error. | The loop used `i <= cart.length`, accessing an invalid array position. | Changed it to `i < cart.length`. | Inspected the loop and tested the cart total. |
| 5 | renderCart() | Cart count shows the number of different products instead of total quantities. | `cart.length` counts unique product entries. | Used `cart.reduce()` to add all quantities. | Added the same product more than once and checked the count. |
| 6 | removeFromCart() | Cart header does not update after removing a product. | `renderCart()` was missing after removal. | Added `renderCart()` after the removal logic. | Tested removal and checked the displayed cart count and total. |

## Final Testing

- Adding Foxtail Millet twice, Groundnut Oil once and Turmeric Powder once displayed **4 items | ₹650.00**.
- Removing product P04 displayed **3 items | ₹330.00**.
- Removing invalid product ID P99 did not change the cart.
