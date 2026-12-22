# HW05 Delivery

## Description

This program calculates delivery costs based on the order total, delivery distance, and customer membership.

## Delivery Rules

- Delivery is free for members.
- Delivery is free for orders of 50 GEL or more.
- Otherwise, delivery costs 3 GEL plus 0.5 GEL per kilometer.

## Test Cases

### Test 1: Member

- Order total: 30 GEL
- Distance: 4 km
- Member: Yes

Output:
`Your order costs 30 GEL. Delivery is free.`

### Test 2: Large Order

- Order total: 65 GEL
- Distance: 2 km
- Member: No

Output:
`Your order costs 65 GEL. Delivery is free.`

### Test 3: Small Order Far Away

- Order total: 42 GEL
- Distance: 6 km
- Member: No

Output:
`Your order costs 42 GEL. Delivery costs 6 GEL.`

## Error

ReferenceError — I accidentally used a variable name that was not defined. I fixed it by correcting the variable name to match its declaration.
